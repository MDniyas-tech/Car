import * as THREE from 'three';
import { clamp, damp, mulberry32, wrapAngle } from '../utils/math.js';
import {
  createAsphaltTextures,
  createBarkTextures,
  createLeafClusterTexture,
  createLightPoolTexture,
  createSidewalkTextures,
} from './textures.js';
import { createCityVehicle, getVehicleLength } from './cityVehicles.js';

/**
 * Complete Realistic City Road Network, Intersections, Parked Cars & Intelligent Traffic AI:
 * - Dedicated 2x4 Downtown Boulevard Grid (x = -222, -286; z = -150, -40, 70, 180)
 *   safely outside the race track barrier (-175.5) and clear of all skyscrapers!
 * - Raised PBR asphalt terrace, dashed yellow centerlines, white stop bars, zebra crosswalks,
 *   sidewalks, marked parking bays, streetlights & synchronized Traffic Light signals.
 * - 26 pooled sculpted city vehicles (Sedan, SUV, Sports, Taxi, Bus, Delivery Van)
 *   with lane following, smooth Bezier intersection turns, turn indicators, brake lights,
 *   red-light stopping, IDM car-following spacing, night headlight pools & distance LOD!
 * - Plus 12 parked vehicles neatly occupying marked parking bays.
 */

const AVENUES_X = [-286, -222]; // West outer ave, East inner boulevard (near grandstand)
const STREETS_Z = [-150, -40, 70, 180];
const ROAD_Y = 0.35;
const ROAD_W = 12.0;
const LANE_OFF = 3.0; // right-hand drive lane offset from road centerline

const PAINT_PALETTE = [
  0xc81e1e, 0x1d4ed8, 0xe5e7eb, 0x0f766e, 0x1f2937, 0x64748b,
  0x9a3412, 0x0369a1, 0xd97706, 0x334155, 0x4338ca, 0xf8fafc,
];

const VEHICLE_TYPES = ['sedan', 'sedan', 'suv', 'sports', 'taxi', 'van', 'bus'];

export class CityTrafficSystem {
  constructor(scene, camera) {
    this.scene = scene;
    this.camera = camera;
    this.time = 0;
    this.isNight = false;
    this.density = 'high'; // 'off' | 'low' | 'medium' | 'high'
    this.densityCounts = { off: 0, low: 10, medium: 18, high: 26 };

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.nodes = [];
    this.segments = [];
    this.signalLights = [];
    this.agents = [];
    this.parkedCars = [];
    this.wetOverlays = [];
    this.lampMats = [];
    this.lampPoolMats = [];

    this._buildRoadGraph();
    this._buildRoadGeometry();
    this._buildIntersectionsAndSignals();
    this._buildParkedVehicles();
    this._buildTrafficAgents();
  }

  _nodeIndex(ix, iz) {
    return ix * STREETS_Z.length + iz;
  }

  _buildRoadGraph() {
    for (let ix = 0; ix < AVENUES_X.length; ix++) {
      for (let iz = 0; iz < STREETS_Z.length; iz++) {
        this.nodes.push({
          id: this._nodeIndex(ix, iz),
          ix,
          iz,
          x: AVENUES_X[ix],
          z: STREETS_Z[iz],
          outgoing: [],
        });
      }
    }

    const addDirected = (fromId, toId, axis) => {
      const a = this.nodes[fromId];
      const b = this.nodes[toId];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const length = Math.hypot(dx, dz);
      const tx = dx / length;
      const tz = dz / length;
      // Right-hand side normal (pointing RIGHT when moving along +tan)
      const rx = -tz;
      const rz = tx;
      const seg = {
        id: this.segments.length,
        from: fromId,
        to: toId,
        axis, // 'ns' or 'ew'
        tx,
        tz,
        rx,
        rz,
        length,
        startX: a.x + rx * LANE_OFF,
        startZ: a.z + rz * LANE_OFF,
        endX: b.x + rx * LANE_OFF,
        endZ: b.z + rz * LANE_OFF,
      };
      this.segments.push(seg);
      a.outgoing.push(seg.id);
    };

    // North-South avenues (two-way)
    for (let ix = 0; ix < AVENUES_X.length; ix++) {
      for (let iz = 0; iz < STREETS_Z.length - 1; iz++) {
        const n0 = this._nodeIndex(ix, iz);
        const n1 = this._nodeIndex(ix, iz + 1);
        addDirected(n0, n1, 'ns');
        addDirected(n1, n0, 'ns');
      }
    }

    // East-West cross streets (two-way)
    for (let iz = 0; iz < STREETS_Z.length; iz++) {
      const n0 = this._nodeIndex(0, iz);
      const n1 = this._nodeIndex(1, iz);
      addDirected(n0, n1, 'ew');
      addDirected(n1, n0, 'ew');
    }
  }

  _buildRoadGeometry() {
    const asphalt = createAsphaltTextures();
    const sw = createSidewalkTextures();
    sw.map.repeat.set(2, 18);

    const roadMat = new THREE.MeshStandardMaterial({
      map: asphalt.map,
      roughnessMap: asphalt.roughnessMap,
      bumpMap: asphalt.bumpMap,
      bumpScale: 0.04,
      roughness: 0.84,
      metalness: 0.08,
    });
    const wetMat = new THREE.MeshStandardMaterial({
      color: 0x0b121c,
      roughness: 0.06,
      metalness: 0.88,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    this.wetOverlays.push(wetMat);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x454d58, roughness: 0.86, metalness: 0.08 });
    const swMat = new THREE.MeshStandardMaterial({ map: sw.map, roughness: 0.8, metalness: 0.04 });
    const yellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xe5e7eb });

    const zMin = STREETS_Z[0];
    const zMax = STREETS_Z[STREETS_Z.length - 1];
    const nsLen = zMax - zMin + ROAD_W;
    const nsMid = (zMin + zMax) * 0.5;

    // 2 North-South avenues with deep concrete terrace foundation + sidewalks + center dashes
    AVENUES_X.forEach((ax) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(ROAD_W + 6, 14, nsLen + 4), concreteMat);
      base.position.set(ax, ROAD_Y - 7.05, nsMid);
      base.receiveShadow = true;
      this.group.add(base);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W, nsLen), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(ax, ROAD_Y, nsMid);
      road.receiveShadow = true;
      this.group.add(road);

      const wet = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W, nsLen), wetMat);
      wet.rotation.x = -Math.PI / 2;
      wet.position.set(ax, ROAD_Y + 0.015, nsMid);
      this.group.add(wet);

      // Dashed yellow centerline between cross streets
      for (let z = zMin + 12; z < zMax - 12; z += 9) {
        if (STREETS_Z.some((sz) => Math.abs(z - sz) < 9.5)) continue;
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 4.2), yellowMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(ax, ROAD_Y + 0.025, z);
        this.group.add(dash);
      }

      // Solid white edge lines + parking bay stripes along outer curb
      [-1, 1].forEach((side) => {
        const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.2, nsLen), whiteMat);
        edge.rotation.x = -Math.PI / 2;
        edge.position.set(ax + side * (ROAD_W * 0.5 - 0.35), ROAD_Y + 0.025, nsMid);
        this.group.add(edge);

        const walk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.32, nsLen), swMat);
        walk.position.set(ax + side * (ROAD_W * 0.5 + 1.6), ROAD_Y + 0.08, nsMid);
        walk.receiveShadow = true;
        this.group.add(walk);
      });
    });

    // 4 East-West cross streets connecting avenues
    const xMin = AVENUES_X[0];
    const xMax = AVENUES_X[1];
    const ewLen = xMax - xMin;
    const ewMid = (xMin + xMax) * 0.5;
    STREETS_Z.forEach((sz) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(ewLen, 14, ROAD_W + 4), concreteMat);
      base.position.set(ewMid, ROAD_Y - 7.05, sz);
      this.group.add(base);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(ewLen, ROAD_W), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(ewMid, ROAD_Y + 0.01, sz);
      road.receiveShadow = true;
      this.group.add(road);

      const wet = new THREE.Mesh(new THREE.PlaneGeometry(ewLen, ROAD_W), wetMat);
      wet.rotation.x = -Math.PI / 2;
      wet.position.set(ewMid, ROAD_Y + 0.022, sz);
      this.group.add(wet);

      for (let x = xMin + 12; x < xMax - 12; x += 8.5) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.24), yellowMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(x, ROAD_Y + 0.03, sz);
        this.group.add(dash);
      }
    });

    // Central urban landscaped plaza strip with realistic broadleaf trees & benches
    const barkTex = createBarkTextures();
    const leafTex = createLeafClusterTexture();
    const treeTrunkMat = new THREE.MeshStandardMaterial({
      map: barkTex.map,
      bumpMap: barkTex.bumpMap,
      bumpScale: 0.1,
      roughness: 0.94,
    });
    const treeLeafMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      alphaTest: 0.36,
      side: THREE.DoubleSide,
      roughness: 0.85,
    });
    const leafPlaneGeo = new THREE.PlaneGeometry(4.6, 4.6);
    const lampPoleMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, metalness: 0.8, roughness: 0.35 });
    for (let iz = 0; iz < STREETS_Z.length - 1; iz++) {
      const midZ = (STREETS_Z[iz] + STREETS_Z[iz + 1]) * 0.5;
      const plaza = new THREE.Mesh(new THREE.BoxGeometry(44, 14, 90), swMat);
      plaza.position.set(ewMid, ROAD_Y - 6.95, midZ);
      plaza.receiveShadow = true;
      this.group.add(plaza);

      // Streetlights & multi-card broadleaf trees framing each city block
      [-28, 0, 28].forEach((dz) => {
        [-18, 18].forEach((dx) => {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 3.6, 7), treeTrunkMat);
          trunk.position.set(ewMid + dx, ROAD_Y + 1.8, midZ + dz);
          trunk.castShadow = true;
          this.group.add(trunk);

          const crownGroup = new THREE.Group();
          crownGroup.position.set(ewMid + dx, ROAD_Y + 4.85, midZ + dz);
          // 3 crossed angled foliage spray cards + horizontal cap for rich 3D canopy volume!
          for (let ci = 0; ci < 3; ci++) {
            const card = new THREE.Mesh(leafPlaneGeo, treeLeafMat);
            card.rotation.y = (ci / 3) * Math.PI;
            card.rotation.x = 0.14 * (ci % 2 === 0 ? 1 : -1);
            card.castShadow = true;
            crownGroup.add(card);
          }
          const topCap = new THREE.Mesh(leafPlaneGeo, treeLeafMat);
          topCap.rotation.x = -Math.PI / 2;
          topCap.position.y = 0.45;
          crownGroup.add(topCap);
          this.group.add(crownGroup);
        });
      });

      // Sleek city boulevard lamp posts
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 7.6, 6), lampPoleMat);
      pole.position.set(ewMid, ROAD_Y + 3.85, midZ);
      this.group.add(pole);
      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xfff5de,
        emissive: 0xffd088,
        emissiveIntensity: 0.4,
      });
      this.lampMats.push(bulbMat);
      const lampHead = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 0.45), bulbMat);
      lampHead.position.set(ewMid, ROAD_Y + 7.65, midZ);
      this.group.add(lampHead);

      // Soft warm falloff pool illuminating boulevard & parked cars at night
      const poolMat = new THREE.MeshBasicMaterial({
        map: createLightPoolTexture(),
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
      });
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), poolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(ewMid, ROAD_Y + 0.12, midZ);
      this.group.add(pool);
      this.lampPoolMats.push(poolMat);
    }
  }

  _buildIntersectionsAndSignals() {
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xeef2f6 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, metalness: 0.85, roughness: 0.3 });
    const housingGeo = new THREE.BoxGeometry(0.45, 1.35, 0.38);
    const bulbGeo = new THREE.SphereGeometry(0.12, 8, 8);

    this.nodes.forEach((node) => {
      // Zebra pedestrian crosswalk stripes on all 4 intersection approaches
      [-1, 1].forEach((side) => {
        for (let o = -4.2; o <= 4.2; o += 1.4) {
          const nsStripe = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 2.5), whiteMat);
          nsStripe.rotation.x = -Math.PI / 2;
          nsStripe.position.set(node.x + o, ROAD_Y + 0.032, node.z + side * (ROAD_W * 0.5 + 1.8));
          this.group.add(nsStripe);
        }
        // Stop bar for incoming lane
        const stopBar = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W * 0.44, 0.42), whiteMat);
        stopBar.rotation.x = -Math.PI / 2;
        stopBar.position.set(node.x - side * LANE_OFF, ROAD_Y + 0.034, node.z + side * (ROAD_W * 0.5 + 3.8));
        this.group.add(stopBar);
      });

      // Physical 2-axis LED traffic signals (NS & EW phases alternate!)
      const signalOffset = (node.ix + node.iz) % 2 === 0 ? 0 : 7.0;
      const nsR = new THREE.MeshBasicMaterial({ color: 0x3a0d0d });
      const nsY = new THREE.MeshBasicMaterial({ color: 0x3a2c0a });
      const nsG = new THREE.MeshBasicMaterial({ color: 0x0a3a22 });
      const ewR = new THREE.MeshBasicMaterial({ color: 0x3a0d0d });
      const ewY = new THREE.MeshBasicMaterial({ color: 0x3a2c0a });
      const ewG = new THREE.MeshBasicMaterial({ color: 0x0a3a22 });

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5.8, 6), poleMat);
      pole.position.set(node.x + ROAD_W * 0.5 + 0.85, ROAD_Y + 2.9, node.z + ROAD_W * 0.5 + 0.85);
      this.group.add(pole);

      const boxNS = new THREE.Mesh(housingGeo, poleMat);
      boxNS.position.set(pole.position.x, ROAD_Y + 5.7, pole.position.z);
      this.group.add(boxNS);
      const r1 = new THREE.Mesh(bulbGeo, nsR); r1.position.set(pole.position.x, ROAD_Y + 6.08, pole.position.z + 0.2);
      const y1 = new THREE.Mesh(bulbGeo, nsY); y1.position.set(pole.position.x, ROAD_Y + 5.7, pole.position.z + 0.2);
      const g1 = new THREE.Mesh(bulbGeo, nsG); g1.position.set(pole.position.x, ROAD_Y + 5.32, pole.position.z + 0.2);
      this.group.add(r1, y1, g1);

      const pole2 = pole.clone();
      pole2.position.set(node.x - ROAD_W * 0.5 - 0.85, ROAD_Y + 2.9, node.z - ROAD_W * 0.5 - 0.85);
      this.group.add(pole2);
      const boxEW = new THREE.Mesh(housingGeo, poleMat);
      boxEW.position.set(pole2.position.x, ROAD_Y + 5.7, pole2.position.z);
      boxEW.rotation.y = Math.PI / 2;
      this.group.add(boxEW);
      const r2 = new THREE.Mesh(bulbGeo, ewR); r2.position.set(pole2.position.x + 0.2, ROAD_Y + 6.08, pole2.position.z);
      const y2 = new THREE.Mesh(bulbGeo, ewY); y2.position.set(pole2.position.x + 0.2, ROAD_Y + 5.7, pole2.position.z);
      const g2 = new THREE.Mesh(bulbGeo, ewG); g2.position.set(pole2.position.x + 0.2, ROAD_Y + 5.32, pole2.position.z);
      this.group.add(r2, y2, g2);

      this.signalLights.push({ nodeId: node.id, offset: signalOffset, nsR, nsY, nsG, ewR, ewY, ewG, nsState: 'green', ewState: 'red' });
    });
  }

  _buildParkedVehicles() {
    // 12 Parked sculpted vehicles neatly nestled inside marked sidewalk parking bays
    const rand = mulberry32(50211);
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xd1d5db });
    const bayPositions = [];
    [-112, -88, -68, -10, 12, 34, 96, 118, 140].forEach((z) => {
      bayPositions.push({ x: AVENUES_X[1] + ROAD_W * 0.5 + 1.65, z, yaw: 0 });
    });
    [-108, -76, 18].forEach((z) => {
      bayPositions.push({ x: AVENUES_X[0] - ROAD_W * 0.5 - 1.65, z, yaw: Math.PI });
    });

    bayPositions.forEach((bp, i) => {
      // Painted parking bay line
      const line = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.16), whiteMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(bp.x, ROAD_Y + 0.26, bp.z - 3.1);
      this.group.add(line);

      const type = i === 4 ? 'van' : i === 7 ? 'taxi' : ['sedan', 'suv', 'sports'][i % 3];
      const paint = PAINT_PALETTE[Math.floor(rand() * PAINT_PALETTE.length)];
      const car = createCityVehicle(type, paint);
      car.root.position.set(bp.x, ROAD_Y + 0.22, bp.z);
      car.root.rotation.y = bp.yaw;
      car.updateLights(false, 0, false);
      this.group.add(car.root);
      this.parkedCars.push(car);
    });
  }

  _buildTrafficAgents() {
    const rand = mulberry32(77319);
    const maxAgents = this.densityCounts.high;

    for (let i = 0; i < maxAgents; i++) {
      const type = VEHICLE_TYPES[i % VEHICLE_TYPES.length];
      const paint = PAINT_PALETTE[Math.floor(rand() * PAINT_PALETTE.length)];
      const model = createCityVehicle(type, paint);
      this.group.add(model.root);

      const segIdx = i % this.segments.length;
      const seg = this.segments[segIdx];
      const dist = ((i * 19) % Math.max(20, seg.length - 22)) + 10;

      const agent = {
        id: i,
        type,
        len: getVehicleLength(type),
        model,
        segId: segIdx,
        dist,
        speed: model.spec.baseSpeed * (0.85 + rand() * 0.28),
        cruiseSpeed: model.spec.baseSpeed * (0.85 + rand() * 0.28),
        x: seg.startX + seg.tx * dist,
        z: seg.startZ + seg.tz * dist,
        yaw: Math.atan2(seg.tx, seg.tz),
        prevSpeed: model.spec.baseSpeed,
        pitch: 0,
        roll: 0,
        steerVisual: 0,
        braking: false,
        turnDir: 0, // -1 right, 0 straight, +1 left
        nextSegId: -1,
        inTurn: false,
        turnT: 0,
        turnP0: new THREE.Vector2(),
        turnP1: new THREE.Vector2(),
        turnP2: new THREE.Vector2(),
        active: true,
      };
      this._pickNextTurn(agent);
      this.agents.push(agent);
    }
  }

  _pickNextTurn(agent) {
    const seg = this.segments[agent.segId];
    const node = this.nodes[seg.to];
    // Avoid immediate U-turn when other options exist
    let candidates = node.outgoing.filter((sid) => this.segments[sid].to !== seg.from);
    if (candidates.length === 0) candidates = node.outgoing;
    const pickId = candidates[Math.floor(Math.random() * candidates.length)];
    agent.nextSegId = pickId;

    const next = this.segments[pickId];
    const cross = seg.tx * next.tz - seg.tz * next.tx; // > 0 means turning RIGHT in XZ (since +Y up)
    if (Math.abs(cross) < 0.25) agent.turnDir = 0;
    else agent.turnDir = cross < 0 ? 1 : -1; // +1 = left, -1 = right
  }

  setDensity(level) {
    this.density = level in this.densityCounts ? level : 'high';
    const limit = this.densityCounts[this.density];
    this.agents.forEach((a, i) => {
      a.active = i < limit;
      a.model.root.visible = a.active;
    });
  }

  setNightFactor(f) {
    this.isNight = f > 0.5;
    this.agents.forEach((a) => {
      if (a.model?.headPool?.material) {
        a.model.headPool.material.opacity = Math.max(0, (f - 0.2) * 0.72);
      }
    });
    this.lampMats.forEach((m) => {
      m.emissiveIntensity = 0.28 + f * 2.9;
    });
    this.lampPoolMats.forEach((m) => {
      m.opacity = f * 0.46;
    });
  }

  setNightMode(isNight) {
    this.isNight = isNight;
    this.agents.forEach((a) => a.model.setNightMode(isNight));
    this.lampMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 3.2 : 0.35;
    });
  }

  setWetness(wetness) {
    this.wetOverlays.forEach((m) => {
      m.opacity = clamp(0.06 + wetness * 0.42, 0.05, 0.48);
    });
  }

  applyHitRecoil(agent, nx, nz, strength) {
    if (!agent) return;
    agent.hitTimer = 1.65;
    agent.knockVx = nx * clamp(strength * 14, 3, 18);
    agent.knockVz = nz * clamp(strength * 14, 3, 18);
    agent.spinVel = (Math.random() > 0.5 ? 1 : -1) * clamp(strength * 2.4, 0.4, 2.8);
    agent.speed = 0;
    agent.braking = true;
    agent.pitch = -0.055 * clamp(strength, 0.3, 1.0);
    agent.roll = (Math.random() > 0.5 ? 1 : -1) * 0.08 * clamp(strength, 0.3, 1.0);
  }

  update(dt) {
    this.time += dt;
    const blinkOn = Math.sin(this.time * 9.5) > 0;

    // 1. Update synchronized Traffic Signal phases (14s cycle per intersection)
    for (let i = 0; i < this.signalLights.length; i++) {
      const sl = this.signalLights[i];
      const cyc = (this.time + sl.offset) % 14.0;
      if (cyc < 5.5) {
        sl.nsState = 'green';
        sl.ewState = 'red';
      } else if (cyc < 7.0) {
        sl.nsState = 'amber';
        sl.ewState = 'red';
      } else if (cyc < 12.5) {
        sl.nsState = 'red';
        sl.ewState = 'green';
      } else {
        sl.nsState = 'red';
        sl.ewState = 'amber';
      }
      sl.nsR.color.setHex(sl.nsState === 'red' ? 0xff2214 : 0x3a0d0d);
      sl.nsY.color.setHex(sl.nsState === 'amber' ? 0xfacc15 : 0x3a2c0a);
      sl.nsG.color.setHex(sl.nsState === 'green' ? 0x10e86c : 0x0a3a22);
      sl.ewR.color.setHex(sl.ewState === 'red' ? 0xff2214 : 0x3a0d0d);
      sl.ewY.color.setHex(sl.ewState === 'amber' ? 0xfacc15 : 0x3a2c0a);
      sl.ewG.color.setHex(sl.ewState === 'green' ? 0x10e86c : 0x0a3a22);
    }

    const camPos = this.camera ? this.camera.position : null;

    // 2. Intelligent Traffic AI Update
    for (let i = 0; i < this.agents.length; i++) {
      const a = this.agents[i];
      if (!a.active) continue;

      // Physical knockback & spin recovery if struck by the player!
      if (a.hitTimer && a.hitTimer > 0) {
        a.hitTimer -= dt;
        a.x += (a.knockVx || 0) * dt;
        a.z += (a.knockVz || 0) * dt;
        a.knockVx = (a.knockVx || 0) * Math.exp(-dt * 4.8);
        a.knockVz = (a.knockVz || 0) * Math.exp(-dt * 4.8);
        a.yaw = wrapAngle(a.yaw + (a.spinVel || 0) * dt);
        a.spinVel = (a.spinVel || 0) * Math.exp(-dt * 5.2);
        a.pitch = damp(a.pitch || 0, 0, 5.5, dt);
        a.roll = damp(a.roll || 0, 0, 5.5, dt);
        a.model.updateLights(true, 0, blinkOn);
        a.model.root.position.set(a.x, ROAD_Y, a.z);
        a.model.root.rotation.order = 'YXZ';
        a.model.root.rotation.y = a.yaw;
        a.model.setSuspension(a.pitch, a.roll, 0);
        continue;
      }

      if (a.inTurn) {
        const turnSpeed = Math.max(4.5, a.cruiseSpeed * 0.65);
        a.speed = damp(a.speed, turnSpeed, 3.5, dt);
        a.turnT += (a.speed / 12.5) * dt;
        const t = Math.min(1, a.turnT);
        const mt = 1 - t;
        const nx = mt * mt * a.turnP0.x + 2 * mt * t * a.turnP1.x + t * t * a.turnP2.x;
        const nz = mt * mt * a.turnP0.y + 2 * mt * t * a.turnP1.y + t * t * a.turnP2.y;
        const dx = nx - a.x;
        const dz = nz - a.z;
        if (dx * dx + dz * dz > 0.0001) {
          a.yaw = wrapAngle(Math.atan2(dx, dz));
        }
        a.x = nx;
        a.z = nz;
        a.braking = false;
        a.model.spinWheels(a.speed, dt);
        a.model.updateLights(false, a.turnDir, blinkOn);

        if (t >= 1) {
          a.inTurn = false;
          a.segId = a.nextSegId;
          a.dist = ROAD_W * 0.5 + 3.2;
          this._pickNextTurn(a);
        }
      } else {
        const seg = this.segments[a.segId];
        const stopLineDist = seg.length - (ROAD_W * 0.5 + 4.4);
        let desiredSpeed = a.cruiseSpeed;
        let mustBrake = false;

        // Traffic light stop check
        const sl = this.signalLights[seg.to];
        const sigState = seg.axis === 'ns' ? sl.nsState : sl.ewState;
        const distToStop = stopLineDist - a.dist;
        if (sigState !== 'green' && distToStop > -0.5 && distToStop < 20) {
          if (distToStop < 3.6) {
            desiredSpeed = 0;
            mustBrake = true;
          } else {
            desiredSpeed = Math.min(desiredSpeed, distToStop * 0.7);
            mustBrake = true;
          }
        }

        // IDM-style car-following spacing against vehicles ahead on the same lane
        for (let j = 0; j < this.agents.length; j++) {
          if (i === j) continue;
          const b = this.agents[j];
          if (!b.active || b.inTurn || b.segId !== a.segId) continue;
          const gap = b.dist - a.dist - (a.len + b.len) * 0.5;
          if (gap > -1 && gap < 18) {
            if (gap < 3.6) {
              desiredSpeed = 0;
              mustBrake = true;
            } else {
              desiredSpeed = Math.min(desiredSpeed, Math.min(b.speed, gap * 0.78));
              if (desiredSpeed < a.speed - 0.8) mustBrake = true;
            }
          }
        }

        // Smooth acceleration & braking
        const rate = desiredSpeed < a.speed ? 4.2 : 2.1;
        a.speed = damp(a.speed, desiredSpeed, rate, dt);
        a.braking = mustBrake || (a.speed < a.cruiseSpeed * 0.35 && desiredSpeed === 0);
        a.dist += a.speed * dt;

        a.x = seg.startX + seg.tx * a.dist;
        a.z = seg.startZ + seg.tz * a.dist;
        a.yaw = Math.atan2(seg.tx, seg.tz);

        // Activate amber turn indicator when approaching intersection turn!
        const approachingTurn = seg.length - a.dist < 22 ? a.turnDir : 0;
        a.model.spinWheels(a.speed, dt);
        a.model.updateLights(a.braking, approachingTurn, blinkOn);

        // Enter smooth quadratic Bezier intersection turn
        if (a.dist >= seg.length - (ROAD_W * 0.5 + 1.8)) {
          const next = this.segments[a.nextSegId];
          const node = this.nodes[seg.to];
          const exitDist = ROAD_W * 0.5 + 3.2;
          a.inTurn = true;
          a.turnT = 0;
          a.turnP0.set(a.x, a.z);
          a.turnP1.set(node.x + seg.rx * LANE_OFF * 0.45, node.z + seg.rz * LANE_OFF * 0.45);
          a.turnP2.set(next.startX + next.tx * exitDist, next.startZ + next.tz * exitDist);
        }
      }

      // Smooth acceleration, brake-dive, cornering roll & front wheel steering visuals
      const accel = (a.speed - (a.prevSpeed ?? a.speed)) / Math.max(dt, 0.01);
      a.prevSpeed = a.speed;
      const targetPitch = clamp(-accel * 0.0085, -0.036, 0.028);
      const targetRoll = a.inTurn ? clamp(a.turnDir * a.speed * 0.0052, -0.045, 0.045) : 0;
      const targetSteer = a.inTurn ? a.turnDir * 0.34 : 0;
      a.pitch = damp(a.pitch || 0, targetPitch, 7.5, dt);
      a.roll = damp(a.roll || 0, targetRoll, 7.5, dt);
      a.steerVisual = damp(a.steerVisual || 0, targetSteer, 8.5, dt);

      a.model.root.position.set(a.x, ROAD_Y, a.z);
      a.model.root.rotation.order = 'YXZ';
      a.model.root.rotation.y = a.yaw;
      a.model.setSuspension(a.pitch, a.roll, a.steerVisual);

      // Distance-based LOD for silky frame rates
      if (camPos) {
        const d2 = (a.x - camPos.x) ** 2 + (a.z - camPos.z) ** 2;
        a.model.setLOD(d2 < 170 * 170);
      }
    }
  }
}
