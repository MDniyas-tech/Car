import * as THREE from 'three';
import { fbm2D, mulberry32, smoothstep } from '../utils/math.js';
import { createDigitalBoardTexture, createSmokeTexture } from './textures.js';

/**
 * Living Futuristic Metropolis layer augmenting the existing CityDistrict:
 * - 4 distinct architectural districts (Financial Core sky-bridges, Cyber Neon Marina
 *   digital billboards, Aero Tech cylindrical spires, Promenade street signs & lights)
 * - Instanced animated city traffic on an elevated perimeter skyway ring
 * - Instanced strolling pedestrians on Pit Straight sidewalks
 * - Functional cycling LED traffic light gantries (Red -> Green -> Amber)
 * - Soaring instanced birds gliding above the alpine lake & skyline
 * - Ambient rooftop volumetric steam/smoke plumes so the world lives even when idle!
 */
export class LivingMetropolis {
  constructor(scene, track) {
    this.scene = scene;
    this.track = track;
    this.time = 0;
    this.enabled = true;
    this.isNight = false;

    this.billboardMats = [];
    this.trafficLightSets = [];
    this.ventPlumes = [];
    this.dummy = new THREE.Object3D();

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this._buildUniqueDistrictLandmarks();
    this._buildNeonBillboards();
    this._buildElevatedTrafficSkyway();
    this._buildPedestrians();
    this._buildTrafficLightsAndSigns();
    this._buildSoaringBirds();
    this._buildRooftopSteamPlumes();
  }

  _isClearOfTrack(x, z, minClear = 24) {
    if (!this.track) return true;
    return this.track._nearestTrackInfo(x, z, 3).dist >= this.track.barrierOffset + minClear;
  }

  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
  }

  _groundY(x, z) {
    const info = this.track._nearestTrackInfo(x, z, 3);
    const hills =
      (fbm2D(x * 0.0036 + 10, z * 0.0036 + 4, 4) - 0.35) * 34 +
      Math.pow(smoothstep(320, 620, Math.hypot(x, z)), 1.6) * 85;
    const roadBlend = smoothstep(this.track.barrierOffset + 2, this.track.barrierOffset + 38, info.dist);
    return (info.point.y - 0.32) * (1 - roadBlend) + Math.max(hills, -1.0) * roadBlend;
  }

  _buildUniqueDistrictLandmarks() {
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, metalness: 0.84, roughness: 0.28 });
    const glassBlue = new THREE.MeshPhysicalMaterial({
      color: 0x142c47,
      metalness: 0.72,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const whiteArch = new THREE.MeshStandardMaterial({ color: 0xd0d6de, metalness: 0.25, roughness: 0.55 });
    const cyanGlow = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.65,
      roughness: 0.15,
    });
    const amberGlow = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    this.billboardMats.push(cyanGlow, amberGlow);

    // 1. APEX FINANCIAL CORE — Twin Monolith Towers joined by illuminated Sky-Bridge (West of Downtown Road Grid!)
    const fx = -335;
    const fz = -45;
    const fy = this._groundY(fx, fz);
    const finGroup = new THREE.Group();
    finGroup.position.set(fx, fy - 12, fz);

    [-26, 26].forEach((offsetZ, idx) => {
      const h = idx === 0 ? 158 : 142;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(11, 18, h, 4), glassBlue);
      tower.position.set(0, h * 0.5, offsetZ);
      tower.rotation.y = Math.PI / 4;
      finGroup.add(tower);

      // Horizontal steel exo-ribs
      for (let ry = 36; ry < h - 10; ry += 28) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(27 - (ry / h) * 8, 1.4, 27 - (ry / h) * 8), steelMat);
        rib.position.set(0, ry, offsetZ);
        finGroup.add(rib);
      }

      // Vertical neon spine strip
      const spine = new THREE.Mesh(new THREE.BoxGeometry(1.1, h - 18, 1.1), cyanGlow);
      spine.position.set(12.2 - (idx * 0.2), h * 0.52, offsetZ);
      finGroup.add(spine);
    });

    // Illuminated double-deck Sky-Bridge connecting twin towers
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(14, 7.5, 42), glassBlue);
    bridge.position.set(0, 96, 0);
    finGroup.add(bridge);
    const bridgeLed = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.9, 42.6), cyanGlow);
    bridgeLed.position.set(0, 92.5, 0);
    finGroup.add(bridgeLed);
    if (this._isClearOfTrack(fx, fz, 34)) this.group.add(finGroup);

    // 2. AERO TECH QUARTER — Sculpted Cylindrical Corporate Dome & Needle Spire (East)
    const tx = 360;
    const tz = -155;
    const ty = this._groundY(tx, tz);
    const techGroup = new THREE.Group();
    techGroup.position.set(tx, ty - 10, tz);

    const cylBody = new THREE.Mesh(new THREE.CylinderGeometry(20, 24, 92, 16), whiteArch);
    cylBody.position.y = 46;
    techGroup.add(cylBody);
    const glassRing = new THREE.Mesh(new THREE.CylinderGeometry(20.6, 20.6, 18, 16), glassBlue);
    glassRing.position.y = 74;
    techGroup.add(glassRing);
    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(22, 0.75, 8, 32), amberGlow);
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.y = 85;
    techGroup.add(haloRing);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(20, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), glassBlue);
    dome.position.y = 92;
    techGroup.add(dome);
    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.8, 38, 8), steelMat);
    needle.position.y = 128;
    techGroup.add(needle);
    if (this._isClearOfTrack(tx, tz, 34)) this.group.add(techGroup);

    // 3. Rooftop Helipad Landmark on Podium near South-West Hospitality Strip
    const hx = -238;
    const hz = 165;
    const hy = this._groundY(hx, hz);
    const heliTower = new THREE.Group();
    heliTower.position.set(hx, hy - 10, hz);
    const hBody = new THREE.Mesh(new THREE.BoxGeometry(30, 56, 30), steelMat);
    hBody.position.y = 28;
    heliTower.add(hBody);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 1.2, 20), whiteArch);
    pad.position.y = 56.6;
    heliTower.add(pad);
    const padRing = new THREE.Mesh(new THREE.TorusGeometry(10.5, 0.45, 6, 24), cyanGlow);
    padRing.rotation.x = Math.PI / 2;
    padRing.position.y = 57.3;
    heliTower.add(padRing);
    if (this._isClearOfTrack(hx, hz, 34)) this.group.add(heliTower);
  }

  _buildNeonBillboards() {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x181e28, metalness: 0.78, roughness: 0.35 });
    const specs = [
      { x: -242, z: -135, yOff: 56, w: 34, h: 17, rotY: Math.PI / 2, lines: ['NEON PULSE', 'CYBER DISTRICT', '2027 GRAND PRIX'], accent: '#38bdf8' },
      { x: -248, z: 32, yOff: 64, w: 36, h: 18, rotY: Math.PI / 2, lines: ['VORTEX LAB', 'ENERGY DRIVE', 'APEX EDITION'], accent: '#f43f5e' },
      { x: -120, z: -362, yOff: 62, w: 38, h: 19, rotY: 0, lines: ['HYPER DRIVE', 'MARINA SECTOR', 'ZERO LIMITS'], accent: '#a855f7' },
      { x: 105, z: -378, yOff: 58, w: 34, h: 16, rotY: -0.25, lines: ['AETHER CITY', 'FUTURE MOBILITY', 'NIGHT GP LIVE'], accent: '#34d399' },
      { x: 315, z: -90, yOff: 44, w: 30, h: 15, rotY: -Math.PI / 2, lines: ['QUANTUM GT', 'AERO TECH', 'SECTOR 02'], accent: '#fbbf24' },
    ];

    specs.forEach((s) => {
      if (!this._isClearOfTrack(s.x, s.z, 22)) return;
      const baseY = this._groundY(s.x, s.z);
      const tex = createDigitalBoardTexture(s.lines, s.accent);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.85,
        roughness: 0.18,
      });
      this.billboardMats.push(mat);

      const board = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, 1.4), [frameMat, frameMat, frameMat, frameMat, mat, mat]);
      board.position.set(s.x, baseY + s.yOff, s.z);
      board.rotation.y = s.rotY;
      this.group.add(board);

      // Steel support truss legs anchoring down into ground/skyline
      const legH = s.yOff + 14;
      [-s.w * 0.36, s.w * 0.36].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.1, legH, 1.1), frameMat);
        const rx = Math.cos(s.rotY) * lx;
        const rz = -Math.sin(s.rotY) * lx;
        leg.position.set(s.x + rx, baseY + legH * 0.5 - 12, s.z + rz);
        this.group.add(leg);
      });
    });
  }

  _buildElevatedTrafficSkyway() {
    // Sleek elevated perimeter city skyway carrying instanced futuristic commuter traffic!
    const radiusX = 365;
    const radiusZ = 375;
    const deckY = 18.5;
    const segs = 96;

    const deckPts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      deckPts.push(new THREE.Vector3(Math.cos(a) * radiusX, deckY, Math.sin(a) * radiusZ));
    }
    this.skywayCurve = new THREE.CatmullRomCurve3(deckPts, true);

    const deckGeo = new THREE.TubeGeometry(this.skywayCurve, 128, 3.8, 6, true);
    deckGeo.scale(1, 0.24, 1);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x1a202a, roughness: 0.72, metalness: 0.38 });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.y = deckY * 0.76;
    this.group.add(deck);

    // Glowing cyan edge guide ribbon along elevated skyway
    const railGeo = new THREE.TubeGeometry(this.skywayCurve, 96, 0.28, 4, true);
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    });
    this.billboardMats.push(railMat);
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.y = deckY + 0.65;
    this.group.add(rail);

    // Support pylons spaced evenly around skyway
    const pylonGeo = new THREE.CylinderGeometry(1.1, 1.5, 42, 6);
    const pylonInst = new THREE.InstancedMesh(pylonGeo, deckMat, 24);
    let pCount = 0;
    for (let i = 0; i < 24; i++) {
      const p = this.skywayCurve.getPointAt(i / 24);
      if (!this._isClearOfTrack(p.x, p.z, 20)) continue;
      this.dummy.position.set(p.x, p.y - 21, p.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      pylonInst.setMatrixAt(pCount++, this.dummy.matrix);
    }
    pylonInst.count = pCount;
    pylonInst.instanceMatrix.needsUpdate = true;
    this.group.add(pylonInst);

    // 32 Instanced Futuristic Traffic Vehicles (bodies + bright headlight/taillight bars)
    this.trafficCount = 32;
    this.trafficData = [];
    const rand = mulberry32(4117);
    for (let i = 0; i < this.trafficCount; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      this.trafficData.push({
        t: rand(),
        speed: (0.012 + rand() * 0.011) * dir,
        lane: dir * 2.1,
      });
    }

    const carGeo = new THREE.BoxGeometry(2.6, 1.45, 5.8);
    const carMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.72, roughness: 0.28 });
    this.trafficBodies = new THREE.InstancedMesh(carGeo, carMat, this.trafficCount);
    const palette = [0x94a3b8, 0x3b82f6, 0xef4444, 0xf8fafc, 0xf59e0b, 0x0f766e, 0x1e293b];
    const col = new THREE.Color();
    for (let i = 0; i < this.trafficCount; i++) {
      col.setHex(palette[Math.floor(rand() * palette.length)]);
      this.trafficBodies.setColorAt(i, col);
    }
    if (this.trafficBodies.instanceColor) this.trafficBodies.instanceColor.needsUpdate = true;

    const headGeo = new THREE.BoxGeometry(1.75, 0.28, 0.22);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xe6f6ff });
    this.trafficHeads = new THREE.InstancedMesh(headGeo, headMat, this.trafficCount);

    const tailGeo = new THREE.BoxGeometry(1.85, 0.28, 0.22);
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2a1c });
    this.trafficTails = new THREE.InstancedMesh(tailGeo, tailMat, this.trafficCount);

    this.group.add(this.trafficBodies, this.trafficHeads, this.trafficTails);
  }

  _buildPedestrians() {
    // 44 Animated stylized pedestrians strolling smoothly along BOTH Pit Straight sidewalks
    const sp = this.track.points[this.track.startIndex];
    const st = this.track.tangents[this.track.startIndex];
    const yaw = Math.atan2(st.x, st.z);

    this.pedGroup = new THREE.Group();
    this.pedGroup.position.set(sp.x, sp.y, sp.z);
    this.pedGroup.rotation.y = yaw;
    this.group.add(this.pedGroup);

    this.pedCount = 44;
    this.pedData = [];
    const rand = mulberry32(8321);
    const bodyGeo = new THREE.CapsuleGeometry(0.22, 0.85, 4, 6);
    const headGeo = new THREE.SphereGeometry(0.18, 7, 7);
    const pedMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xe6c3a5, roughness: 0.75 });

    this.pedBodies = new THREE.InstancedMesh(bodyGeo, pedMat, this.pedCount);
    this.pedHeads = new THREE.InstancedMesh(headGeo, headMat, this.pedCount);
    const outfits = [0x3b82f6, 0xef4444, 0xf8fafc, 0x10b981, 0xf59e0b, 0x8b5cf6, 0x334155, 0xec4899];
    const c = new THREE.Color();

    for (let i = 0; i < this.pedCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const dir = rand() > 0.5 ? 1 : -1;
      this.pedData.push({
        x: side * (this.track.barrierOffset + 3.4 + rand() * 3.1),
        z: -80 + rand() * 145,
        speed: (1.2 + rand() * 1.1) * dir,
        phase: rand() * Math.PI * 2,
      });
      c.setHex(outfits[Math.floor(rand() * outfits.length)]);
      this.pedBodies.setColorAt(i, c);
    }
    if (this.pedBodies.instanceColor) this.pedBodies.instanceColor.needsUpdate = true;
    this.pedGroup.add(this.pedBodies, this.pedHeads);
  }

  _buildTrafficLightsAndSigns() {
    // Functional cycling LED traffic lights & sleek street signs on Pit Straight promenade corners
    const sp = this.track.points[this.track.startIndex];
    const st = this.track.tangents[this.track.startIndex];
    const yaw = Math.atan2(st.x, st.z);

    const g = new THREE.Group();
    g.position.set(sp.x, sp.y, sp.z);
    g.rotation.y = yaw;
    this.group.add(g);

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1f2632, metalness: 0.85, roughness: 0.3 });
    const housingGeo = new THREE.BoxGeometry(0.45, 1.45, 0.38);
    const bulbGeo = new THREE.SphereGeometry(0.13, 8, 8);

    [-72, 62].forEach((tz, setIdx) => {
      [-1, 1].forEach((side) => {
        const px = side * (this.track.barrierOffset + 1.8);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 5.2, 6), poleMat);
        pole.position.set(px, 2.8, tz);
        g.add(pole);

        const box = new THREE.Mesh(housingGeo, poleMat);
        box.position.set(px, 5.4, tz);
        g.add(box);

        const rMat = new THREE.MeshBasicMaterial({ color: 0x3a0e0e });
        const yMat = new THREE.MeshBasicMaterial({ color: 0x3a2c0a });
        const gMat = new THREE.MeshBasicMaterial({ color: 0x0b3a22 });

        const rBulb = new THREE.Mesh(bulbGeo, rMat);
        rBulb.position.set(px, 5.82, tz - 0.19);
        const yBulb = new THREE.Mesh(bulbGeo, yMat);
        yBulb.position.set(px, 5.4, tz - 0.19);
        const gBulb = new THREE.Mesh(bulbGeo, gMat);
        gBulb.position.set(px, 4.98, tz - 0.19);
        g.add(rBulb, yBulb, gBulb);

        this.trafficLightSets.push({ rMat, yMat, gMat, offset: setIdx * 4.5 });
      });
    });

    // Sleek glowing street signs
    const signTexts = [
      { z: -42, x: this.track.barrierOffset + 2.1, txt: ['PIT AVE', 'CITY ZONE', '60 KM/H'], accent: '#38bdf8' },
      { z: 32, x: -(this.track.barrierOffset + 2.1), txt: ['SKYWAY N', 'TURN 01', 'APEX DIST'], accent: '#fbbf24' },
    ];
    signTexts.forEach((s) => {
      const tex = createDigitalBoardTexture(s.txt, s.accent);
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 1.35, 2.8),
        new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.65 })
      );
      sign.position.set(s.x, 3.85, s.z);
      g.add(sign);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.4, 6), poleMat);
      post.position.set(s.x, 1.7, s.z);
      g.add(post);
    });
  }

  _buildSoaringBirds() {
    // 28 Instanced soaring birds gliding in thermals over the alpine lake & skyline
    this.birdCount = 28;
    this.birdData = [];
    const rand = mulberry32(9911);
    const wingGeo = new THREE.BufferGeometry();
    const verts = new Float32Array([
      0, 0, 0.35,   -0.95, 0.12, -0.1,   0, 0, -0.35,
      0, 0, 0.35,    0, 0, -0.35,        0.95, 0.12, -0.1,
    ]);
    wingGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    wingGeo.computeVertexNormals();
    const birdMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8, side: THREE.DoubleSide });
    this.birds = new THREE.InstancedMesh(wingGeo, birdMat, this.birdCount);

    for (let i = 0; i < this.birdCount; i++) {
      this.birdData.push({
        cx: -30 + (rand() - 0.5) * 260,
        cz: -30 + (rand() - 0.5) * 260,
        r: 22 + rand() * 58,
        y: 22 + rand() * 24,
        speed: 0.14 + rand() * 0.22,
        phase: rand() * Math.PI * 2,
      });
    }
    this.group.add(this.birds);
  }

  _buildRooftopSteamPlumes() {
    const tex = createSmokeTexture();
    const locs = [
      [-310, -140], [-300, 65], [355, -140], [-145, -395],
    ];
    locs.forEach(([x, z], li) => {
      const baseY = this._groundY(x, z) + 84;
      for (let i = 0; i < 4; i++) {
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: tex,
            color: 0xd0dce8,
            transparent: true,
            opacity: 0.16,
            depthWrite: false,
          })
        );
        sp.position.set(x, baseY + i * 10, z);
        sp.scale.set(16 + i * 6, 14 + i * 5, 1);
        sp.userData = { baseX: x, baseY, baseZ: z, phase: li * 1.7 + i * 0.25 };
        this.group.add(sp);
        this.ventPlumes.push(sp);
      }
    });
  }

  setEnabled(on) {
    this.enabled = on;
    this.group.visible = on;
  }

  setNightMode(isNight) {
    this.isNight = isNight;
    this.billboardMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 1.85 : 0.72;
    });
    this.ventPlumes.forEach((sp) => {
      sp.material.color.setHex(isNight ? 0x1e2c44 : 0xd0dce8);
      sp.material.opacity = isNight ? 0.08 : 0.16;
    });
  }

  update(dt, windSpeed = 1.0) {
    if (!this.enabled) return;
    this.time += dt;

    // 1. Update animated elevated traffic
    for (let i = 0; i < this.trafficCount; i++) {
      const td = this.trafficData[i];
      td.t = ((td.t + td.speed * dt) % 1 + 1) % 1;
      const p = this.skywayCurve.getPointAt(td.t);
      const tan = this.skywayCurve.getTangentAt(td.t).normalize();
      if (td.speed < 0) tan.negate();
      const right = new THREE.Vector3(-tan.z, 0, tan.x);
      const wx = p.x + right.x * td.lane;
      const wz = p.z + right.z * td.lane;
      const wy = p.y + 0.9;
      const yaw = Math.atan2(tan.x, tan.z);

      this.dummy.position.set(wx, wy, wz);
      this.dummy.rotation.set(0, yaw, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      this.trafficBodies.setMatrixAt(i, this.dummy.matrix);

      this.dummy.position.set(wx + tan.x * 2.35, wy - 0.12, wz + tan.z * 2.35);
      this.dummy.updateMatrix();
      this.trafficHeads.setMatrixAt(i, this.dummy.matrix);

      this.dummy.position.set(wx - tan.x * 2.35, wy - 0.12, wz - tan.z * 2.35);
      this.dummy.updateMatrix();
      this.trafficTails.setMatrixAt(i, this.dummy.matrix);
    }
    this.trafficBodies.instanceMatrix.needsUpdate = true;
    this.trafficHeads.instanceMatrix.needsUpdate = true;
    this.trafficTails.instanceMatrix.needsUpdate = true;

    // 2. Update strolling pedestrians with natural walking bob
    for (let i = 0; i < this.pedCount; i++) {
      const pd = this.pedData[i];
      pd.z += pd.speed * dt;
      if (pd.z > 68) pd.z = -78;
      if (pd.z < -78) pd.z = 68;
      const bob = Math.abs(Math.sin(this.time * 6.5 + pd.phase)) * 0.08;
      this.dummy.position.set(pd.x, 0.92 + bob, pd.z);
      this.dummy.rotation.set(0, pd.speed > 0 ? 0 : Math.PI, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      this.pedBodies.setMatrixAt(i, this.dummy.matrix);

      this.dummy.position.set(pd.x, 1.62 + bob, pd.z);
      this.dummy.updateMatrix();
      this.pedHeads.setMatrixAt(i, this.dummy.matrix);
    }
    this.pedBodies.instanceMatrix.needsUpdate = true;
    this.pedHeads.instanceMatrix.needsUpdate = true;

    // 3. Cycle traffic lights smoothly (Green 4.5s -> Amber 1.2s -> Red 4.5s)
    this.trafficLightSets.forEach((tl) => {
      const cyc = (this.time + tl.offset) % 10.2;
      tl.gMat.color.setHex(cyc < 4.5 ? 0x10e86c : 0x0b3a22);
      tl.yMat.color.setHex(cyc >= 4.5 && cyc < 5.7 ? 0xfacc15 : 0x3a2c0a);
      tl.rMat.color.setHex(cyc >= 5.7 ? 0xff2614 : 0x3a0e0e);
    });

    // 4. Update soaring birds flapping gently
    for (let i = 0; i < this.birdCount; i++) {
      const b = this.birdData[i];
      const ang = this.time * b.speed + b.phase;
      const x = b.cx + Math.cos(ang) * b.r;
      const z = b.cz + Math.sin(ang) * b.r;
      const y = b.y + Math.sin(this.time * 1.1 + b.phase) * 3.2;
      const flap = 0.65 + Math.sin(this.time * 7.2 + b.phase * 3) * 0.45;
      this.dummy.position.set(x, y, z);
      this.dummy.rotation.set(0, -ang + Math.PI * 0.5, 0);
      this.dummy.scale.set(1.8, flap * 1.4, 1.8);
      this.dummy.updateMatrix();
      this.birds.setMatrixAt(i, this.dummy.matrix);
    }
    this.birds.instanceMatrix.needsUpdate = true;

    // 5. Drift rooftop volumetric steam plumes gently downwind
    this.ventPlumes.forEach((sp) => {
      const u = sp.userData;
      const cycle = ((this.time * 0.14 + u.phase) % 1);
      sp.position.set(
        u.baseX + cycle * (18 + windSpeed * 12),
        u.baseY + cycle * 38,
        u.baseZ + cycle * 8
      );
      const s = 14 + cycle * 30;
      sp.scale.set(s, s * 0.85, 1);
    });
  }
}
