import * as THREE from 'three';
import { createGlowTexture, createScorchCrackTexture, createSmokeTexture, createSmokeTextureVariant } from '../world/textures.js';
import { clamp, damp, lerp, wrapIndex } from '../utils/math.js';

/**
 * Premium Cinematic Fictional Environmental Effects System:
 * - Volumetric multi-billboard billowing smoke plumes & atmospheric dust clouds
 * - Dynamic glowing ember spark bursts & drifting falling dust flecks
 * - Dual-harmonic fictional energy shockwave rings & dome pulses
 * - Procedural visual damage on fictional Energy Relay Pylons along track edges:
 *   smooth intact -> heated ember crack -> charred matte -> auto-repair material transitions
 * - Tumbling decorative debris shards under gravity with ground bounce
 * - Dynamic lighting pulses (flash + flickering damage glow light + subtle sun dip)
 * - Fully pooled, zero-allocation runtime updates, and cleanly toggleable on/off
 */
export class EnergyFXSystem {
  constructor(scene, track = null) {
    this.scene = scene;
    this.track = track;
    this.enabled = true;
    this.smokeTex = createSmokeTexture();
    this.glowTex = createGlowTexture();
    this.crackTex = createScorchCrackTexture();
    this.time = 0;

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.dummy = new THREE.Object3D();
    this._colA = new THREE.Color();
    this._colIntact = new THREE.Color(0x94a3b8);
    this._colScorched = new THREE.Color(0x1f2228);
    this._colEmber = new THREE.Color(0xff6b2b);
    this._colCyan = new THREE.Color(0x38bdf8);

    this._buildShockwaves();
    this._buildScorchRing();
    this._buildDynamicLights();
    this._buildVolumetricSmoke();
    this._buildDynamicEmbers();
    this._buildFallingDust();
    this._buildDecorativeDebris();
    this._buildFictionalRelayPylons();
  }

  rebuildForTrack(track) {
    this.track = track;
    if (this.pylons) {
      this.pylons.forEach((p) => {
        this.group.remove(p.root);
        p.root.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
            else o.material.dispose();
          }
        });
      });
    }
    this._buildFictionalRelayPylons();
  }

  _buildShockwaves() {
    this.shockwaves = [];
    this.maxWaves = 6;
    for (let i = 0; i < this.maxWaves; i++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.085, 10, 48), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.visible = false;

      // Secondary trailing harmonic counter-ring
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.04, 8, 48), ring2Mat);
      ring2.rotation.x = Math.PI / 2;
      ring2.visible = false;

      const domeMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
      dome.visible = false;

      this.group.add(ring, ring2, dome);
      this.shockwaves.push({ ring, ring2, dome, age: 0, life: 1, maxRadius: 24, active: false });
    }
    this.waveCursor = 0;
  }

  _buildScorchRing() {
    this.scorchMat = new THREE.MeshStandardMaterial({
      map: this.smokeTex,
      emissiveMap: this.crackTex,
      emissive: 0xff6b2b,
      emissiveIntensity: 0,
      color: 0x161920,
      roughness: 0.92,
      metalness: 0.08,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
    });
    this.scorchMesh = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), this.scorchMat);
    this.scorchMesh.rotation.x = -Math.PI / 2;
    this.scorchMesh.visible = false;
    this.group.add(this.scorchMesh);
    this.scorchLife = 0;
    this.scorchMaxLife = 4.2;
  }

  _buildDynamicLights() {
    this.flashLight = new THREE.PointLight(0x38bdf8, 0, 56, 1.4);
    this.damageLight = new THREE.PointLight(0xff7722, 0, 26, 1.8);
    this.group.add(this.flashLight, this.damageLight);
    this.lightDip = 0; // brief contrast dip during shockwave peak
  }

  _buildVolumetricSmoke() {
    // Pooled soft multi-variant fBm billowing smoke & dust sprites
    this.smokeVariants = [
      createSmokeTextureVariant(131),
      createSmokeTextureVariant(373),
      createSmokeTextureVariant(617),
    ];
    this.maxSmoke = 96;
    this.smokePool = [];
    for (let i = 0; i < this.maxSmoke; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.smokeVariants[i % this.smokeVariants.length],
        color: 0x9aa4b2,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.visible = false;
      this.group.add(sp);
      this.smokePool.push({
        sp,
        vel: new THREE.Vector3(),
        age: 1,
        life: 1,
        grow: 3.0,
        baseOpacity: 0.36,
        rotSpeed: 0,
        active: false,
      });
    }
    this.smokeCursor = 0;
  }

  _buildDynamicEmbers() {
    // High-velocity glowing spark/ember particles
    this.maxEmbers = 90;
    this.emberPositions = new Float32Array(this.maxEmbers * 3);
    this.emberData = [];
    for (let i = 0; i < this.maxEmbers; i++) {
      this.emberPositions[i * 3 + 1] = -999;
      this.emberData.push({ vel: new THREE.Vector3(), age: 1, life: 1, active: false });
    }
    this.emberGeo = new THREE.BufferGeometry();
    this.emberGeo.setAttribute('position', new THREE.BufferAttribute(this.emberPositions, 3));
    this.emberMat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xffb74d,
      size: 0.62,
      transparent: true,
      opacity: 0.92,
      alphaTest: 0.01,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberPoints = new THREE.Points(this.emberGeo, this.emberMat);
    this.emberPoints.frustumCulled = false;
    this.group.add(this.emberPoints);
    this.emberCursor = 0;
  }

  _buildFallingDust() {
    // Drifting ambient falling dust / ash flecks following player after impacts
    this.fallingCount = 120;
    this.fallingPos = new Float32Array(this.fallingCount * 3);
    this.fallingVel = new Float32Array(this.fallingCount * 3);
    for (let i = 0; i < this.fallingCount; i++) {
      this.fallingPos[i * 3] = (Math.random() - 0.5) * 44;
      this.fallingPos[i * 3 + 1] = -999;
      this.fallingPos[i * 3 + 2] = (Math.random() - 0.5) * 44;
      this.fallingVel[i * 3] = (Math.random() - 0.5) * 1.4;
      this.fallingVel[i * 3 + 1] = -(1.2 + Math.random() * 2.2);
      this.fallingVel[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    this.fallingGeo = new THREE.BufferGeometry();
    this.fallingGeo.setAttribute('position', new THREE.BufferAttribute(this.fallingPos, 3));
    this.fallingMat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xd6cfc2,
      size: 0.28,
      transparent: true,
      opacity: 0.0,
      alphaTest: 0.01,
      depthWrite: false,
    });
    this.fallingPoints = new THREE.Points(this.fallingGeo, this.fallingMat);
    this.fallingPoints.frustumCulled = false;
    this.group.add(this.fallingPoints);
    this.fallingDustTimer = 0;
    this.fallingOrigin = new THREE.Vector3();
  }

  _buildDecorativeDebris() {
    this.debrisCount = 60;
    this.debrisData = [];
    const shardGeo = new THREE.OctahedronGeometry(0.2, 0);
    const shardMat = new THREE.MeshStandardMaterial({ color: 0x6b7280, metalness: 0.68, roughness: 0.48 });
    this.debrisMesh = new THREE.InstancedMesh(shardGeo, shardMat, this.debrisCount);
    this.debrisMesh.frustumCulled = false;
    for (let i = 0; i < this.debrisCount; i++) {
      this.debrisData.push({
        pos: new THREE.Vector3(0, -999, 0),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        rotVel: new THREE.Vector3(),
        age: 1,
        life: 1,
        groundY: 0,
        active: false,
      });
      this.dummy.position.set(0, -999, 0);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.debrisMesh.instanceMatrix.needsUpdate = true;
    this.group.add(this.debrisMesh);
    this.dCursor = 0;
  }

  _buildFictionalRelayPylons() {
    // 8 Sleek Fictional Energy Relay Pylons placed safely behind the track edge
    // Demonstrates procedural visual damage & smooth material transitions!
    this.pylons = [];
    if (!this.track) return;

    const offsets = [4, 16, 28, 42, 62, 120, 195, 310];
    offsets.forEach((off, i) => {
      const idx = wrapIndex(this.track.startIndex + off, this.track.samples);
      const p = this.track.points[idx];
      const r = this.track.rights[idx];
      const side = i % 2 === 0 ? 1 : -1;
      const dist = this.track.barrierOffset + 1.45;
      const px = p.x + r.x * side * dist;
      const pz = p.z + r.z * side * dist;
      if (this.track._nearestTrackInfo(px, pz, 3).dist < this.track.barrierOffset + 0.9) return;

      const root = new THREE.Group();
      root.position.set(px, p.y + 0.05, pz);
      root.rotation.y = Math.atan2(this.track.tangents[idx].x, this.track.tangents[idx].z);

      // Unique material per pylon so procedural scorch/crack damage transitions smoothly independently!
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        emissiveMap: this.crackTex,
        emissive: 0xff6b2b,
        emissiveIntensity: 0.0,
        metalness: 0.82,
        roughness: 0.28,
      });
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.5,
        roughness: 0.15,
      });

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.82, 0.65, 8), bodyMat);
      base.position.y = 0.32;
      base.castShadow = true;
      root.add(base);

      const tiltGroup = new THREE.Group();
      tiltGroup.position.y = 0.55;
      root.add(tiltGroup);

      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.6, 0.55), bodyMat);
      shaft.position.y = 1.8;
      shaft.castShadow = true;
      tiltGroup.add(shaft);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), coreMat);
      core.position.y = 4.15;
      tiltGroup.add(core);

      this.group.add(root);
      this.pylons.push({
        root,
        tiltGroup,
        core,
        bodyMat,
        coreMat,
        damage: 0, // 0 = pristine, 1 = heavily scorched & cracked
        heat: 0,   // glowing molten ember peak
        smokeTimer: 0,
        sparkTimer: 0,
        baseX: root.position.x,
        baseY: root.position.y,
        baseZ: root.position.z,
        side,
      });
    });
  }

  emitSmoke(x, y, z, colorHex = 0x7b8594, size = 1.6, opacity = 0.36, life = 2.2) {
    if (!this.enabled) return;
    const p = this.smokePool[this.smokeCursor];
    this.smokeCursor = (this.smokeCursor + 1) % this.maxSmoke;
    p.active = true;
    p.age = 0;
    p.life = life;
    p.grow = size * 1.45;
    p.baseOpacity = opacity;
    p.rotSpeed = (Math.random() - 0.5) * 0.8;
    p.sp.visible = true;
    p.sp.position.set(x, y, z);
    p.sp.scale.set(size, size, 1);
    p.sp.material.color.setHex(colorHex);
    p.sp.material.opacity = opacity;
    p.sp.material.rotation = Math.random() * Math.PI * 2;
    p.vel.set((Math.random() - 0.5) * 2.4, 2.2 + Math.random() * 2.8, (Math.random() - 0.5) * 2.4);
  }

  emitEmbers(x, y, z, count = 20, colorHex = 0xffb74d) {
    if (!this.enabled) return;
    this.emberMat.color.setHex(colorHex);
    for (let i = 0; i < count; i++) {
      const idx = this.emberCursor;
      this.emberCursor = (this.emberCursor + 1) % this.maxEmbers;
      const e = this.emberData[idx];
      e.active = true;
      e.age = 0;
      e.life = 0.55 + Math.random() * 0.85;
      const a = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 14;
      e.vel.set(Math.cos(a) * spd, 3.5 + Math.random() * 11, Math.sin(a) * spd);
      this.emberPositions[idx * 3] = x + (Math.random() - 0.5) * 1.2;
      this.emberPositions[idx * 3 + 1] = y + 0.5 + Math.random() * 0.9;
      this.emberPositions[idx * 3 + 2] = z + (Math.random() - 0.5) * 1.2;
    }
    this.emberGeo.attributes.position.needsUpdate = true;
  }

  setEnabled(on) {
    this.enabled = on;
    this.group.visible = on;
    if (!on) {
      this.flashLight.intensity = 0;
      this.damageLight.intensity = 0;
      this.fallingPoints.visible = false;
    }
  }

  resetAssets() {
    this.pylons.forEach((py) => {
      py.damage = 0;
      py.heat = 0;
      py.tiltGroup.rotation.set(0, 0, 0);
      py.bodyMat.color.copy(this._colIntact);
      py.bodyMat.roughness = 0.28;
      py.bodyMat.emissiveIntensity = 0;
      py.coreMat.color.copy(this._colCyan);
      py.coreMat.emissive.copy(this._colCyan);
      py.coreMat.emissiveIntensity = 1.5;
    });
    this.scorchLife = 0;
    this.scorchMesh.visible = false;
  }

  triggerPulse(x, y, z, colorHex = 0x38bdf8, maxRadius = 26, withDebris = true) {
    if (!this.enabled) return;

    const sw = this.shockwaves[this.waveCursor];
    this.waveCursor = (this.waveCursor + 1) % this.maxWaves;
    sw.active = true;
    sw.age = 0;
    sw.life = 0.95;
    sw.maxRadius = maxRadius;

    sw.ring.visible = true;
    sw.ring.position.set(x, y + 0.38, z);
    sw.ring.scale.set(0.8, 0.8, 0.8);
    sw.ring.material.color.setHex(colorHex);
    sw.ring.material.opacity = 0.92;

    sw.ring2.visible = true;
    sw.ring2.position.set(x, y + 0.62, z);
    sw.ring2.scale.set(0.5, 0.5, 0.5);
    sw.ring2.material.opacity = 0.72;

    sw.dome.visible = true;
    sw.dome.position.set(x, y + 0.08, z);
    sw.dome.scale.set(0.8, 0.55, 0.8);
    sw.dome.material.color.setHex(colorHex);
    sw.dome.material.opacity = 0.3;

    // Ground procedural scorch-crack & material transition fade
    this.scorchMesh.visible = true;
    this.scorchMesh.position.set(x, y + 0.095, z);
    this.scorchMat.emissive.setHex(colorHex);
    this.scorchMat.emissiveIntensity = 2.2;
    this.scorchMat.opacity = 0.68;
    this.scorchLife = this.scorchMaxLife;

    // Dynamic lighting flash + brief contrast dip
    this.flashLight.color.setHex(colorHex);
    this.flashLight.position.set(x, y + 2.8, z);
    this.flashLight.intensity = 48;
    this.lightDip = 0.22;

    // Billowing volumetric smoke ring + glowing embers
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      this.emitSmoke(
        x + Math.cos(a) * 2.2,
        y + 0.65,
        z + Math.sin(a) * 2.2,
        withDebris ? 0x625d56 : 0x7a8ca0,
        1.9 + Math.random() * 1.1,
        0.38,
        1.8 + Math.random() * 1.0
      );
    }
    this.emitEmbers(x, y, z, withDebris ? 32 : 18, colorHex);

    // Activate gently falling atmospheric dust fallout
    this.fallingDustTimer = 5.5;
    this.fallingOrigin.set(x, y + 10, z);
    this.fallingPoints.visible = true;
    for (let i = 0; i < this.fallingCount; i++) {
      this.fallingPos[i * 3] = x + (Math.random() - 0.5) * 34;
      this.fallingPos[i * 3 + 1] = y + 2 + Math.random() * 16;
      this.fallingPos[i * 3 + 2] = z + (Math.random() - 0.5) * 34;
    }
    this.fallingGeo.attributes.position.needsUpdate = true;

    // Procedurally damage nearby fictional Energy Relay Pylons within shockwave radius!
    this.pylons.forEach((py) => {
      const dist = Math.hypot(py.baseX - x, py.baseZ - z);
      if (dist < maxRadius + 8) {
        const hit = clamp(1 - dist / (maxRadius + 10), 0.35, 1.0);
        py.damage = Math.max(py.damage, hit);
        py.heat = Math.max(py.heat, hit);
        this.damageLight.position.set(py.baseX, py.baseY + 2.8, py.baseZ);
        this.damageLight.intensity = 22 * hit;
        this.emitSmoke(py.baseX, py.baseY + 3.0, py.baseZ, 0x454a52, 2.2, 0.44, 2.4);
      }
    });

    if (withDebris) {
      for (let i = 0; i < 24; i++) {
        const d = this.debrisData[this.dCursor];
        this.dCursor = (this.dCursor + 1) % this.debrisCount;
        const a = Math.random() * Math.PI * 2;
        const spd = 4.5 + Math.random() * 12;
        d.active = true;
        d.age = 0;
        d.life = 1.4 + Math.random() * 1.1;
        d.groundY = y + 0.14;
        d.pos.set(x + Math.cos(a) * 1.5, y + 0.6, z + Math.sin(a) * 1.5);
        d.vel.set(Math.cos(a) * spd, 4.8 + Math.random() * 8.2, Math.sin(a) * spd);
        d.rot.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        d.rotVel.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12);
      }
    }
  }

  getAmbientLightDip() {
    return this.enabled ? this.lightDip : 0;
  }

  update(dt) {
    if (!this.enabled) return;
    this.time += dt;

    // 1. Shockwaves
    for (let i = 0; i < this.maxWaves; i++) {
      const sw = this.shockwaves[i];
      if (!sw.active) continue;
      sw.age += dt;
      if (sw.age >= sw.life) {
        sw.active = false;
        sw.ring.visible = false;
        sw.ring2.visible = false;
        sw.dome.visible = false;
        continue;
      }
      const t = sw.age / sw.life;
      const ease = 1 - Math.pow(1 - t, 3);
      const r = 1 + ease * sw.maxRadius;
      sw.ring.scale.set(r, r, r);
      sw.ring.material.opacity = 0.92 * (1 - t) * (1 - t);

      const r2 = 0.6 + ease * sw.maxRadius * 0.72;
      sw.ring2.scale.set(r2, r2, r2);
      sw.ring2.material.opacity = 0.7 * (1 - t);

      sw.dome.scale.set(r * 0.88, r * 0.42, r * 0.88);
      sw.dome.material.opacity = 0.28 * (1 - t);
    }

    // 2. Dynamic lighting flash, ambient dip & flicker
    if (this.flashLight.intensity > 0.1) {
      this.flashLight.intensity *= Math.exp(-dt * 6.5);
    } else {
      this.flashLight.intensity = 0;
    }
    this.lightDip = damp(this.lightDip, 0, 5.2, dt);

    // 3. Scorch-crack material transition cooling down to matte charcoal
    if (this.scorchLife > 0) {
      this.scorchLife -= dt;
      const frac = Math.max(0, this.scorchLife / this.scorchMaxLife);
      this.scorchMat.emissiveIntensity = Math.pow(frac, 2.2) * 2.2;
      this.scorchMat.opacity = Math.min(0.68, frac * 0.85);
      if (this.scorchLife <= 0) this.scorchMesh.visible = false;
    }

    // 4. Volumetric smoke pool
    for (let i = 0; i < this.maxSmoke; i++) {
      const p = this.smokePool[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.sp.visible = false;
        continue;
      }
      const t = p.age / p.life;
      p.sp.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(Math.exp(-dt * 0.85));
      const sc = p.sp.scale.x + p.grow * dt;
      p.sp.scale.set(sc, sc, 1);
      p.sp.material.rotation += p.rotSpeed * dt;
      p.sp.material.opacity = p.baseOpacity * (t < 0.15 ? t / 0.15 : Math.pow(1 - (t - 0.15) / 0.85, 1.5));
    }

    // 5. Dynamic glowing ember particles
    let emberDirty = false;
    for (let i = 0; i < this.maxEmbers; i++) {
      const e = this.emberData[i];
      if (!e.active) continue;
      emberDirty = true;
      e.age += dt;
      if (e.age >= e.life) {
        e.active = false;
        this.emberPositions[i * 3 + 1] = -999;
        continue;
      }
      e.vel.y -= 14 * dt;
      this.emberPositions[i * 3] += e.vel.x * dt;
      this.emberPositions[i * 3 + 1] += e.vel.y * dt;
      this.emberPositions[i * 3 + 2] += e.vel.z * dt;
    }
    if (emberDirty) this.emberGeo.attributes.position.needsUpdate = true;

    // 6. Falling atmospheric dust fallout
    if (this.fallingDustTimer > 0) {
      this.fallingDustTimer -= dt;
      this.fallingMat.opacity = clamp(this.fallingDustTimer / 2.2, 0, 0.42);
      for (let i = 0; i < this.fallingCount; i++) {
        this.fallingPos[i * 3] += (this.fallingVel[i * 3] + Math.sin(this.time + i) * 0.4) * dt;
        this.fallingPos[i * 3 + 1] += this.fallingVel[i * 3 + 1] * dt;
        this.fallingPos[i * 3 + 2] += this.fallingVel[i * 3 + 2] * dt;
      }
      this.fallingGeo.attributes.position.needsUpdate = true;
      if (this.fallingDustTimer <= 0) this.fallingPoints.visible = false;
    }

    // 7. Decorative tumbling debris physics
    let debrisDirty = false;
    for (let i = 0; i < this.debrisCount; i++) {
      const d = this.debrisData[i];
      if (!d.active) continue;
      debrisDirty = true;
      d.age += dt;
      if (d.age >= d.life) {
        d.active = false;
        this.dummy.position.set(0, -999, 0);
        this.dummy.scale.set(0, 0, 0);
        this.dummy.updateMatrix();
        this.debrisMesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      d.vel.y -= 18 * dt;
      d.pos.addScaledVector(d.vel, dt);
      if (d.pos.y < d.groundY) {
        d.pos.y = d.groundY;
        d.vel.y = Math.abs(d.vel.y) * 0.36;
        d.vel.x *= 0.72;
        d.vel.z *= 0.72;
      }
      d.rot.x += d.rotVel.x * dt;
      d.rot.y += d.rotVel.y * dt;
      d.rot.z += d.rotVel.z * dt;
      const sc = Math.max(0.01, 1 - Math.max(0, d.age / d.life - 0.65) / 0.35);
      this.dummy.position.copy(d.pos);
      this.dummy.rotation.copy(d.rot);
      this.dummy.scale.set(sc, sc, sc);
      this.dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(i, this.dummy.matrix);
    }
    if (debrisDirty) this.debrisMesh.instanceMatrix.needsUpdate = true;

    // 8. Procedural visual damage & material transition on fictional Energy Relay Pylons
    let anyDamageLight = 0;
    this.pylons.forEach((py, idx) => {
      // Gently spin intact crystal cores
      py.core.rotation.y += dt * (1.2 - py.damage * 0.9);
      py.core.position.y = 4.15 + Math.sin(this.time * 2.5 + idx) * (0.12 * (1 - py.damage));

      if (py.damage > 0.01 || py.heat > 0.01) {
        // Gradual auto-repair & heat cooling
        py.heat = Math.max(0, py.heat - dt * 0.22);
        py.damage = Math.max(0, py.damage - dt * 0.065);

        // Realistic material transition: clean glossy steel -> charred matte charcoal + glowing cracks
        this._colA.copy(this._colIntact).lerp(this._colScorched, py.damage);
        py.bodyMat.color.copy(this._colA);
        py.bodyMat.roughness = lerp(0.28, 0.92, py.damage);
        py.bodyMat.metalness = lerp(0.82, 0.22, py.damage);
        py.bodyMat.emissiveIntensity = py.heat * (1.6 + Math.sin(this.time * 18 + idx) * 0.4);

        // Flickering crystal core shifts cyan -> amber -> dim damaged
        py.coreMat.color.copy(this._colCyan).lerp(this._colEmber, py.damage);
        py.coreMat.emissive.copy(py.coreMat.color);
        py.coreMat.emissiveIntensity = Math.max(0.25, 1.5 - py.damage * 0.9 + Math.sin(this.time * 22 + idx) * py.heat * 0.8);

        // Structural lean from fictional shockwave impulse
        py.tiltGroup.rotation.z = py.side * py.damage * 0.22;

        // Billowing dark smoke & occasional flickering sparks while damaged
        py.smokeTimer -= dt;
        if (py.smokeTimer <= 0 && py.damage > 0.22) {
          py.smokeTimer = 0.28;
          this.emitSmoke(py.baseX, py.baseY + 3.2, py.baseZ, 0x3b4048, 1.4, 0.34 * py.damage, 1.9);
        }
        py.sparkTimer -= dt;
        if (py.sparkTimer <= 0 && py.heat > 0.18) {
          py.sparkTimer = 0.45 + Math.random() * 0.4;
          this.emitEmbers(py.baseX, py.baseY + 3.4, py.baseZ, 4, 0xffaa44);
        }
        if (py.heat > anyDamageLight) {
          anyDamageLight = py.heat;
          this.damageLight.position.set(py.baseX, py.baseY + 3.2, py.baseZ);
        }
      }
    });
    this.damageLight.intensity = anyDamageLight * (14 + Math.sin(this.time * 24) * 5);
  }
}
