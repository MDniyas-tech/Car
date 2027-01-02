import * as THREE from 'three';
import { TRACK_CONFIG } from '../config/constants.js';
import { CIRCUITS } from '../config/circuits.js';
import { clamp, fbm2D, mulberry32, smoothstep, wrapIndex } from '../utils/math.js';
import {
  createArchConcreteTexture,
  createAsphaltTextures,
  createBannerTexture,
  createBarkTextures,
  createBrakeBoardTexture,
  createCheckeredTexture,
  createCurbTexture,
  createDesertBermTexture,
  createDesertMudTextures,
  createDesertSandTextures,
  createGarageBayTexture,
  createGlowTexture,
  createGrassTextures,
  createGravelTexture,
  createGuardrailTexture,
  createMudBermTexture,
  createMudTextures,
  createPineFoliageTexture,
} from './textures.js';
import { createLakeReflector, createWetAsphaltReflector } from './planarReflector.js';

export class RaceTrack {
  constructor(scene, circuit = null) {
    this.rootScene = scene;
    this.scene = new THREE.Group();
    this.rootScene.add(this.scene);
    this.circuit = circuit || CIRCUITS[0];
    this.isMud = this.circuit.surface === 'mud';
    this.isDesert = this.circuit.biome === 'desert';

    this.samples = TRACK_CONFIG.samples;
    this.roadHalfWidth = TRACK_CONFIG.roadHalfWidth;
    this.curbWidth = TRACK_CONFIG.curbWidth;
    this.barrierOffset = TRACK_CONFIG.barrierOffset;

    this.points = [];
    this.tangents = [];
    this.rights = [];
    this.ups = [];
    this.curvatures = [];
    this.arcLengths = [];
    this.totalLength = 0;
    this.bounds = { minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity };

    this.floodlightMats = [];
    this.neonStripMats = [];
    this.startLightMeshes = [];
    this.racingLineMesh = null;
    this.waterMesh = null;
    this.roadReflector = null;
    this.lakeReflector = null;
    this.sssUniforms = {
      uSssSunDir: { value: new THREE.Vector3(0.6, 0.3, 0.7).normalize() },
      uSssStrength: { value: 0.65 },
    };

    this._buildSpline();
    this._buildRoad();
    this._buildCurbsAndRunoff();
    this._buildGuardrailsAndTireWalls();
    this._buildStartFinishGantryAndGrid();
    this._buildTerrainAndWater();
    if (this.isDesert) this._buildDesertMesas();
    else this._buildMountains();
    this._buildGrandstandsAndPitWall();
    if (this.isDesert) this._buildDesertFlora();
    else this._buildTreesAndScenery();
    this._buildFloodlightsAndBoards();
    if (!this.isDesert) this._buildNeonArchitecture();
    if (!this.isDesert) this._buildPlanarReflections();
    this._buildRacingLine();
  }

  _buildSpline() {
    const s = this.circuit?.scale ?? 1.22;
    const raw = this.circuit?.raw ?? CIRCUITS[0].raw;

    const ctrl = raw.map(([x, y, z]) => new THREE.Vector3(x * s, y, z * s));
    this.curve = new THREE.CatmullRomCurve3(ctrl, true, 'catmullrom', 0.46);

    const n = this.samples;
    const worldUp = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < n; i++) {
      const t = i / n;
      const p = this.curve.getPointAt(t);
      const tan = this.curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tan, worldUp).normalize();
      const up = new THREE.Vector3().crossVectors(right, tan).normalize();

      this.points.push(p);
      this.tangents.push(tan);
      this.rights.push(right);
      this.ups.push(up);

      if (p.x < this.bounds.minX) this.bounds.minX = p.x;
      if (p.x > this.bounds.maxX) this.bounds.maxX = p.x;
      if (p.z < this.bounds.minZ) this.bounds.minZ = p.z;
      if (p.z > this.bounds.maxZ) this.bounds.maxZ = p.z;
    }

    // Arc lengths & signed curvature (positive = turning right)
    let accum = 0;
    this.arcLengths.push(0);
    for (let i = 1; i <= n; i++) {
      const prev = this.points[i - 1];
      const curr = this.points[i % n];
      accum += prev.distanceTo(curr);
      if (i < n) this.arcLengths.push(accum);
    }
    this.totalLength = accum;

    for (let i = 0; i < n; i++) {
      const prev = this.tangents[wrapIndex(i - 2, n)];
      const next = this.tangents[wrapIndex(i + 2, n)];
      const delta = new THREE.Vector3().subVectors(next, prev);
      const signed = delta.dot(this.rights[i]);
      const ds = (this.totalLength / n) * 4;
      this.curvatures.push(signed / Math.max(ds, 1));
    }

    // Precompute start line sample index (near x=-132*s, z=0)
    this.startIndex = 0;
    let bestD = Infinity;
    for (let i = 0; i < n; i++) {
      const p = this.points[i];
      if (p.x < 0) {
        const d = Math.abs(p.z);
        if (d < bestD) {
          bestD = d;
          this.startIndex = i;
        }
      }
    }
  }

  _buildRibbonGeometry(offsetLeft, offsetRight, yOffset = 0, uvLengthScale = 0.055) {
    const n = this.samples;
    const positions = new Float32Array((n + 1) * 2 * 3);
    const uvs = new Float32Array((n + 1) * 2 * 2);
    const indices = [];

    for (let i = 0; i <= n; i++) {
      const idx = i % n;
      const p = this.points[idx];
      const r = this.rights[idx];
      const dist = i === n ? this.totalLength : this.arcLengths[idx];

      const lx = p.x + r.x * offsetLeft;
      const ly = p.y + yOffset;
      const lz = p.z + r.z * offsetLeft;

      const rx = p.x + r.x * offsetRight;
      const ry = p.y + yOffset;
      const rz = p.z + r.z * offsetRight;

      const vi = i * 2;
      positions[vi * 3] = lx;
      positions[vi * 3 + 1] = ly;
      positions[vi * 3 + 2] = lz;
      uvs[vi * 2] = 0;
      uvs[vi * 2 + 1] = dist * uvLengthScale;

      positions[(vi + 1) * 3] = rx;
      positions[(vi + 1) * 3 + 1] = ry;
      positions[(vi + 1) * 3 + 2] = rz;
      uvs[(vi + 1) * 2] = 1;
      uvs[(vi + 1) * 2 + 1] = dist * uvLengthScale;

      if (i < n) {
        const a = vi;
        const b = vi + 1;
        const c = vi + 2;
        const d = vi + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  _applyProceduralSurfaceNoise(mat, scale = 0.045, strength = 0.14) {
    // Breaks up texture tiling across asphalt, mud & terrain using world-space value/fBm noise
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vNoiseWorldPos;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvNoiseWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vNoiseWorldPos;
           float pnHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
           float pnVal(vec2 p) {
             vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
             return mix(mix(pnHash(i), pnHash(i + vec2(1.0, 0.0)), f.x),
                        mix(pnHash(i + vec2(0.0, 1.0)), pnHash(i + vec2(1.0, 1.0)), f.x), f.y);
           }
           float pnFbm(vec2 p) {
             return pnVal(p) * 0.55 + pnVal(p * 2.13 + vec2(17.1, 9.3)) * 0.30 + pnVal(p * 4.41 + vec2(3.7, 21.5)) * 0.15;
           }`
        )
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
           float macroN = pnFbm(vNoiseWorldPos.xz * ${scale.toFixed(4)});
           float gritN = pnVal(vNoiseWorldPos.xz * ${(scale * 9.5).toFixed(4)});
           diffuseColor.rgb *= (1.0 + (macroN - 0.5) * ${(strength * 1.4).toFixed(3)} + (gritN - 0.5) * ${(strength * 0.45).toFixed(3)});`
        );
    };
    mat.customProgramCacheKey = () => `proc-noise-${scale}-${strength}`;
    return mat;
  }

  _buildRoad() {
    const texSet = this.isDesert
      ? createDesertMudTextures()
      : this.isMud
      ? createMudTextures()
      : createAsphaltTextures();
    const roadGeo = this._buildRibbonGeometry(-this.roadHalfWidth, this.roadHalfWidth, 0.08, 0.048);
    const roadMat = this._applyProceduralSurfaceNoise(
      new THREE.MeshStandardMaterial({
        map: texSet.map,
        roughnessMap: texSet.roughnessMap,
        bumpMap: texSet.bumpMap,
        bumpScale: this.isDesert ? 0.22 : this.isMud ? 0.16 : 0.045,
        roughness: this.isDesert ? 0.72 : this.isMud ? 0.76 : 0.88,
        metalness: this.isDesert ? 0.06 : this.isMud ? 0.08 : 0.06,
      }),
      0.055,
      this.isMud ? 0.22 : 0.14
    );
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.receiveShadow = true;
    this.scene.add(roadMesh);

    // Shoulder base extending beneath curbs/berms to avoid any seams
    const baseGeo = this._buildRibbonGeometry(
      -(this.roadHalfWidth + 0.6),
      this.roadHalfWidth + 0.6,
      0.03,
      0.04
    );
    const baseMat = new THREE.MeshStandardMaterial({
      color: this.isDesert ? 0x7d4c2a : this.isMud ? 0x3b2a1c : 0x26282c,
      roughness: 0.96,
      metalness: 0.02,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.receiveShadow = true;
    this.scene.add(baseMesh);
  }

  _buildCurbsAndRunoff() {
    const curbTex = this.isDesert
      ? createDesertBermTexture()
      : this.isMud
      ? createMudBermTexture()
      : createCurbTexture();
    const gravelTex = this.isDesert
      ? createDesertBermTexture()
      : this.isMud
      ? createMudBermTexture()
      : createGravelTexture();

    // Runoff beds along both sides (red-clay berms for Desert, churned earth for Mud Rally, gravel for GP)
    const runoffMat = new THREE.MeshStandardMaterial({
      map: gravelTex,
      color: this.isDesert ? 0xc08a58 : this.isMud ? 0x6b5038 : 0xffffff,
      roughness: 0.98,
      metalness: 0.0,
    });
    const leftRunoff = new THREE.Mesh(
      this._buildRibbonGeometry(-(this.barrierOffset + 0.8), -this.roadHalfWidth, -0.02, 0.085),
      runoffMat
    );
    leftRunoff.receiveShadow = true;
    this.scene.add(leftRunoff);

    const rightRunoff = new THREE.Mesh(
      this._buildRibbonGeometry(this.roadHalfWidth, this.barrierOffset + 0.8, -0.02, 0.085),
      runoffMat
    );
    rightRunoff.receiveShadow = true;
    this.scene.add(rightRunoff);

    // FIA red/white rumble curbs placed specifically on corners & apexes
    const curbMat = new THREE.MeshStandardMaterial({
      map: curbTex,
      roughness: 0.72,
      metalness: 0.04,
    });

    const n = this.samples;
    const makeCurbRuns = (sideSign) => {
      const active = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        // Place curbs on both inside apex and outside exit where curvature is notable
        const c = this.curvatures[i];
        const absC = Math.abs(c);
        const inside = (c > 0 && sideSign > 0) || (c < 0 && sideSign < 0);
        if ((inside && absC > 0.0042) || (!inside && absC > 0.0075)) {
          active[i] = 1;
        }
      }
      // Dilate slightly for smooth curb lengths
      const smooth = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        let on = false;
        for (let k = -3; k <= 3; k++) {
          if (active[wrapIndex(i + k, n)]) {
            on = true;
            break;
          }
        }
        smooth[i] = on ? 1 : 0;
      }

      const positions = [];
      const uvs = [];
      const indices = [];
      let vIdx = 0;
      const inner = sideSign * (this.roadHalfWidth - 0.15);
      const outer = sideSign * (this.roadHalfWidth + this.curbWidth);

      for (let i = 0; i < n; i++) {
        if (!smooth[i]) continue;
        const j = (i + 1) % n;
        const p0 = this.points[i];
        const r0 = this.rights[i];
        const p1 = this.points[j];
        const r1 = this.rights[j];
        const d0 = this.arcLengths[i] * 0.14;
        const d1 = (i + 1 === n ? this.totalLength : this.arcLengths[j]) * 0.14;

        const lo = Math.min(inner, outer);
        const hi = Math.max(inner, outer);
        const hInner = sideSign > 0 ? 0.095 : 0.16;
        const hOuter = sideSign > 0 ? 0.16 : 0.095;

        positions.push(
          p0.x + r0.x * lo, p0.y + hInner, p0.z + r0.z * lo,
          p0.x + r0.x * hi, p0.y + hOuter, p0.z + r0.z * hi,
          p1.x + r1.x * lo, p1.y + hInner, p1.z + r1.z * lo,
          p1.x + r1.x * hi, p1.y + hOuter, p1.z + r1.z * hi
        );
        uvs.push(0, d0, 1, d0, 0, d1, 1, d1);
        indices.push(vIdx, vIdx + 1, vIdx + 2, vIdx + 1, vIdx + 3, vIdx + 2);
        vIdx += 4;
      }

      if (positions.length === 0) return;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, curbMat);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      this.scene.add(mesh);
    };

    makeCurbRuns(-1);
    makeCurbRuns(1);
  }

  _buildGuardrailsAndTireWalls() {
    const n = this.samples;
    const railTex = createGuardrailTexture();
    const railMat = new THREE.MeshStandardMaterial({
      map: railTex,
      metalness: 0.72,
      roughness: 0.34,
      side: THREE.DoubleSide,
    });

    const postGeo = new THREE.BoxGeometry(0.18, 1.35, 0.18);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, metalness: 0.65, roughness: 0.5 });

    const buildRail = (sideSign) => {
      const positions = new Float32Array((n + 1) * 2 * 3);
      const uvs = new Float32Array((n + 1) * 2 * 2);
      const indices = [];
      const offset = sideSign * this.barrierOffset;

      for (let i = 0; i <= n; i++) {
        const idx = i % n;
        const p = this.points[idx];
        const r = this.rights[idx];
        const dist = i === n ? this.totalLength : this.arcLengths[idx];
        const x = p.x + r.x * offset;
        const z = p.z + r.z * offset;

        const vi = i * 2;
        positions[vi * 3] = x;
        positions[vi * 3 + 1] = p.y + 0.18;
        positions[vi * 3 + 2] = z;
        uvs[vi * 2] = dist * 0.16;
        uvs[vi * 2 + 1] = 0;

        positions[(vi + 1) * 3] = x;
        positions[(vi + 1) * 3 + 1] = p.y + 1.18;
        positions[(vi + 1) * 3 + 2] = z;
        uvs[(vi + 1) * 2] = dist * 0.16;
        uvs[(vi + 1) * 2 + 1] = 1;

        if (i < n) {
          const a = vi;
          const b = vi + 1;
          const c = vi + 2;
          const d = vi + 3;
          indices.push(a, c, b, b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, railMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);

      // Instanced vertical steel support posts
      const postCount = Math.floor(n / 2);
      const posts = new THREE.InstancedMesh(postGeo, postMat, postCount);
      posts.castShadow = true;
      const dummy = new THREE.Object3D();
      let pi = 0;
      for (let i = 0; i < n && pi < postCount; i += 2) {
        const p = this.points[i];
        const r = this.rights[i];
        dummy.position.set(p.x + r.x * (offset + sideSign * 0.12), p.y + 0.55, p.z + r.z * (offset + sideSign * 0.12));
        dummy.rotation.set(0, Math.atan2(this.tangents[i].x, this.tangents[i].z), 0);
        dummy.updateMatrix();
        posts.setMatrixAt(pi++, dummy.matrix);
      }
      posts.instanceMatrix.needsUpdate = true;
      this.scene.add(posts);
    };

    buildRail(-1);
    buildRail(1);

    // Tire wall stacks on sharp outer braking zones
    const tireGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.42, 12);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x16181d, roughness: 0.92, metalness: 0.05 });
    const tireMatrices = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const c = this.curvatures[i];
      if (Math.abs(c) > 0.0082) {
        const outerSide = c > 0 ? -1 : 1;
        const p = this.points[i];
        const r = this.rights[i];
        const dist = outerSide * (this.barrierOffset - 0.72);
        for (let row = 0; row < 2; row++) {
          dummy.position.set(p.x + r.x * dist, p.y + 0.25 + row * 0.44, p.z + r.z * dist);
          dummy.rotation.set(0, i * 0.3, 0);
          dummy.updateMatrix();
          tireMatrices.push(dummy.matrix.clone());
        }
      }
    }
    if (tireMatrices.length > 0) {
      const tireInst = new THREE.InstancedMesh(tireGeo, tireMat, tireMatrices.length);
      tireInst.castShadow = true;
      tireInst.receiveShadow = true;
      tireMatrices.forEach((m, idx) => tireInst.setMatrixAt(idx, m));
      tireInst.instanceMatrix.needsUpdate = true;
      this.scene.add(tireInst);
    }
  }

  _buildStartFinishGantryAndGrid() {
    const idx = this.startIndex;
    const p = this.points[idx];
    const tan = this.tangents[idx];
    const right = this.rights[idx];
    const yaw = Math.atan2(tan.x, tan.z);

    const group = new THREE.Group();
    group.position.set(p.x, p.y, p.z);
    group.rotation.y = yaw;
    this.scene.add(group);

    // Checkered Start/Finish Line painted on tarmac
    const checkTex = createCheckeredTexture();
    const lineMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(this.roadHalfWidth * 1.94, 3.8),
      new THREE.MeshStandardMaterial({
        map: checkTex,
        roughness: 0.78,
        metalness: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      })
    );
    lineMesh.rotation.x = -Math.PI / 2;
    lineMesh.position.y = 0.095;
    lineMesh.receiveShadow = true;
    group.add(lineMesh);

    // Painted starting grid brackets behind line (full 12-car 2x6 staggered GT3 grid)
    const boxMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9, side: THREE.DoubleSide });
    for (let slot = 0; slot < 12; slot++) {
      const row = Math.floor(slot / 2);
      const col = slot % 2 === 0 ? -1 : 1;
      const gx = col * 3.1;
      const gz = -(10 + row * 11 + col * 2.1); // behind the line (since +Z in group is forward)
      const frontBar = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.22), boxMat);
      frontBar.rotation.x = -Math.PI / 2;
      frontBar.position.set(gx, 0.098, gz + 2.4);
      group.add(frontBar);

      const leftBar = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.5), boxMat);
      leftBar.rotation.x = -Math.PI / 2;
      leftBar.position.set(gx - 1.3, 0.098, gz + 1.65);
      group.add(leftBar);

      const rightBar = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.5), boxMat);
      rightBar.rotation.x = -Math.PI / 2;
      rightBar.position.set(gx + 1.3, 0.098, gz + 1.65);
      group.add(rightBar);
    }

    // Steel Overhead Gantry Bridge
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1f242e, metalness: 0.78, roughness: 0.34 });
    const span = this.barrierOffset * 2 + 2.0;
    const pillarGeo = new THREE.BoxGeometry(1.1, 11.2, 1.4);
    const leftP = new THREE.Mesh(pillarGeo, pillarMat);
    leftP.position.set(-span / 2, 5.4, 0);
    leftP.castShadow = true;
    group.add(leftP);

    const rightP = new THREE.Mesh(pillarGeo, pillarMat);
    rightP.position.set(span / 2, 5.4, 0);
    rightP.castShadow = true;
    group.add(rightP);

    const beamGeo = new THREE.BoxGeometry(span + 1.6, 2.35, 1.5);
    const bannerTex = this.isDesert
      ? createBannerTexture('SAHARA WADI', 'DESERT MUD RAID', '#2e180c', '#f59e0b')
      : this.isMud
      ? createBannerTexture('MUDSTONE', 'RALLYCROSS STAGE', '#271a0f', '#f59e0b')
      : createBannerTexture('APEX GT', 'GRAND PRIX CIRCUIT', '#0e1218', '#ff4a2e');
    const bannerMat = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.42, metalness: 0.25 });
    const beam = new THREE.Mesh(beamGeo, [pillarMat, pillarMat, pillarMat, pillarMat, bannerMat, bannerMat]);
    beam.position.set(0, 9.6, 0);
    beam.castShadow = true;
    group.add(beam);

    // Physical 5-pod F1 Starting Lights hanging beneath gantry
    const podHousing = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.95, 0.65), pillarMat);
    podHousing.position.set(0, 7.85, -0.45);
    group.add(podHousing);

    for (let i = 0; i < 5; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x2a1010,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.2,
      });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), mat);
      bulb.position.set((i - 2) * 1.25, 7.85, -0.78);
      group.add(bulb);
      this.startLightMeshes.push(mat);
    }

    // Two extra sponsor bridges on other sections for great visual landmarks
    const bridgeIndices = [Math.floor(this.samples * 0.34), Math.floor(this.samples * 0.72)];
    const bridgeTitles = [
      ['VELOCE', 'PERFORMANCE TIRES', '#111827', '#38bdf8'],
      ['AERO LAB', 'CARBON SERIES', '#18181b', '#facc15'],
    ];
    bridgeIndices.forEach((bIdx, k) => {
      const bp = this.points[bIdx];
      const bt = this.tangents[bIdx];
      const bg = new THREE.Group();
      bg.position.set(bp.x, bp.y, bp.z);
      bg.rotation.y = Math.atan2(bt.x, bt.z);
      const bSpan = this.barrierOffset * 2 + 1.6;
      const lp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 9.8, 1.1), pillarMat);
      lp.position.set(-bSpan / 2, 4.7, 0);
      lp.castShadow = true;
      bg.add(lp);
      const rp = lp.clone();
      rp.position.x = bSpan / 2;
      bg.add(rp);
      const btMat = new THREE.MeshStandardMaterial({
        map: createBannerTexture(...bridgeTitles[k]),
        roughness: 0.45,
        metalness: 0.2,
      });
      const bm = new THREE.Mesh(new THREE.BoxGeometry(bSpan + 1.2, 2.0, 1.1), [
        pillarMat, pillarMat, pillarMat, pillarMat, btMat, btMat,
      ]);
      bm.position.set(0, 8.8, 0);
      bm.castShadow = true;
      bg.add(bm);
      this.scene.add(bg);
    });

    // Save unused right ref silently
    void right;
  }

  dispose() {
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    this.rootScene.remove(this.scene);
  }

  setStartLights(redCount, isGreen = false) {
    this.startLightMeshes.forEach((mat, i) => {
      if (isGreen) {
        mat.color.setHex(0x10e86c);
        mat.emissive.setHex(0x10e86c);
        mat.emissiveIntensity = 2.6;
      } else if (i < redCount) {
        mat.color.setHex(0xff2211);
        mat.emissive.setHex(0xff2211);
        mat.emissiveIntensity = 2.8;
      } else {
        mat.color.setHex(0x2a1010);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    });
  }

  _nearestTrackInfo(x, z, stride = 2) {
    let bestD2 = Infinity;
    let bestI = 0;
    for (let i = 0; i < this.samples; i += stride) {
      const p = this.points[i];
      const dx = x - p.x;
      const dz = z - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestI = i;
      }
    }
    return { index: bestI, dist: Math.sqrt(bestD2), point: this.points[bestI] };
  }

  _buildTerrainAndWater() {
    const terrainTex = this.isDesert ? createDesertSandTextures() : createGrassTextures();
    const size = 1280;
    const segs = 128;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      const info = this._nearestTrackInfo(x, z, 2);
      const trackY = info.point.y;
      const d = info.dist;

      // Sculpted wind-blown Sahara sand dunes vs rolling alpine hills
      const hills = this.isDesert
        ? Math.sin(x * 0.016 + z * 0.008 + fbm2D(x * 0.005, z * 0.005, 3) * 4.2) * 11.5 +
          (fbm2D(x * 0.0032 + 6, z * 0.0032 + 11, 4) - 0.35) * 32 +
          Math.pow(smoothstep(340, 620, Math.hypot(x, z)), 1.45) * 58
        : (fbm2D(x * 0.0036 + 10, z * 0.0036 + 4, 4) - 0.35) * 34 +
          Math.pow(smoothstep(320, 620, Math.hypot(x, z)), 1.6) * 85;

      // Lake / desert oasis mud waterhole basin inside east-central infield
      const lakeDist = Math.hypot((x - 42) * 1.15, (z - 15) * 0.9);
      const lakeDip = (1 - smoothstep(45, 130, lakeDist)) * 10.5;

      // Smoothly flatten beneath the road and runoff so terrain never clips the track
      const roadBlend = smoothstep(this.barrierOffset + 2, this.barrierOffset + 38, d);
      const yBase = trackY - 0.32;
      const yNatural = hills - lakeDip;
      const yFinal = yBase * (1 - roadBlend) + Math.max(yNatural, -6) * roadBlend;

      pos.setY(i, d < this.barrierOffset + 3 ? trackY - 0.34 : yFinal);
    }

    geo.computeVertexNormals();
    const mat = this._applyProceduralSurfaceNoise(
      new THREE.MeshStandardMaterial({
        map: terrainTex.map,
        bumpMap: terrainTex.bumpMap,
        roughnessMap: terrainTex.roughnessMap || null,
        bumpScale: this.isDesert ? 0.38 : 0.25,
        roughness: this.isDesert ? 0.98 : 0.94,
        metalness: 0.0,
      }),
      this.isDesert ? 0.022 : 0.028,
      this.isDesert ? 0.22 : 0.18
    );
    const terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // Real-time Planar Mirror Lake / Desert Oasis waterhole reflector (only placed if clear of active circuit!)
    let minTrackToLake = Infinity;
    for (let i = 0; i < this.samples; i++) {
      const p = this.points[i];
      const ed = Math.hypot((p.x - 42) * 1.15, (p.z - 15) * 0.9);
      if (ed < minTrackToLake) minTrackToLake = ed;
    }
    const maxSafeR = minTrackToLake - this.barrierOffset - 22;
    const baseLakeR = this.isDesert ? 96 : 118;
    if (maxSafeR >= 36) {
      this.lakeReflector = createLakeReflector(Math.min(baseLakeR, maxSafeR), {
        textureWidth: 256,
        textureHeight: 256,
        color: this.isDesert ? 0x6b7c54 : 0xa2c6e6,
      });
      this.lakeReflector.position.set(42, -1.65, 15);
      this.waterMesh = this.lakeReflector;
      this.scene.add(this.lakeReflector);
    } else {
      this.lakeReflector = null;
      this.waterMesh = null;
    }
  }

  _buildDesertMesas() {
    // Stratified red-rock sandstone flat-topped mesas & buttes ringing the desert horizon
    const count = 26;
    const rand = mulberry32(99104);
    const mesaMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.96,
      metalness: 0.02,
      flatShading: false,
    });
    const cBase = new THREE.Color(0x9a5634);
    const cBand1 = new THREE.Color(0xc27748);
    const cBand2 = new THREE.Color(0x7a3e24);
    const cTop = new THREE.Color(0xb8764a);
    const tmp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.1;
      const dist = 540 + rand() * 190;
      const rBot = 105 + rand() * 90;
      const rTop = rBot * (0.42 + rand() * 0.25); // flat-topped mesa silhouette!
      const h = 68 + rand() * 95;

      const geo = new THREE.CylinderGeometry(rTop, rBot, h, 22, 8, false);
      const pos = geo.attributes.position;
      const cols = new Float32Array(pos.count * 3);
      for (let v = 0; v < pos.count; v++) {
        const vx = pos.getX(v);
        const vy = pos.getY(v);
        const vz = pos.getZ(v);
        const hNorm = clamp((vy + h * 0.5) / h, 0, 1);
        const warp = fbm2D(vx * 0.015 + i * 2.3, vz * 0.015 + i * 1.1, 3);
        const terrace = Math.sin(hNorm * Math.PI * 7.0) * 0.06;
        const radScale = 1 + (warp - 0.45) * 0.34 + terrace;
        pos.setXYZ(v, vx * radScale, vy + (warp - 0.5) * 8 * hNorm, vz * radScale);

        // Stratified horizontal desert sedimentary rock bands
        const strata = Math.sin(hNorm * 16.0 + warp * 2.2) * 0.5 + 0.5;
        tmp.copy(cBase).lerp(cBand1, strata).lerp(cBand2, smoothstep(0.6, 0.85, Math.sin(hNorm * 9.0) * 0.5 + 0.5) * 0.55);
        if (hNorm > 0.92) tmp.lerp(cTop, 0.7);
        cols[v * 3] = tmp.r;
        cols[v * 3 + 1] = tmp.g;
        cols[v * 3 + 2] = tmp.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mesaMat);
      mesh.position.set(Math.cos(a) * dist, h * 0.38 - 14, Math.sin(a) * dist);
      mesh.rotation.y = rand() * Math.PI;
      mesh.scale.set(1.3 + rand() * 0.8, 1, 0.8 + rand() * 0.5);
      this.scene.add(mesh);
    }
  }

  _applyFoliageSSS(mat, sssColorHex = 0xa8d968, power = 3.0, gain = 0.52) {
    // Lightweight single-pass subsurface scattering (backlit sun transmission lobe)
    const sssColor = new THREE.Color(sssColorHex);
    const shared = this.sssUniforms;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uSssSunDir = shared.uSssSunDir;
      shader.uniforms.uSssStrength = shared.uSssStrength;
      shader.uniforms.uSssColor = { value: sssColor };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSssWorldPos;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvSssWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nuniform vec3 uSssSunDir;\nuniform float uSssStrength;\nuniform vec3 uSssColor;\nvarying vec3 vSssWorldPos;'
        )
        .replace(
          '#include <dithering_fragment>',
          `vec3 sssView = normalize(cameraPosition - vSssWorldPos);
           float backLit = pow(clamp(dot(sssView, -normalize(uSssSunDir)), 0.0, 1.0), ${power.toFixed(1)});
           float wrap = 0.18 + 0.82 * backLit;
           gl_FragColor.rgb += diffuseColor.rgb * uSssColor * wrap * ${gain.toFixed(2)} * uSssStrength;
           #include <dithering_fragment>`
        );
    };
    mat.customProgramCacheKey = () => `foliage-sss-${sssColorHex}-${power}-${gain}`;
    return mat;
  }

  _buildDesertFlora() {
    // Authentic Sahara / Baja desert props: Oasis Date Palms, Saguaro Cacti, Red-Rock Boulders & Rally Flags
    const rand = mulberry32(55210);
    const groundYAt = (x, z, info) => {
      const hills =
        Math.sin(x * 0.016 + z * 0.008 + fbm2D(x * 0.005, z * 0.005, 3) * 4.2) * 11.5 +
        (fbm2D(x * 0.0032 + 6, z * 0.0032 + 11, 4) - 0.35) * 32 +
        Math.pow(smoothstep(340, 620, Math.hypot(x, z)), 1.45) * 58;
      const roadBlend = smoothstep(this.barrierOffset + 2, this.barrierOffset + 38, info.dist);
      return (info.point.y - 0.32) * (1 - roadBlend) + Math.max(hills, -1.5) * roadBlend;
    };

    // 1. Oasis Date Palms clustered around the east-central mud waterhole
    const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x7c5a3c, roughness: 0.96 });
    const palmLeafMat = this._applyFoliageSSS(
      new THREE.MeshStandardMaterial({ color: 0x4b6e37, roughness: 0.82, side: THREE.DoubleSide }),
      0xb8df62,
      2.6,
      0.58
    );
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2 + (rand() - 0.5) * 0.28;
      const rad = 52 + rand() * 34;
      const px = 42 + Math.cos(ang) * rad / 1.15;
      const pz = 15 + Math.sin(ang) * rad / 0.9;
      if (this._nearestTrackInfo(px, pz, 3).dist < this.barrierOffset + 18) continue;
      const h = 7.5 + rand() * 5.2;
      const lean = (rand() - 0.5) * 0.18;
      const pGroup = new THREE.Group();
      pGroup.position.set(px, -1.0, pz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.36, h, 7), palmTrunkMat);
      trunk.position.y = h * 0.5;
      trunk.rotation.z = lean;
      trunk.castShadow = true;
      pGroup.add(trunk);
      // Double-tiered arching oasis palm canopy (10 lush fronds!)
      for (let f = 0; f < 10; f++) {
        const upper = f >= 5;
        const fa = ((f % 5) / 5) * Math.PI * 2 + (upper ? 0.62 : 0) + rand() * 0.25;
        const frond = new THREE.Mesh(new THREE.ConeGeometry(1.05, upper ? 4.1 : 4.9, 5, 1, false), palmLeafMat);
        frond.position.set(-Math.sin(lean) * h * 0.5, h * (upper ? 0.99 : 0.93), 0);
        frond.rotation.set(upper ? 0.92 : 1.32, fa, 0);
        frond.scale.set(0.76, 1, 0.22);
        pGroup.add(frond);
      }
      this.scene.add(pGroup);
    }

    // 2. Instanced Saguaro Cacti scattered cleanly across desert dunes
    const cactusMat = this._applyFoliageSSS(
      new THREE.MeshStandardMaterial({ color: 0x4a6f42, roughness: 0.82, metalness: 0.0 }),
      0x9ad470,
      3.0,
      0.42
    );
    const cactusCount = 120;
    const cTrunkGeo = new THREE.CylinderGeometry(0.32, 0.38, 6.2, 8);
    const cArmGeo = new THREE.CylinderGeometry(0.22, 0.26, 2.4, 7);
    const trunks = new THREE.InstancedMesh(cTrunkGeo, cactusMat, cactusCount);
    const arms = new THREE.InstancedMesh(cArmGeo, cactusMat, cactusCount * 2);
    trunks.castShadow = true;
    const dummy = new THREE.Object3D();
    let placed = 0;
    let armIdx = 0;
    let attempts = 0;
    while (placed < cactusCount && attempts < 2400) {
      attempts++;
      const x = (rand() - 0.5) * 900;
      const z = (rand() - 0.5) * 900;
      if (Math.hypot((x - 42) * 1.15, (z - 15) * 0.9) < 98) continue;
      const info = this._nearestTrackInfo(x, z, 3);
      if (info.dist < this.barrierOffset + 18) continue;
      const y = groundYAt(x, z, info);
      if (y < -0.2) continue;

      const sc = 0.72 + rand() * 0.75;
      const yaw = rand() * Math.PI * 2;
      dummy.position.set(x, y + 2.9 * sc, z);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      trunks.setMatrixAt(placed, dummy.matrix);

      [-1, 1].forEach((side, si) => {
        const ax = x + Math.cos(yaw) * side * 0.78 * sc;
        const az = z - Math.sin(yaw) * side * 0.78 * sc;
        dummy.position.set(ax, y + (si === 0 ? 3.2 : 3.9) * sc, az);
        dummy.rotation.set(0, yaw, side * -0.18);
        dummy.scale.set(sc, sc * (0.8 + rand() * 0.35), sc);
        dummy.updateMatrix();
        arms.setMatrixAt(armIdx++, dummy.matrix);
      });
      placed++;
    }
    trunks.count = placed;
    arms.count = armIdx;
    trunks.instanceMatrix.needsUpdate = true;
    arms.instanceMatrix.needsUpdate = true;
    this.scene.add(trunks, arms);

    // 3. Weathered Red-Sandstone Desert Boulders
    const rockGeo = new THREE.DodecahedronGeometry(2.4, 1);
    const rPos = rockGeo.attributes.position;
    for (let i = 0; i < rPos.count; i++) {
      const f = 0.8 + fbm2D(rPos.getX(i) * 0.4 + 2, rPos.getZ(i) * 0.4 + 5, 2) * 0.5;
      rPos.setXYZ(i, rPos.getX(i) * f, rPos.getY(i) * f * 0.72, rPos.getZ(i) * f);
    }
    rockGeo.computeVertexNormals();
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xa4623c, roughness: 0.94, metalness: 0.02 });
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 160);
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    let rp = 0;
    attempts = 0;
    while (rp < 160 && attempts < 2200) {
      attempts++;
      const x = (rand() - 0.5) * 920;
      const z = (rand() - 0.5) * 920;
      if (Math.hypot((x - 42) * 1.15, (z - 15) * 0.9) < 88) continue;
      const info = this._nearestTrackInfo(x, z, 3);
      if (info.dist < this.barrierOffset + 14) continue;
      const y = groundYAt(x, z, info);
      if (y < -1.0) continue;
      const sc = 0.65 + rand() * 2.2;
      dummy.position.set(x, y + 0.45 * sc, z);
      dummy.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
      dummy.scale.set(sc * (0.9 + rand() * 0.5), sc * 0.75, sc * (0.9 + rand() * 0.5));
      dummy.updateMatrix();
      rocks.setMatrixAt(rp++, dummy.matrix);
    }
    rocks.count = rp;
    rocks.instanceMatrix.needsUpdate = true;
    this.scene.add(rocks);

    // 4. Dakar / Baja orange-white rally raid checkpoint pennants flanking sandy bends
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 });
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x7c2d12, emissiveIntensity: 0.2, roughness: 0.7, side: THREE.DoubleSide });
    for (let i = 0; i < this.samples; i += 10) {
      const p = this.points[i];
      const r = this.rights[i];
      [-1, 1].forEach((side) => {
        const fx = p.x + r.x * side * (this.barrierOffset + 1.8);
        const fz = p.z + r.z * side * (this.barrierOffset + 1.8);
        if (this._nearestTrackInfo(fx, fz, 3).dist < this.barrierOffset + 1.2) return;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 4.2, 6), poleMat);
        pole.position.set(fx, p.y + 2.0, fz);
        this.scene.add(pole);
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.8), flagMat);
        flag.position.set(fx + 0.48, p.y + 3.2, fz);
        this.scene.add(flag);
      });
    }
  }

  _buildMountains() {
    // Sculpted vertex-displaced alpine ridge ring (no sharp cartoon cone hats!)
    const count = 32;
    const rand = mulberry32(8831);
    const mtMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.02,
      flatShading: false,
    });
    const rockCol = new THREE.Color(0x46515d);
    const ridgeCol = new THREE.Color(0x5a6875);
    const snowCol = new THREE.Color(0xd2dce6);
    const tmpCol = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.07;
      const dist = 560 + rand() * 190;
      const r = 115 + rand() * 105;
      const h = 95 + rand() * 125;

      const geo = new THREE.ConeGeometry(r, h, 24, 8, false);
      const pos = geo.attributes.position;
      const colors = new Float32Array(pos.count * 3);
      for (let v = 0; v < pos.count; v++) {
        const vx = pos.getX(v);
        const vy = pos.getY(v);
        const vz = pos.getZ(v);
        const hNorm = clamp((vy + h * 0.5) / h, 0, 1);
        const n1 = fbm2D(vx * 0.015 + i * 3.1, vz * 0.015 + i * 1.7, 3);
        const n2 = fbm2D(vx * 0.04 + i, vz * 0.04, 2);
        const disp = (n1 - 0.45) * r * 0.48 * (1 - hNorm * 0.45) + (n2 - 0.5) * 14;
        const radScale = 1 + (n1 - 0.45) * 0.36;
        pos.setXYZ(v, vx * radScale, vy + disp * 0.32 - hNorm * h * 0.14, vz * radScale);

        const snowLine = smoothstep(0.56 + (n1 - 0.5) * 0.24, 0.80, hNorm);
        tmpCol.copy(rockCol).lerp(ridgeCol, clamp(hNorm * 1.1, 0, 1)).lerp(snowCol, snowLine * 0.78);
        colors[v * 3] = tmpCol.r;
        colors[v * 3 + 1] = tmpCol.g;
        colors[v * 3 + 2] = tmpCol.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();

      const mesh = new THREE.Mesh(geo, mtMat);
      mesh.position.set(Math.cos(a) * dist, h * 0.34 - 18, Math.sin(a) * dist);
      mesh.rotation.y = rand() * Math.PI;
      mesh.scale.set(1.25 + rand() * 0.65, 1, 0.85 + rand() * 0.45);
      this.scene.add(mesh);
    }
  }

  _buildGrandstandsAndPitWall() {
    const idx = this.startIndex;
    const p = this.points[idx];
    const tan = this.tangents[idx];
    const yaw = Math.atan2(tan.x, tan.z);

    const archTex = createArchConcreteTexture();
    const concreteMat = new THREE.MeshStandardMaterial({
      map: archTex,
      color: 0xd0d6de,
      roughness: 0.78,
      metalness: 0.08,
    });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x202630, roughness: 0.38, metalness: 0.78 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x16263d,
      roughness: 0.08,
      metalness: 0.62,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.4,
    });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.32, metalness: 0.34 });

    // Main Grandstand (left side facing start grid)
    const gs = new THREE.Group();
    gs.position.set(p.x, p.y, p.z);
    gs.rotation.y = yaw;
    this.scene.add(gs);

    const standX = -(this.barrierOffset + 12);
    const standLen = 115;

    // Tiered seating steps
    for (let tier = 0; tier < 6; tier++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1 + tier * 0.9, standLen), concreteMat);
      step.position.set(standX - tier * 2.1, (1.1 + tier * 0.9) * 0.5, 0);
      step.castShadow = true;
      step.receiveShadow = true;
      gs.add(step);
    }

    // Sloped cantilevered roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.75, standLen + 6), roofMat);
    roof.position.set(standX - 5.5, 13.8, 0);
    roof.rotation.z = 0.09;
    roof.castShadow = true;
    gs.add(roof);

    // Support columns
    for (let z = -standLen / 2 + 6; z <= standLen / 2 - 6; z += 18) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.65, 13.2, 0.65), darkSteel);
      col.position.set(standX - 11.8, 6.6, z);
      col.castShadow = true;
      gs.add(col);
    }

    // Natural muted spectators with varied heights/silhouettes along grandstand tiers
    const crowdGeo = new THREE.CylinderGeometry(0.19, 0.24, 0.82, 6);
    const crowdMat = new THREE.MeshStandardMaterial({ roughness: 0.92 });
    const rand = mulberry32(31415);
    const crowdPalette = [0x6b282b, 0x2d435f, 0x8b929d, 0x7b6a3b, 0x2b5548, 0x6f432c, 0x1e2530, 0x475569];
    const crowdCount = 480;
    const crowd = new THREE.InstancedMesh(crowdGeo, crowdMat, crowdCount);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < crowdCount; i++) {
      const tier = Math.floor(rand() * 6);
      const cz = (rand() - 0.5) * (standLen - 6);
      const sy = 0.85 + rand() * 0.32;
      dummy.position.set(standX - tier * 2.1 + (rand() - 0.5) * 0.7, 1.48 + tier * 0.9, cz);
      dummy.rotation.y = Math.PI / 2 + (rand() - 0.5) * 0.4;
      dummy.scale.set(0.9 + rand() * 0.2, sy, 0.9 + rand() * 0.2);
      dummy.updateMatrix();
      crowd.setMatrixAt(i, dummy.matrix);
      color.setHex(crowdPalette[Math.floor(rand() * crowdPalette.length)]);
      crowd.setColorAt(i, color);
    }
    crowd.instanceMatrix.needsUpdate = true;
    if (crowd.instanceColor) crowd.instanceColor.needsUpdate = true;
    gs.add(crowd);

    // Pit Lane Garage Complex (right side of main straight)
    const pitX = this.barrierOffset + 10.5;
    const pitBuilding = new THREE.Mesh(new THREE.BoxGeometry(11.5, 6.2, 92), concreteMat);
    pitBuilding.position.set(pitX, 3.1, -6);
    pitBuilding.castShadow = true;
    pitBuilding.receiveShadow = true;
    gs.add(pitBuilding);

    const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(11.8, 3.6, 86), glassMat);
    upperDeck.position.set(pitX, 8.0, -6);
    upperDeck.castShadow = true;
    gs.add(upperDeck);

    // Detailed recessed pit garage bays with interior strip lighting & tool cabinets!
    const bayTex = createGarageBayTexture();
    const bayMat = new THREE.MeshStandardMaterial({
      map: bayTex,
      emissiveMap: bayTex,
      emissive: 0xffd9a8,
      emissiveIntensity: 0.35,
      roughness: 0.65,
      metalness: 0.2,
    });
    this.garageBayMat = bayMat;
    for (let z = -44; z <= 32; z += 11) {
      const bay = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.4), bayMat);
      bay.rotation.y = -Math.PI / 2;
      bay.position.set(pitX - 5.8, 1.85, z);
      gs.add(bay);
    }
    // Race control tower
    const tower = new THREE.Mesh(new THREE.BoxGeometry(8.5, 16, 12), concreteMat);
    tower.position.set(pitX + 1.5, 8.0, 44);
    tower.castShadow = true;
    gs.add(tower);
    const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(9.0, 4.2, 12.6), glassMat);
    towerGlass.position.set(pitX + 1.5, 16.5, 44);
    gs.add(towerGlass);
  }

  _buildTreesAndScenery() {
    const rand = mulberry32(6021);
    const treeCount = 460;

    // Realistic Multi-Tier Alpine Pine Trees (furrowed bark trunks + drooping alpha-cutout needle boughs!)
    const bark = createBarkTextures();
    const pineTex = createPineFoliageTexture();

    const trunkGeo = new THREE.CylinderGeometry(0.14, 0.42, 13.5, 7);
    const trunkMat = new THREE.MeshStandardMaterial({
      map: bark.map,
      bumpMap: bark.bumpMap,
      bumpScale: 0.14,
      roughness: 0.96,
      metalness: 0.0,
    });

    // Lush drooping dish-cone geometry for overlapping conifer branch layers (alpha-cutout feathery needles!)
    const tierGeo = new THREE.ConeGeometry(4.45, 2.35, 12, 1, true);
    const tierMat = this._applyFoliageSSS(
      new THREE.MeshStandardMaterial({
        map: pineTex,
        alphaTest: 0.24,
        side: THREE.DoubleSide,
        roughness: 0.86,
        metalness: 0.0,
      }),
      0xa2d464,
      2.8,
      0.56
    );

    const tiers = 9;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const boughInst = new THREE.InstancedMesh(tierGeo, tierMat, treeCount * tiers);
    trunks.castShadow = true;
    boughInst.castShadow = true;
    boughInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const tints = [0x4c6e46, 0x5c7f4e, 0x3f613f, 0x678854, 0x38573b];

    let placed = 0;
    let bIdx = 0;
    let attempts = 0;
    while (placed < treeCount && attempts < 3800) {
      attempts++;
      const x = (rand() - 0.5) * 960;
      const z = (rand() - 0.5) * 960;

      // Keep clear of lake
      if (Math.hypot((x - 42) * 1.15, (z - 15) * 0.9) < 118) continue;

      const info = this._nearestTrackInfo(x, z, 3);
      if (info.dist < this.barrierOffset + 18) continue;

      // Keep clear of grandstand, pit area & downtown city avenue grid
      if (x < -110 && x > -235 && Math.abs(z) < 88) continue;
      if (x > -308 && x < -202 && z > -190 && z < 212) continue;

      // Ground height estimate matching terrain function
      const hills =
        (fbm2D(x * 0.0036 + 10, z * 0.0036 + 4, 4) - 0.35) * 34 +
        Math.pow(smoothstep(320, 620, Math.hypot(x, z)), 1.6) * 85;
      const roadBlend = smoothstep(this.barrierOffset + 2, this.barrierOffset + 38, info.dist);
      const y = (info.point.y - 0.32) * (1 - roadBlend) + Math.max(hills, -1.2) * roadBlend;
      if (y < -0.5) continue;

      const sc = 0.78 + rand() * 0.88;
      const yaw = rand() * Math.PI * 2;
      const leanX = (rand() - 0.5) * 0.05;
      const leanZ = (rand() - 0.5) * 0.05;

      dummy.position.set(x, y + 6.4 * sc, z);
      dummy.rotation.set(leanX, yaw, leanZ);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      trunks.setMatrixAt(placed, dummy.matrix);

      const baseTint = tints[Math.floor(rand() * tints.length)];
      for (let t = 0; t < tiers; t++) {
        const frac = t / (tiers - 1);
        // Natural lush bell-tapered conifer profile narrowing to a sharp organic crown tip
        const radiusScale = Math.max(0.24, (1.18 - Math.pow(frac, 0.92) * 0.94)) * (0.94 + rand() * 0.14) * sc;
        const heightY = y + (2.8 + frac * 10.2) * sc;
        dummy.position.set(
          x + leanZ * (heightY - y) * 0.5,
          heightY,
          z - leanX * (heightY - y) * 0.5
        );
        dummy.rotation.set(leanX + (rand() - 0.5) * 0.09, yaw + t * 1.17 + rand() * 0.42, leanZ + (rand() - 0.5) * 0.09);
        dummy.scale.set(radiusScale, (1.28 - frac * 0.22) * sc, radiusScale);
        dummy.updateMatrix();
        boughInst.setMatrixAt(bIdx, dummy.matrix);

        // Deep shaded forest-green base rising to bright sunlit olive-emerald crown
        color.setHex(baseTint).multiplyScalar(0.68 + frac * 0.56);
        boughInst.setColorAt(bIdx, color);
        bIdx++;
      }

      placed++;
    }

    trunks.count = placed;
    boughInst.count = bIdx;
    trunks.instanceMatrix.needsUpdate = true;
    boughInst.instanceMatrix.needsUpdate = true;
    if (boughInst.instanceColor) boughInst.instanceColor.needsUpdate = true;

    this.scene.add(trunks, boughInst);
  }

  _buildFloodlightsAndBoards() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x374151, metalness: 0.72, roughness: 0.4 });
    const glowTex = createGlowTexture();
    const lightStep = 28;
    const poleGeo = new THREE.CylinderGeometry(0.18, 0.34, 15.5, 8);
    const headGeo = new THREE.BoxGeometry(2.6, 0.85, 0.5);

    this.lightSprites = [];

    for (let i = 0; i < this.samples; i += lightStep) {
      const p = this.points[i];
      const r = this.rights[i];
      const side = (i / lightStep) % 2 === 0 ? 1 : -1;
      const gx = p.x + r.x * side * (this.barrierOffset + 1.8);
      const gz = p.z + r.z * side * (this.barrierOffset + 1.8);
      if (this._nearestTrackInfo(gx, gz, 3).dist < this.barrierOffset + 1.2) continue;

      const group = new THREE.Group();
      group.position.set(gx, p.y, gz);
      group.lookAt(p.x, p.y, p.z);

      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 7.75;
      group.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 2.8), poleMat);
      arm.position.set(0, 15.3, 1.3);
      group.add(arm);

      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        emissive: 0xfff3d4,
        emissiveIntensity: 0.15,
        roughness: 0.2,
      });
      this.floodlightMats.push(bulbMat);

      const head = new THREE.Mesh(headGeo, bulbMat);
      head.position.set(0, 15.1, 2.5);
      head.rotation.x = 0.55;
      group.add(head);

      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xfff0cc,
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sprite.position.set(0, 14.9, 2.6);
      sprite.scale.set(16, 16, 1);
      group.add(sprite);
      this.lightSprites.push(sprite);

      this.scene.add(group);
    }

    // Add 150 / 100 / 50 braking boards before sharp corners
    const b150 = createBrakeBoardTexture('150');
    const b100 = createBrakeBoardTexture('100');
    const b50 = createBrakeBoardTexture('50');
    const boardGeo = new THREE.PlaneGeometry(2.1, 2.1);

    for (let i = 0; i < this.samples; i++) {
      const c = this.curvatures[i];
      const prevC = this.curvatures[wrapIndex(i - 4, this.samples)];
      if (Math.abs(c) > 0.0085 && Math.abs(prevC) < 0.0055) {
        const outside = c > 0 ? -1 : 1;
        [
          { back: 12, tex: b150 },
          { back: 8, tex: b100 },
          { back: 4, tex: b50 },
        ].forEach(({ back, tex }) => {
          const bi = wrapIndex(i - back, this.samples);
          const bp = this.points[bi];
          const br = this.rights[bi];
          const bt = this.tangents[bi];
          const mesh = new THREE.Mesh(
            boardGeo,
            new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, side: THREE.DoubleSide })
          );
          mesh.position.set(
            bp.x + br.x * outside * (this.barrierOffset - 0.5),
            bp.y + 1.85,
            bp.z + br.z * outside * (this.barrierOffset - 0.5)
          );
          mesh.rotation.y = Math.atan2(bt.x, bt.z) + Math.PI;
          this.scene.add(mesh);
        });
      }
    }
  }

  _buildNeonArchitecture() {
    // Sleek neon cyan & crimson LED ribbon bands on gantry, pit wall & corner apexes
    const cyanNeon = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.6,
      roughness: 0.15,
    });
    const redNeon = new THREE.MeshStandardMaterial({
      color: 0xff8a7a,
      emissive: 0xff2e1f,
      emissiveIntensity: 1.7,
      roughness: 0.15,
    });
    this.neonStripMats.push(cyanNeon, redNeon);

    // Start/finish gantry inner LED strips + glowing arch framing
    const sIdx = this.startIndex;
    const sp = this.points[sIdx];
    const st = this.tangents[sIdx];
    const syaw = Math.atan2(st.x, st.z);
    const gGroup = new THREE.Group();
    gGroup.position.set(sp.x, sp.y, sp.z);
    gGroup.rotation.y = syaw;
    const span = this.barrierOffset * 2 + 1.8;

    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(span, 0.22, 0.22), cyanNeon);
    topStrip.position.set(0, 8.38, -0.78);
    gGroup.add(topStrip);
    const topStripBack = topStrip.clone();
    topStripBack.position.z = 0.78;
    gGroup.add(topStripBack);

    [-span / 2 + 0.56, span / 2 - 0.56].forEach((px) => {
      const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 8.2, 0.18), redNeon);
      sideBar.position.set(px, 4.3, -0.72);
      gGroup.add(sideBar);
    });

    // Continuous glowing LED ribbon running along pit building fascia
    const pitRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 88), cyanNeon);
    pitRibbon.position.set(this.barrierOffset + 4.5, 6.25, -6);
    gGroup.add(pitRibbon);

    // Continuous subtle LED light bar along grandstand canopy lip
    const gsRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 118), redNeon);
    gsRibbon.position.set(-(this.barrierOffset + 2.4), 13.0, 0);
    gGroup.add(gsRibbon);

    this.scene.add(gGroup);

    // Corner apex neon light guide chevrons flanking fast braking bends
    const chevronGeo = new THREE.BoxGeometry(0.14, 0.72, 1.15);
    for (let i = 0; i < this.samples; i += 6) {
      const c = this.curvatures[i];
      if (Math.abs(c) > 0.0068) {
        const outside = c > 0 ? -1 : 1;
        const p = this.points[i];
        const r = this.rights[i];
        const t = this.tangents[i];
        const bar = new THREE.Mesh(chevronGeo, Math.abs(c) > 0.01 ? redNeon : cyanNeon);
        bar.position.set(
          p.x + r.x * outside * (this.barrierOffset - 0.18),
          p.y + 0.85,
          p.z + r.z * outside * (this.barrierOffset - 0.18)
        );
        bar.rotation.y = Math.atan2(t.x, t.z);
        this.scene.add(bar);
      }
    }
  }

  _buildPlanarReflections() {
    // High-resolution real-time planar damp/wet asphalt reflector along the entire flat Pit Straight!
    // Coplanar with y = 0.088 so cars, taillights, neon gantry & sky mirror with millimeter alignment.
    const sp = this.points[this.startIndex];
    const st = this.tangents[this.startIndex];
    const yaw = Math.atan2(st.x, st.z);

    this.roadReflector = createWetAsphaltReflector(this.roadHalfWidth * 1.92, 260, {
      textureWidth: 256,
      textureHeight: 256,
      strength: 0.16,
      color: 0xc2d4e8,
    });
    this.roadReflector.position.set(sp.x, sp.y + 0.09, sp.z - 22);
    this.roadReflector.rotation.z = -yaw;
    // Wait: PlaneGeometry is rotated -PI/2 around X, so rotate around world Y cleanly by wrapping in a group!
    this.roadReflector.rotation.set(-Math.PI / 2, 0, 0);
    this.roadReflector.position.set(0, 0, 0);
    const reflGroup = new THREE.Group();
    reflGroup.position.set(sp.x, sp.y + 0.092, sp.z);
    reflGroup.rotation.y = yaw;
    this.roadReflector.position.set(0, 0, -18);
    reflGroup.add(this.roadReflector);
    this.scene.add(reflGroup);
  }

  setReflectionsEnabled(enabled) {
    this.reflectionsEnabled = !!enabled;
    if (this.roadReflector) this.roadReflector.visible = this.reflectionsEnabled;
    if (this.lakeReflector) this.lakeReflector.visible = this.reflectionsEnabled;
  }

  update(dt, sunDir = null, focusPos = null) {
    if (sunDir && this.sssUniforms) {
      this.sssUniforms.uSssSunDir.value.copy(sunDir);
      this.sssUniforms.uSssStrength.value = this.isNightMode ? 0.08 : 0.65;
    }
    // Distance-cull expensive planar lake reflector pass when far away!
    if (focusPos && this.lakeReflector && this.reflectionsEnabled !== false) {
      const distLake = Math.hypot(focusPos.x - 42, focusPos.z - 15);
      this.lakeReflector.visible = distLake < 260;
    }
    if (this.roadReflector && this.roadReflector.material?.uniforms?.uTime) {
      this.roadReflector.material.uniforms.uTime.value += dt;
    }
    if (this.lakeReflector && this.lakeReflector.material?.uniforms?.uTime) {
      this.lakeReflector.material.uniforms.uTime.value += dt;
    }
  }

  _buildRacingLine() {
    // Dynamic color-coded ideal racing line (green flat-out -> amber lift -> red heavy brake)
    const n = this.samples;
    const positions = new Float32Array((n + 1) * 2 * 3);
    const colors = new Float32Array((n + 1) * 2 * 3);
    const indices = [];
    const half = 0.62;
    const col = new THREE.Color();

    for (let i = 0; i <= n; i++) {
      const idx = i % n;
      const p = this.points[idx];
      const r = this.rights[idx];

      // Look ahead curvature to color braking zones
      let maxAhead = 0;
      for (let k = 0; k < 14; k++) {
        maxAhead = Math.max(maxAhead, Math.abs(this.curvatures[wrapIndex(idx + k, n)]));
      }
      if (maxAhead > 0.0085) col.setHex(0xef4444);
      else if (maxAhead > 0.005) col.setHex(0xf59e0b);
      else col.setHex(0x22c55e);

      const vi = i * 2;
      positions[vi * 3] = p.x - r.x * half;
      positions[vi * 3 + 1] = p.y + 0.14;
      positions[vi * 3 + 2] = p.z - r.z * half;
      positions[(vi + 1) * 3] = p.x + r.x * half;
      positions[(vi + 1) * 3 + 1] = p.y + 0.14;
      positions[(vi + 1) * 3 + 2] = p.z + r.z * half;

      colors[vi * 3] = col.r; colors[vi * 3 + 1] = col.g; colors[vi * 3 + 2] = col.b;
      colors[(vi + 1) * 3] = col.r; colors[(vi + 1) * 3 + 1] = col.g; colors[(vi + 1) * 3 + 2] = col.b;

      if (i < n) {
        const a = vi;
        const b = vi + 1;
        const c = vi + 2;
        const d = vi + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);

    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
    });
    this.racingLineMesh = new THREE.Mesh(geo, mat);
    this.racingLineMesh.visible = false;
    this.scene.add(this.racingLineMesh);
  }

  setRacingLineVisible(visible) {
    if (this.racingLineMesh) this.racingLineMesh.visible = visible;
  }

  setWetness(wetness) {
    if (this.roadReflector && this.roadReflector.material?.uniforms?.uStrength) {
      const base = this.isNightMode ? 0.38 : 0.16;
      this.roadReflector.material.uniforms.uStrength.value = Math.min(0.84, base + wetness * 0.52);
    }
  }

  setNightMode(isNight) {
    this.isNightMode = isNight;
    if (this.garageBayMat) {
      this.garageBayMat.emissiveIntensity = isNight ? 0.95 : 0.32;
    }
    this.floodlightMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 3.8 : 0.2;
    });
    this.neonStripMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 3.6 : 1.05;
    });
    if (this.lightSprites) {
      this.lightSprites.forEach((s) => {
        s.material.opacity = isNight ? 0.68 : 0.0;
      });
    }
    if (this.roadReflector && this.roadReflector.material?.uniforms?.uStrength) {
      this.roadReflector.material.uniforms.uStrength.value = isNight ? 0.42 : 0.16;
    }
    if (this.lakeReflector && this.lakeReflector.material?.uniforms?.color) {
      this.lakeReflector.material.uniforms.color.value.setHex(isNight ? 0x6c8cb0 : 0xa6c9e8);
    }
  }

  /**
   * Returns exact track reference data for any world position (with optional hint index for O(1) speed).
   */
  sampleAtPosition(x, z, hintIndex = -1) {
    const n = this.samples;
    let bestI = 0;
    let bestD2 = Infinity;

    if (hintIndex >= 0) {
      for (let k = -24; k <= 24; k++) {
        const i = wrapIndex(hintIndex + k, n);
        const p = this.points[i];
        const dx = x - p.x;
        const dz = z - p.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestI = i;
        }
      }
    }

    if (bestD2 > 1400 || hintIndex < 0) {
      for (let i = 0; i < n; i++) {
        const p = this.points[i];
        const dx = x - p.x;
        const dz = z - p.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestI = i;
        }
      }
    }

    const p = this.points[bestI];
    const r = this.rights[bestI];
    const t = this.tangents[bestI];
    const lateral = (x - p.x) * r.x + (z - p.z) * r.z;
    const forwardOff = (x - p.x) * t.x + (z - p.z) * t.z;

    const absLat = Math.abs(lateral);
    let surface = this.isMud ? 'mud' : 'asphalt';
    if (absLat > this.roadHalfWidth + this.curbWidth + 0.35) {
      surface = absLat > this.roadHalfWidth + 4.8 ? 'grass' : (this.isMud ? 'mud' : 'gravel');
    } else if (absLat > this.roadHalfWidth - 0.15) {
      const c = this.curvatures[bestI];
      const inside = (c > 0 && lateral > 0) || (c < 0 && lateral < 0);
      if ((inside && Math.abs(c) > 0.0042) || (!inside && Math.abs(c) > 0.0075)) {
        surface = this.isMud ? 'mud' : 'curb';
      }
    }

    const progressArc = this.arcLengths[bestI] + forwardOff;
    const relArc = ((progressArc - this.arcLengths[this.startIndex]) % this.totalLength + this.totalLength) % this.totalLength;

    return {
      index: bestI,
      point: p,
      tangent: t,
      right: r,
      lateral,
      surface,
      groundY: p.y + (surface === 'curb' ? 0.08 : 0.08),
      curvature: this.curvatures[bestI],
      relArc,
      progressNorm: relArc / this.totalLength,
    };
  }

  getGridSlotPose(slotIndex) {
    // 0 = P1 pole, 5 = P6 (player starts P6 or P4 for exciting overtakes — let's start player P4!)
    const row = Math.floor(slotIndex / 2);
    const col = slotIndex % 2 === 0 ? -1 : 1;
    const distBack = 10 + row * 11 + (col > 0 ? 2.1 : 0);
    const stepBack = Math.round((distBack / this.totalLength) * this.samples);
    const idx = wrapIndex(this.startIndex - stepBack, this.samples);
    const p = this.points[idx];
    const r = this.rights[idx];
    const t = this.tangents[idx];
    const lateral = col * 3.1;
    return {
      x: p.x + r.x * lateral,
      y: p.y + 0.08,
      z: p.z + r.z * lateral,
      yaw: Math.atan2(t.x, t.z),
      index: idx,
    };
  }

  getMinimapPoints(step = 3) {
    const out = [];
    for (let i = 0; i < this.samples; i += step) {
      out.push({ x: this.points[i].x, z: this.points[i].z });
    }
    return out;
  }

  worldToTrackCoord(x, z) {
    return { x, z };
  }

  isClampSafe(v) {
    return clamp(v, -this.barrierOffset + 1.4, this.barrierOffset - 1.4);
  }
}
