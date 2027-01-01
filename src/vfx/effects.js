import * as THREE from 'three';
import { createGlowTexture, createSmokeTextureVariant } from '../world/textures.js';

/**
 * Manages realistic turbulent billowing tire smoke, gravel dust plumes,
 * wet rooster-tail spray, metallic barrier sparks, and rubber skid marks.
 */
export class RaceVFX {
  constructor(scene) {
    this.scene = scene;
    // 3 distinct procedural fBm cloud puff variants so adjacent puffs never look identical
    this.smokeVariants = [
      createSmokeTextureVariant(101),
      createSmokeTextureVariant(247),
      createSmokeTextureVariant(519),
    ];

    // === Smoke / Dust sprite pool ===
    this.maxParticles = 220;
    this.particles = [];
    for (let i = 0; i < this.maxParticles; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.smokeVariants[i % this.smokeVariants.length],
        color: 0xe6e9ee,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      scene.add(sprite);
      this.particles.push({
        sprite,
        vel: new THREE.Vector3(),
        age: 0,
        life: 1,
        baseSize: 0.9,
        maxSize: 3.4,
        baseOpacity: 0.42,
        rotSpeed: 0,
        curlPhase: 0,
        curlAmp: 0,
        active: false,
      });
    }
    this.pCursor = 0;

    // === Sparks particle pool ===
    this.maxSparks = 80;
    this.sparkPositions = new Float32Array(this.maxSparks * 3);
    this.sparkData = [];
    for (let i = 0; i < this.maxSparks; i++) {
      this.sparkData.push({ vel: new THREE.Vector3(), age: 1, life: 1, active: false });
      this.sparkPositions[i * 3 + 1] = -999;
    }
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(this.sparkPositions, 3));
    this.sparkMat = new THREE.PointsMaterial({
      color: 0xffd166,
      size: 0.42,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.sparkPoints = new THREE.Points(this.sparkGeo, this.sparkMat);
    this.sparkPoints.frustumCulled = false;
    scene.add(this.sparkPoints);
    this.sCursor = 0;

    // === Velocity-Stretched Incandescent Spark Streaks (LineSegments Pool) ===
    this.maxStreaks = 56;
    this.streakPos = new Float32Array(this.maxStreaks * 2 * 3);
    this.streakCol = new Float32Array(this.maxStreaks * 2 * 3);
    this.streakData = [];
    for (let i = 0; i < this.maxStreaks; i++) {
      this.streakData.push({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, age: 1, life: 1, active: false });
      this.streakPos[i * 6 + 1] = -999;
      this.streakPos[i * 6 + 4] = -999;
    }
    this.streakGeo = new THREE.BufferGeometry();
    this.streakGeo.setAttribute('position', new THREE.BufferAttribute(this.streakPos, 3));
    this.streakGeo.setAttribute('color', new THREE.BufferAttribute(this.streakCol, 3));
    this.streakMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.streakLines = new THREE.LineSegments(this.streakGeo, this.streakMat);
    this.streakLines.frustumCulled = false;
    scene.add(this.streakLines);
    this.streakCursor = 0;

    // === Tumbling Carbon/Paint Impact Debris Pool ===
    this.maxDebris = 42;
    this.debrisGeo = new THREE.BoxGeometry(0.18, 0.045, 0.24);
    this.debrisMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.6 });
    this.debrisMesh = new THREE.InstancedMesh(this.debrisGeo, this.debrisMat, this.maxDebris);
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.debrisData = [];
    const zeroInit = new THREE.Matrix4().makeScale(0, 0, 0);
    const defaultDebCol = new THREE.Color(0x1f2937);
    for (let i = 0; i < this.maxDebris; i++) {
      this.debrisMesh.setMatrixAt(i, zeroInit);
      this.debrisMesh.setColorAt(i, defaultDebCol);
      this.debrisData.push({
        pos: new THREE.Vector3(0, -999, 0),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        rotVel: new THREE.Vector3(),
        groundY: 0,
        scale: 1,
        age: 1,
        life: 1,
        active: false,
      });
    }
    scene.add(this.debrisMesh);
    this.debrisCursor = 0;

    // === Dynamic Impact Flash Light, Glow Flare & Kinetic Shockwave Ring ===
    this.impactLight = new THREE.PointLight(0xffb347, 0, 22, 1.8);
    scene.add(this.impactLight);
    this.impactFlashTimer = 0;
    this.impactFlashMax = 0.2;
    this.impactFlashPeak = 0;

    this.impactFlare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture(),
        color: 0xffd180,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.impactFlare.visible = false;
    scene.add(this.impactFlare);

    this.shockRingMat = new THREE.MeshBasicMaterial({
      color: 0xffae52,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.shockRing = new THREE.Mesh(new THREE.RingGeometry(0.65, 1.0, 28), this.shockRingMat);
    this.shockRing.rotation.x = -Math.PI / 2;
    this.shockRing.visible = false;
    scene.add(this.shockRing);
    this.shockTimer = 0;
    this.shockLife = 0.26;
    this.shockMaxRadius = 4.2;

    // === Persistent Tire Skid Marks (ring buffer of InstancedMesh quads) ===
    this.maxSkids = 700;
    const skidGeo = new THREE.PlaneGeometry(0.32, 0.85);
    skidGeo.rotateX(-Math.PI / 2);
    const skidMat = new THREE.MeshBasicMaterial({
      color: 0x0a0b0d,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    this.skidMesh = new THREE.InstancedMesh(skidGeo, skidMat, this.maxSkids);
    this.skidMesh.frustumCulled = false;
    this.skidMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.maxSkids; i++) this.skidMesh.setMatrixAt(i, zero);
    scene.add(this.skidMesh);
    this.skidCursor = 0;
    this.dummy = new THREE.Object3D();
  }

  emitSmoke(x, y, z, colorHex = 0xe8ebf0, size = 0.95, opacity = 0.44, life = 1.15, velX = 0, velZ = 0) {
    const p = this.particles[this.pCursor];
    this.pCursor = (this.pCursor + 1) % this.maxParticles;
    p.active = true;
    p.age = 0;
    p.life = life * (0.85 + Math.random() * 0.3);
    p.baseSize = size * (0.88 + Math.random() * 0.25);
    p.maxSize = p.baseSize * (3.1 + Math.random() * 1.1);
    p.baseOpacity = opacity;
    p.rotSpeed = (Math.random() - 0.5) * 1.45;
    p.curlPhase = Math.random() * Math.PI * 2;
    p.curlAmp = 0.8 + Math.random() * 1.25;

    p.sprite.visible = true;
    p.sprite.position.set(x + (Math.random() - 0.5) * 0.22, y + 0.18, z + (Math.random() - 0.5) * 0.22);
    p.sprite.scale.set(p.baseSize, p.baseSize, 1);
    p.sprite.material.color.setHex(colorHex);
    p.sprite.material.opacity = 0; // fades in smoothly via bell curve
    p.sprite.material.rotation = Math.random() * Math.PI * 2;
    p.vel.set(
      velX * 0.18 + (Math.random() - 0.5) * 2.2,
      0.85 + Math.random() * 1.35,
      velZ * 0.18 + (Math.random() - 0.5) * 2.2
    );
  }

  emitSparks(x, y, z, count = 12, normalX = 0, normalZ = 0) {
    for (let i = 0; i < count; i++) {
      const idx = this.sCursor;
      this.sCursor = (this.sCursor + 1) % this.maxSparks;
      const sd = this.sparkData[idx];
      sd.active = true;
      sd.age = 0;
      sd.life = 0.22 + Math.random() * 0.28;
      sd.vel.set(
        normalX * (5 + Math.random() * 6) + (Math.random() - 0.5) * 9,
        2.5 + Math.random() * 5.5,
        normalZ * (5 + Math.random() * 6) + (Math.random() - 0.5) * 9
      );
      this.sparkPositions[idx * 3] = x;
      this.sparkPositions[idx * 3 + 1] = y + 0.45;
      this.sparkPositions[idx * 3 + 2] = z;
    }
    this.sparkGeo.attributes.position.needsUpdate = true;
  }

  /**
   * Coordinates a full AAA cinematic collision burst:
   * - PointLight flash + radial glow flare + expanding kinetic shockwave ring
   * - Velocity-stretched hot metal spark streaks + bouncing spark points
   * - Tumbling carbon, paint & glass debris shards bouncing off the road
   * - Billowing impact smoke puff
   */
  emitImpactBurst(x, y, z, normalX = 0, normalZ = 1, strength = 0.6, paintHex = 0xc9181c, customPalette = null, impactType = 'vehicle') {
    const s = Math.max(0.15, Math.min(1.0, strength));
    const isMetallic = impactType === 'vehicle' || impactType === 'street_object' || impactType === 'wall';

    // 1. Bright sparks + velocity-stretched incandescent streaks (heaviest on metallic contacts)
    const sparkMult = impactType === 'environment' ? 0.35 : 1.0;
    this.emitSparks(x, y, z, Math.floor((8 + s * 22) * sparkMult), normalX, normalZ);
    const streakCount = Math.floor((8 + s * 20) * sparkMult);
    for (let i = 0; i < streakCount; i++) {
      const idx = this.streakCursor;
      this.streakCursor = (this.streakCursor + 1) % this.maxStreaks;
      const st = this.streakData[idx];
      st.active = true;
      st.age = 0;
      st.life = 0.18 + Math.random() * 0.24;
      st.x = x + (Math.random() - 0.5) * 0.3;
      st.y = y + 0.52 + Math.random() * 0.25;
      st.z = z + (Math.random() - 0.5) * 0.3;
      st.vx = normalX * (8 + Math.random() * 11 * s) + (Math.random() - 0.5) * 14;
      st.vy = 2.2 + Math.random() * 7.5 * s;
      st.vz = normalZ * (8 + Math.random() * 11 * s) + (Math.random() - 0.5) * 14;
    }

    // 2. Material-specific tumbling debris shards
    const shardCount = Math.floor(5 + s * 11);
    const palette = customPalette ? [paintHex, ...customPalette] : [0x141820, paintHex, 0xd8dee6, 0xef4444];
    const tmpCol = new THREE.Color();
    for (let i = 0; i < shardCount; i++) {
      const idx = this.debrisCursor;
      this.debrisCursor = (this.debrisCursor + 1) % this.maxDebris;
      const d = this.debrisData[idx];
      d.active = true;
      d.age = 0;
      d.life = 1.1 + Math.random() * 1.15;
      d.groundY = y + 0.04;
      d.scale = (0.65 + Math.random() * 1.15) * (0.7 + s * 0.5);
      d.pos.set(x + (Math.random() - 0.5) * 0.4, y + 0.55 + Math.random() * 0.35, z + (Math.random() - 0.5) * 0.4);
      d.vel.set(
        normalX * (3.5 + Math.random() * 8 * s) + (Math.random() - 0.5) * 10,
        3.2 + Math.random() * 6.5 * s,
        normalZ * (3.5 + Math.random() * 8 * s) + (Math.random() - 0.5) * 10
      );
      d.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      d.rotVel.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18);
      tmpCol.setHex(palette[i % palette.length]);
      this.debrisMesh.setColorAt(idx, tmpCol);
    }
    if (this.debrisMesh.instanceColor) this.debrisMesh.instanceColor.needsUpdate = true;

    // 3. Dynamic contact flash PointLight + radial glow flare
    if (isMetallic || s > 0.45) {
      this.impactLight.color.setHex(impactType === 'street_object' ? 0xffe49c : 0xffb347);
      this.impactLight.position.set(x, y + 0.85, z);
      this.impactFlashPeak = 16 + s * 40;
      this.impactLight.intensity = this.impactFlashPeak;
      this.impactFlashTimer = this.impactFlashMax;

      this.impactFlare.visible = true;
      this.impactFlare.position.set(x, y + 0.65, z);
      this.impactFlare.scale.setScalar(2.2 + s * 3.6);
      this.impactFlare.material.opacity = 0.65 + s * 0.25;
    }

    // 4. Horizontal expanding kinetic pressure ring on heavy hits
    if (s > 0.30) {
      this.shockRing.visible = true;
      this.shockRing.position.set(x, y + 0.42, z);
      this.shockRing.scale.setScalar(0.5);
      this.shockMaxRadius = 2.4 + s * 3.8;
      this.shockTimer = this.shockLife;
      this.shockRingMat.color.setHex(impactType === 'environment' ? 0xd4a373 : 0xffae52);
      this.shockRingMat.opacity = 0.48 + s * 0.32;
    }

    // 5. Material-matched impact dust / smoke plumes
    const dustCol =
      impactType === 'environment' ? 0xb58a5e :
      impactType === 'building' ? 0xb8b2a8 :
      impactType === 'wall' ? 0xc2c8d0 : 0xd8dce3;
    this.emitSmoke(x, y + 0.38, z, dustCol, 1.1 + s * 0.95, 0.44 + s * 0.14, 1.25, normalX * 1.4, normalZ * 1.4);
    if (s > 0.45) {
      this.emitSmoke(x + normalX * 0.5, y + 0.28, z + normalZ * 0.5, impactType === 'environment' ? 0x8b6340 : 0x3b3f46, 0.9 + s * 0.8, 0.38, 1.4, -normalX * 1.2, -normalZ * 1.2);
    }
  }

  addSkidMark(x, y, z, yaw, len = 0.95) {
    this.dummy.position.set(x, y + 0.03, z);
    this.dummy.rotation.set(0, yaw, 0);
    this.dummy.scale.set(1, 1, Math.max(0.5, len));
    this.dummy.updateMatrix();
    this.skidMesh.setMatrixAt(this.skidCursor, this.dummy.matrix);
    this.skidCursor = (this.skidCursor + 1) % this.maxSkids;
    this.skidMesh.instanceMatrix.needsUpdate = true;
  }

  clearSkids() {
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.maxSkids; i++) this.skidMesh.setMatrixAt(i, zero);
    this.skidMesh.instanceMatrix.needsUpdate = true;
    this.skidCursor = 0;
  }

  update(dt) {
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.sprite.visible = false;
        continue;
      }
      const t = p.age / p.life;

      // Turbulent curl vortex sway + aerodynamic drag + gentle thermal buoyancy
      const swayX = Math.sin(p.age * 3.1 + p.curlPhase) * p.curlAmp;
      const swayZ = Math.cos(p.age * 2.6 + p.curlPhase) * p.curlAmp;
      p.vel.multiplyScalar(Math.exp(-dt * 1.65));
      p.vel.y += 0.45 * dt; // warm tire smoke rises gently
      p.sprite.position.x += (p.vel.x + swayX * 0.42) * dt;
      p.sprite.position.y += p.vel.y * dt;
      p.sprite.position.z += (p.vel.z + swayZ * 0.42) * dt;

      // Smooth eased cloud expansion & continuous swirling rotation
      const easeOut = 1 - Math.pow(1 - t, 2.2);
      const sc = p.baseSize + (p.maxSize - p.baseSize) * easeOut;
      p.sprite.scale.set(sc, sc * (0.94 + Math.sin(t * Math.PI) * 0.08), 1);
      p.sprite.material.rotation += p.rotSpeed * dt * (1 - t * 0.4);

      // Realistic bell-curve alpha: smooth rapid billow-in -> soft wispy fade-out
      const fadeIn = Math.min(1, t / 0.14);
      const fadeOut = Math.pow(Math.max(0, 1 - (t - 0.14) / 0.86), 1.65);
      p.sprite.material.opacity = p.baseOpacity * fadeIn * fadeOut;
    }

    let sparksChanged = false;
    for (let i = 0; i < this.maxSparks; i++) {
      const sd = this.sparkData[i];
      if (!sd.active) continue;
      sparksChanged = true;
      sd.age += dt;
      if (sd.age >= sd.life) {
        sd.active = false;
        this.sparkPositions[i * 3 + 1] = -999;
        continue;
      }
      sd.vel.y -= 16 * dt;
      this.sparkPositions[i * 3] += sd.vel.x * dt;
      this.sparkPositions[i * 3 + 1] += sd.vel.y * dt;
      this.sparkPositions[i * 3 + 2] += sd.vel.z * dt;
    }
    if (sparksChanged) {
      this.sparkGeo.attributes.position.needsUpdate = true;
    }

    // Update velocity-stretched spark streaks
    let streaksChanged = false;
    for (let i = 0; i < this.maxStreaks; i++) {
      const st = this.streakData[i];
      if (!st.active) continue;
      streaksChanged = true;
      st.age += dt;
      if (st.age >= st.life) {
        st.active = false;
        this.streakPos[i * 6 + 1] = -999;
        this.streakPos[i * 6 + 4] = -999;
        continue;
      }
      st.vy -= 18 * dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      st.z += st.vz * dt;
      if (st.y < 0.08 && st.vy < 0) {
        st.y = 0.08;
        st.vy *= -0.35;
        st.vx *= 0.72;
        st.vz *= 0.72;
      }
      const tail = 0.055;
      const heat = 1 - st.age / st.life;
      this.streakPos[i * 6] = st.x;
      this.streakPos[i * 6 + 1] = st.y;
      this.streakPos[i * 6 + 2] = st.z;
      this.streakPos[i * 6 + 3] = st.x - st.vx * tail;
      this.streakPos[i * 6 + 4] = st.y - st.vy * tail;
      this.streakPos[i * 6 + 5] = st.z - st.vz * tail;

      // White-hot tip cooling into orange-amber tail
      this.streakCol[i * 6] = 1.0;
      this.streakCol[i * 6 + 1] = 0.75 + 0.25 * heat;
      this.streakCol[i * 6 + 2] = 0.3 + 0.6 * heat;
      this.streakCol[i * 6 + 3] = 1.0 * heat;
      this.streakCol[i * 6 + 4] = 0.32 * heat;
      this.streakCol[i * 6 + 5] = 0.06 * heat;
    }
    if (streaksChanged) {
      this.streakGeo.attributes.position.needsUpdate = true;
      this.streakGeo.attributes.color.needsUpdate = true;
    }

    // Update bouncing tumbling debris shards
    let debrisChanged = false;
    for (let i = 0; i < this.maxDebris; i++) {
      const d = this.debrisData[i];
      if (!d.active) continue;
      debrisChanged = true;
      d.age += dt;
      if (d.age >= d.life) {
        d.active = false;
        this.dummy.scale.set(0, 0, 0);
        this.dummy.updateMatrix();
        this.debrisMesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      d.vel.y -= 21 * dt;
      d.pos.addScaledVector(d.vel, dt);
      if (d.pos.y < d.groundY) {
        d.pos.y = d.groundY;
        d.vel.y = Math.abs(d.vel.y) * 0.42;
        d.vel.x *= 0.74;
        d.vel.z *= 0.74;
        d.rotVel.multiplyScalar(0.76);
      }
      d.rot.x += d.rotVel.x * dt;
      d.rot.y += d.rotVel.y * dt;
      d.rot.z += d.rotVel.z * dt;
      const shrink = d.age > d.life * 0.72 ? 1 - (d.age - d.life * 0.72) / (d.life * 0.28) : 1;
      this.dummy.position.copy(d.pos);
      this.dummy.rotation.copy(d.rot);
      this.dummy.scale.setScalar(d.scale * shrink);
      this.dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(i, this.dummy.matrix);
    }
    if (debrisChanged) {
      this.debrisMesh.instanceMatrix.needsUpdate = true;
    }

    // Decay impact flash light, radial flare & shockwave ring
    if (this.impactFlashTimer > 0) {
      this.impactFlashTimer = Math.max(0, this.impactFlashTimer - dt);
      const frac = this.impactFlashTimer / this.impactFlashMax;
      this.impactLight.intensity = this.impactFlashPeak * frac * frac;
      this.impactFlare.material.opacity = frac * 0.85;
      this.impactFlare.scale.multiplyScalar(1 + dt * 2.2);
      if (this.impactFlashTimer <= 0) {
        this.impactLight.intensity = 0;
        this.impactFlare.visible = false;
      }
    }
    if (this.shockTimer > 0) {
      this.shockTimer = Math.max(0, this.shockTimer - dt);
      const t = 1 - this.shockTimer / this.shockLife;
      const rad = 0.5 + (this.shockMaxRadius - 0.5) * (1 - Math.pow(1 - t, 2.6));
      this.shockRing.scale.setScalar(rad);
      this.shockRingMat.opacity = (1 - t) * (1 - t) * 0.85;
      if (this.shockTimer <= 0) this.shockRing.visible = false;
    }
  }
}
