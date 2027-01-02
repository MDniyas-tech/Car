import * as THREE from 'three';
import { fbm2D, mulberry32, smoothstep } from '../utils/math.js';
import {
  createBuildingFacadeTextures,
  createDigitalBoardTexture,
  createGlowTexture,
  createLightPoolTexture,
  createNeonShopSignTexture,
  createSidewalkTextures,
} from './textures.js';

/**
 * Builds a rich, non-repetitive Grand Prix City District framing the circuit:
 * - Multi-tier curtain-wall glass skyscrapers, warm mid-rise apartments, concrete paddock towers
 * - Podium bases, setback crowns, rooftop HVAC units, comms spires, blinking red aviation beacons
 * - Contact AO darkening skirts beneath every building footprint
 * - Raised beveled tiled sidewalks along the Pit Straight promenade
 * - Curved cobra-head architectural streetlights with warm lens halos
 * - City decorations: planter boxes with shrubs, safety bollards, animated waving flags, LED totems
 */
export class CityDistrict {
  constructor(rootScene, track) {
    this.rootScene = rootScene;
    this.group = new THREE.Group();
    this.rootScene.add(this.group);
    this.scene = this.group;
    this.track = track;
    this.facadeMats = [];
    this.streetLampMats = [];
    this.streetLampSprites = [];
    this.lampPoolMats = [];
    this.neonShopMats = [];
    this.beaconMats = [];
    this.flagMeshes = [];
    this.digitalMats = [];
    this.time = 0;
    this.nightMode = false;

    this._buildCitySkyline();
    this._buildSidewalksAndPromenade();
    this._buildStreetlights();
    this._buildNeonShopSigns();
    this._buildCityDecorations();
  }

  dispose() {
    this.rootScene.remove(this.group);
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
  }

  _groundYAt(x, z) {
    const info = this.track._nearestTrackInfo(x, z, 3);
    const hills =
      (fbm2D(x * 0.0036 + 10, z * 0.0036 + 4, 4) - 0.35) * 34 +
      Math.pow(smoothstep(320, 620, Math.hypot(x, z)), 1.6) * 85;
    const roadBlend = smoothstep(this.track.barrierOffset + 2, this.track.barrierOffset + 38, info.dist);
    return (info.point.y - 0.32) * (1 - roadBlend) + Math.max(hills, -1.0) * roadBlend;
  }

  _buildCitySkyline() {
    const styles = ['glass', 'warm', 'concrete', 'dark'];
    const styleMats = styles.map((style, idx) => {
      const tex = createBuildingFacadeTextures(style, 200 + idx * 71);
      const mat = new THREE.MeshPhysicalMaterial({
        map: tex.map,
        roughnessMap: tex.roughnessMap,
        emissiveMap: tex.emissiveMap,
        emissive: new THREE.Color(0xfff0cc),
        emissiveIntensity: 0.32,
        roughness: 0.85,
        metalness: style === 'glass' || style === 'dark' ? 0.55 : 0.18,
        clearcoat: style === 'glass' ? 0.7 : 0.15,
        clearcoatRoughness: 0.18,
      });
      this.facadeMats.push(mat);
      return { mat, tex };
    });

    const roofMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.82, metalness: 0.25 });
    const podiumMat = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.72, metalness: 0.32 });
    const hvacMat = new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.65, metalness: 0.55 });
    const beaconGeo = new THREE.SphereGeometry(0.65, 8, 8);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xff2211,
      emissive: 0xff1e0e,
      emissiveIntensity: 3.2,
      roughness: 0.2,
    });
    this.beaconMats.push(beaconMat);

    const rand = mulberry32(92014);
    const clusters = [
      // Dramatic Downtown Skyline framing the WEST side behind the Main Grandstand
      { cx: -320, cz: -40, spreadX: 90, spreadZ: 240, count: 22, minH: 38, maxH: 138 },
      // Sleek Marina / Waterfront Towers along the NORTH-WEST & NORTH horizon
      { cx: -90, cz: -415, spreadX: 240, spreadZ: 70, count: 16, minH: 32, maxH: 112 },
      // Modern East Tech Park mid-rises overlooking the high-speed Carousel
      { cx: 365, cz: -140, spreadX: 85, spreadZ: 170, count: 12, minH: 26, maxH: 78 },
      // South-West Hospitality & Hotel strip behind final Parabolica
      { cx: -210, cz: 355, spreadX: 180, spreadZ: 68, count: 11, minH: 22, maxH: 64 },
    ];

    const placed = [];

    clusters.forEach((cl) => {
      for (let i = 0; i < cl.count; i++) {
        let bx = 0;
        let bz = 0;
        let valid = false;
        for (let tries = 0; tries < 25; tries++) {
          bx = cl.cx + (rand() - 0.5) * cl.spreadX * 2;
          bz = cl.cz + (rand() - 0.5) * cl.spreadZ * 2;
          const tInfo = this.track._nearestTrackInfo(bx, bz, 3);
          if (tInfo.dist < this.track.barrierOffset + 46) continue;
          // Keep Downtown City Road Grid (Avenues x=-222/-286, cross-streets z=-150/-40/70/180) 100% clear of buildings!
          if (bx > -304 && bx < -204 && bz > -186 && bz < 210) continue;
          const overlap = placed.some((p) => Math.hypot(p.x - bx, p.z - bz) < p.r + 22);
          if (!overlap) {
            valid = true;
            break;
          }
        }
        if (!valid) continue;

        const w = 18 + rand() * 20;
        const d = 18 + rand() * 20;
        const h = cl.minH + rand() * (cl.maxH - cl.minH);
        const by = this._groundYAt(bx, bz);
        placed.push({ x: bx, z: bz, r: Math.max(w, d) * 0.62 });

        const bGroup = new THREE.Group();
        bGroup.position.set(bx, by - 0.4, bz);
        bGroup.rotation.y = (rand() - 0.5) * 0.25 + (Math.abs(cl.cx) > Math.abs(cl.cz) ? 0 : Math.PI * 0.5);

        const sPick = Math.floor(rand() * styleMats.length);
        const facadeMat = styleMats[sPick].mat;

        // Deep embedded concrete foundation plinth so buildings NEVER float on sloped hillsides!
        const skirtH = 34;
        const skirt = new THREE.Mesh(
          new THREE.BoxGeometry(w * 1.12, skirtH, d * 1.12),
          podiumMat
        );
        skirt.position.y = -skirtH * 0.5 + 0.5;
        bGroup.add(skirt);

        // Ground retail / lobby podium tier
        const podH = 7.5 + rand() * 5.0;
        const podium = new THREE.Mesh(new THREE.BoxGeometry(w * 1.12, podH, d * 1.12), podiumMat);
        podium.position.y = podH * 0.5;
        podium.receiveShadow = true;
        bGroup.add(podium);

        // Main tower shaft (multi-material: textured facades on sides, flat roof)
        const shaftH = h * (0.72 + rand() * 0.16);
        const shaft = new THREE.Mesh(
          new THREE.BoxGeometry(w, shaftH, d),
          [facadeMat, facadeMat, roofMat, roofMat, facadeMat, facadeMat]
        );
        shaft.position.y = podH + shaftH * 0.5;
        shaft.castShadow = h < 90;
        shaft.receiveShadow = true;
        bGroup.add(shaft);

        // Architectural setback upper crown for varied non-boxy skyline silhouettes
        let topY = podH + shaftH;
        if (rand() > 0.28) {
          const cw = w * (0.64 + rand() * 0.18);
          const cd = d * (0.64 + rand() * 0.18);
          const ch = h - shaftH;
          const crown = new THREE.Mesh(
            new THREE.BoxGeometry(cw, ch, cd),
            [facadeMat, facadeMat, roofMat, roofMat, facadeMat, facadeMat]
          );
          crown.position.y = topY + ch * 0.5;
          crown.castShadow = false;
          crown.receiveShadow = true;
          bGroup.add(crown);
          topY += ch;

          // Subtle illuminated architectural crown parapet accent on tallest towers
          if (h > 85) {
            const bandMat = new THREE.MeshStandardMaterial({
              color: rand() > 0.5 ? 0x38bdf8 : 0xff5a3c,
              emissive: rand() > 0.5 ? 0x0ea5e9 : 0xff3b2f,
              emissiveIntensity: 1.6,
              roughness: 0.2,
            });
            this.digitalMats.push(bandMat);
            const band = new THREE.Mesh(new THREE.BoxGeometry(cw + 0.5, 1.15, cd + 0.5), bandMat);
            band.position.y = topY - 0.6;
            bGroup.add(band);
          }
        }

        // Rooftop HVAC chiller units
        const unitCount = 1 + Math.floor(rand() * 3);
        for (let u = 0; u < unitCount; u++) {
          const hvac = new THREE.Mesh(
            new THREE.BoxGeometry(2.6 + rand() * 2.2, 1.6 + rand() * 1.4, 2.2 + rand() * 2.2),
            hvacMat
          );
          hvac.position.set((rand() - 0.5) * w * 0.42, topY + 0.85, (rand() - 0.5) * d * 0.42);
          bGroup.add(hvac);
        }

        // Tall spires & blinking red aviation warning beacons on landmark skyscrapers
        if (h > 78 && rand() > 0.35) {
          const spireH = 12 + rand() * 18;
          const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.55, spireH, 6), hvacMat);
          spire.position.y = topY + spireH * 0.5;
          bGroup.add(spire);
          const beacon = new THREE.Mesh(beaconGeo, beaconMat);
          beacon.position.y = topY + spireH + 0.3;
          bGroup.add(beacon);
        }

        this.scene.add(bGroup);
      }
    });
  }

  _buildSidewalksAndPromenade() {
    const idx = this.track.startIndex;
    const sp = this.track.points[idx];
    const st = this.track.tangents[idx];
    const yaw = Math.atan2(st.x, st.z);

    const sw = createSidewalkTextures();
    sw.map.repeat.set(2, 26);
    sw.bumpMap.repeat.set(2, 26);

    const swMat = new THREE.MeshStandardMaterial({
      map: sw.map,
      bumpMap: sw.bumpMap,
      bumpScale: 0.08,
      roughness: 0.78,
      metalness: 0.04,
    });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x6c737d, roughness: 0.85, metalness: 0.05 });

    const group = new THREE.Group();
    group.position.set(sp.x, sp.y, sp.z);
    group.rotation.y = yaw;
    this.scene.add(group);

    // Wide beveled sidewalks lining both sides of the Pit Straight behind barriers
    [-1, 1].forEach((side) => {
      const sx = side * (this.track.barrierOffset + 4.8);
      const walk = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.36, 175), swMat);
      walk.position.set(sx, 0.14, -8);
      walk.receiveShadow = true;
      group.add(walk);

      const bevel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 175), curbMat);
      bevel.position.set(sx - side * 3.65, 0.15, -8);
      bevel.receiveShadow = true;
      group.add(bevel);
    });

    // Pedestrian crosswalk zebra stripes on the pit straight far behind the grid (scenic detail)
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xe8edf2,
      roughness: 0.75,
      polygonOffset: true,
      polygonOffsetFactor: -3,
    });
    for (let x = -7.0; x <= 7.0; x += 1.75) {
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 3.6), stripeMat);
      bar.rotation.x = -Math.PI / 2;
      bar.position.set(x, 0.098, -76);
      group.add(bar);
    }
  }

  _buildStreetlights() {
    const glowTex = createGlowTexture();
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x262d38, metalness: 0.82, roughness: 0.32 });
    const sp = this.track.points[this.track.startIndex];
    const st = this.track.tangents[this.track.startIndex];
    const yaw = Math.atan2(st.x, st.z);

    const group = new THREE.Group();
    group.position.set(sp.x, sp.y, sp.z);
    group.rotation.y = yaw;
    this.scene.add(group);

    // Elegant curved architectural double-arm streetlights lining the Pit Straight promenade
    for (let z = -88; z <= 72; z += 20) {
      [-1, 1].forEach((side) => {
        const lx = side * (this.track.barrierOffset + 2.35);
        const lamp = new THREE.Group();
        lamp.position.set(lx, 0.25, z);

        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.75, 8), poleMat);
        base.position.y = 0.375;
        lamp.add(base);

        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.19, 8.6, 8), poleMat);
        shaft.position.y = 4.6;
        shaft.castShadow = true;
        lamp.add(shaft);

        const arm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.18), poleMat);
        arm.position.set(-side * 1.15, 8.85, 0);
        arm.rotation.z = side * 0.14;
        lamp.add(arm);

        const bulbMat = new THREE.MeshStandardMaterial({
          color: 0xfff8e6,
          emissive: 0xffd394,
          emissiveIntensity: 0.35,
          roughness: 0.15,
        });
        this.streetLampMats.push(bulbMat);

        const head = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.42), bulbMat);
        head.position.set(-side * 2.2, 8.68, 0);
        lamp.add(head);

        const halo = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xffd394,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        halo.position.set(-side * 2.2, 8.5, 0);
        halo.scale.set(9.5, 9.5, 1);
        lamp.add(halo);
        this.streetLampSprites.push(halo);

        // Soft inverse-square falloff light pool projected onto sidewalk & road edge
        const poolMat = new THREE.MeshBasicMaterial({
          map: createLightPoolTexture(),
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -4,
        });
        const pool = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), poolMat);
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(-side * 2.2, 0.16, 0);
        lamp.add(pool);
        this.lampPoolMats.push(poolMat);

        group.add(lamp);
      });
    }
  }

  _buildNeonShopSigns() {
    const sp = this.track.points[this.track.startIndex];
    const st = this.track.tangents[this.track.startIndex];
    const yaw = Math.atan2(st.x, st.z);

    const g = new THREE.Group();
    g.position.set(sp.x, sp.y, sp.z);
    g.rotation.y = yaw;
    this.scene.add(g);

    const shops = [
      { text: 'RAMEN 24H', color: '#ff4a6e', z: -42, side: 1 },
      { text: 'APEX TUNING', color: '#38bdf8', z: -20, side: 1 },
      { text: 'CYBER CAFE', color: '#c084fc', z: 4, side: 1 },
      { text: 'METRO MART', color: '#34d399', z: 26, side: 1 },
      { text: 'ARCADE LAB', color: '#facc15', z: -38, side: -1 },
      { text: 'LOUNGE 07', color: '#fb923c', z: -12, side: -1 },
      { text: 'EV CHARGE', color: '#22d3ee', z: 16, side: -1 },
      { text: 'PIT BAR', color: '#f43f5e', z: 40, side: -1 },
    ];
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x161b24, metalness: 0.78, roughness: 0.3 });

    shops.forEach((s) => {
      const tex = createNeonShopSignTexture(s.text, s.color);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.55,
        roughness: 0.12,
      });
      this.neonShopMats.push(mat);
      const sx = s.side > 0 ? this.track.barrierOffset + 4.4 : -(this.track.barrierOffset + 9.2);
      const sy = s.side > 0 ? 5.15 : 4.25;
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.35, 5.4), [mat, mat, frameMat, frameMat, frameMat, frameMat]);
      board.position.set(sx, sy, s.z);
      g.add(board);
    });
  }

  setNightFactor(f) {
    this.nightMode = f > 0.55;
    this.facadeMats.forEach((m) => {
      m.emissiveIntensity = 0.24 + f * 1.38;
    });
    this.neonShopMats.forEach((m) => {
      m.emissiveIntensity = 0.45 + f * 1.85;
    });
    this.digitalMats.forEach((m) => {
      m.emissiveIntensity = 0.55 + f * 1.25;
    });
    this.streetLampMats.forEach((m) => {
      m.emissiveIntensity = 0.25 + f * 2.9;
    });
    this.streetLampSprites.forEach((s) => {
      s.material.opacity = f * 0.34;
    });
    this.lampPoolMats.forEach((m) => {
      m.opacity = f * 0.42;
    });
  }

  _buildCityDecorations() {
    const sp = this.track.points[this.track.startIndex];
    const st = this.track.tangents[this.track.startIndex];
    const yaw = Math.atan2(st.x, st.z);

    const group = new THREE.Group();
    group.position.set(sp.x, sp.y, sp.z);
    group.rotation.y = yaw;
    this.scene.add(group);

    // 1. Concrete Planter Boxes with lush manicured shrubs along sidewalk
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x646b75, roughness: 0.88 });
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x2b5f34, roughness: 0.9, flatShading: true });
    for (let z = -66; z <= 54; z += 24) {
      [-1, 1].forEach((side) => {
        const px = side * (this.track.barrierOffset + 6.4);
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.72, 3.2), planterMat);
        box.position.set(px, 0.62, z);
        box.castShadow = true;
        box.receiveShadow = true;
        group.add(box);
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, 0), bushMat);
        bush.scale.set(0.85, 0.72, 1.38);
        bush.position.set(px, 1.28, z);
        bush.castShadow = true;
        group.add(bush);
      });
    }

    // 2. Safety steel bollards along promenade edge
    const bollardGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.95, 8);
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0x262c36, metalness: 0.82, roughness: 0.35 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xff4a2e, emissive: 0xff2e1f, emissiveIntensity: 0.8 });
    for (let z = -72; z <= 62; z += 12) {
      const b = new THREE.Mesh(bollardGeo, bollardMat);
      b.position.set(this.track.barrierOffset + 1.55, 0.74, z);
      group.add(b);
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.1, 8), capMat);
      c.position.set(this.track.barrierOffset + 1.55, 1.15, z);
      group.add(c);
    }

    // 3. Digital LED Circuit Information Totems (glowing motorsport signage)
    const totems = [
      { x: this.track.barrierOffset + 4.4, z: -54, tex: createDigitalBoardTexture(['APEX GT', 'ROUND 07', 'GP CIRCUIT'], '#38bdf8') },
      { x: -(this.track.barrierOffset + 4.4), z: 42, tex: createDigitalBoardTexture(['SECTOR 01', 'FAST TRACK', '342 KM/H'], '#ff4a2e') },
      { x: this.track.barrierOffset + 4.4, z: 58, tex: createDigitalBoardTexture(['WEATHER', 'LIVE TRACK', 'DRS ZONE'], '#34d399') },
    ];
    totems.forEach((tm) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.4, 3.8), bollardMat);
      frame.position.set(tm.x, 3.0, tm.z);
      frame.castShadow = true;
      group.add(frame);

      const screenMat = new THREE.MeshStandardMaterial({
        map: tm.tex,
        emissiveMap: tm.tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.75,
        roughness: 0.15,
      });
      this.digitalMats.push(screenMat);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.85), screenMat);
      scr.rotation.y = tm.x > 0 ? -Math.PI / 2 : Math.PI / 2;
      scr.position.set(tm.x - Math.sign(tm.x) * 0.34, 4.1, tm.z);
      group.add(scr);
    });

    // 4. Animated waving Grand Prix flags along grandstand roof
    const flagColors = [0xff3b2f, 0xffffff, 0x38bdf8, 0xfacc15, 0x10b981, 0xf97316, 0xe2e8f0];
    const poleGeo = new THREE.CylinderGeometry(0.06, 0.08, 6.2, 6);
    for (let i = 0; i < 7; i++) {
      const z = -48 + i * 16;
      const fx = -(this.track.barrierOffset + 2.8);
      const pole = new THREE.Mesh(poleGeo, bollardMat);
      pole.position.set(fx, 16.4, z);
      group.add(pole);

      const flagGeo = new THREE.PlaneGeometry(3.4, 1.55, 10, 2);
      flagGeo.translate(1.7, 0, 0);
      const flag = new THREE.Mesh(
        flagGeo,
        new THREE.MeshStandardMaterial({ color: flagColors[i], roughness: 0.65, side: THREE.DoubleSide })
      );
      flag.position.set(fx, 18.6, z);
      flag.userData.basePos = flagGeo.attributes.position.array.slice();
      flag.userData.phase = i * 1.1;
      group.add(flag);
      this.flagMeshes.push(flag);
    }
  }

  setNightMode(isNight) {
    this.nightMode = isNight;
    this.facadeMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 1.55 : 0.32;
    });
    this.streetLampMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 3.8 : 0.35;
    });
    this.streetLampSprites.forEach((s) => {
      s.material.opacity = isNight ? 0.34 : 0.0;
    });
    this.digitalMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 1.95 : 0.68;
    });
  }

  update(dt, windSpeed = 1.0, wetness = 0.0) {
    this.time += dt;

    // Blink skyscraper aviation beacons in realistic offset rhythm
    const pulse = Math.sin(this.time * 3.1) > 0.35 ? 4.2 : 0.35;
    this.beaconMats.forEach((m) => {
      m.emissiveIntensity = pulse;
    });

    // Streetlamp emissive intensities & light pools are smoothly driven by DayNightClock.setNightFactor
    void wetness;

    // Animate waving paddock flags faster during windy storm weather
    for (let i = 0; i < this.flagMeshes.length; i++) {
      const flag = this.flagMeshes[i];
      const pos = flag.geometry.attributes.position;
      const base = flag.userData.basePos;
      const ph = flag.userData.phase;
      for (let v = 0; v < pos.count; v++) {
        const bx = base[v * 3];
        const amp = (bx / 3.4) * (0.28 + windSpeed * 0.14);
        const wave = Math.sin(this.time * (3.2 + windSpeed * 2.2) - bx * 1.6 + ph) * amp;
        pos.setZ(v, wave);
      }
      pos.needsUpdate = true;
      flag.geometry.computeVertexNormals();
    }
  }
}
