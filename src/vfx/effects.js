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

    // === Blazing Fire Sparks Particle Pool (white-hot -> orange -> red embers) ===
    this.maxSparks = 140;
    this.sparkPositions = new Float32Array(this.maxSparks * 3);
    this.sparkColors = new Float32Array(this.maxSparks * 3);
    this.sparkData = [];
    for (let i = 0; i < this.maxSparks; i++) {
      this.sparkData.push({ vel: new THREE.Vector3(), age: 1, life: 1, active: false, nitro: false });
      this.sparkPositions[i * 3 + 1] = -999;
    }
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(this.sparkPositions, 3));
    this.sparkGeo.setAttribute('color', new THREE.BufferAttribute(this.sparkColors, 3));
    this.sparkMat = new THREE.PointsMaterial({
      map: createGlowTexture(),
      vertexColors: true,
      size: 0.72,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.sparkPoints = new THREE.Points(this.sparkGeo, this.sparkMat);
    this.sparkPoints.frustumCulled = false;
    scene.add(this.sparkPoints);
    this.sCursor = 0;

    // === Fast Velocity-Stretched Fire Spark Streaks (LineSegments Pool) ===
    this.maxFireStreaks = 84;
    this.firePos = new Float32Array(this.maxFireStreaks * 2 * 3);
    this.fireCol = new Float32Array(this.maxFireStreaks * 2 * 3);
    this.fireData = [];
    for (let i = 0; i < this.maxFireStreaks; i++) {
      this.fireData.push({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, groundY: 0, age: 1, life: 1, active: false, nitro: false });
      this.firePos[i * 6 + 1] = -999;
      this.firePos[i * 6 + 4] = -999;
    }
    this.fireGeo = new THREE.BufferGeometry();
    this.fireGeo.setAttribute('position', new THREE.BufferAttribute(this.firePos, 3));
    this.fireGeo.setAttribute('color', new THREE.BufferAttribute(this.fireCol, 3));
    this.fireMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.fireLines = new THREE.LineSegments(this.fireGeo, this.fireMat);
    this.fireLines.frustumCulled = false;
    scene.add(this.fireLines);
    this.fireCursor = 0;

    // Brief fiery flash core sprite right at impact point
    this.fireFlash = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture(),
        color: 0xff7b1a,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.fireFlash.visible = false;
    scene.add(this.fireFlash);
    this.fireFlashTimer = 0;
    this.fireFlashMax = 0.16;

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

  emitSparks(x, y, z, count = 18, normalX = 0, normalZ = 0) {
    for (let i = 0; i < count; i++) {
      const idx = this.sCursor;
      this.sCursor = (this.sCursor + 1) % this.maxSparks;
      const sd = this.sparkData[idx];
      sd.active = true;
      sd.nitro = false;
      sd.age = 0;
      sd.life = 0.24 + Math.random() * 0.34;
      sd.vel.set(
        normalX * (6 + Math.random() * 8) + (Math.random() - 0.5) * 11,
        2.6 + Math.random() * 6.5,
        normalZ * (6 + Math.random() * 8) + (Math.random() - 0.5) * 11
      );
      this.sparkPositions[idx * 3] = x + (Math.random() - 0.5) * 0.25;
      this.sparkPositions[idx * 3 + 1] = y + 0.48 + Math.random() * 0.18;
      this.sparkPositions[idx * 3 + 2] = z + (Math.random() - 0.5) * 0.25;
      this.sparkColors[idx * 3] = 1.0;
      this.sparkColors[idx * 3 + 1] = 0.85;
      this.sparkColors[idx * 3 + 2] = 0.35;
    }
    this.sparkGeo.attributes.position.needsUpdate = true;
    this.sparkGeo.attributes.color.needsUpdate = true;
  }

  /**
   * Emits bright fiery collision sparks (white-yellow core streaks, bouncing orange-red embers, brief fire glow).
   */
  emitFireSparks(x, y, z, normalX = 0, normalZ = 1, strength = 0.65) {
    const s = Math.max(0.2, Math.min(1.0, strength));
    this.emitSparks(x, y, z, Math.floor(14 + s * 28), normalX, normalZ);

    const streakCount = Math.floor(12 + s * 26);
    for (let i = 0; i < streakCount; i++) {
      const idx = this.fireCursor;
      this.fireCursor = (this.fireCursor + 1) % this.maxFireStreaks;
      const st = this.fireData[idx];
      st.active = true;
      st.nitro = false;
      st.age = 0;
      st.life = 0.22 + Math.random() * 0.28;
      st.groundY = y + 0.08;
      st.x = x + (Math.random() - 0.5) * 0.28;
      st.y = y + 0.50 + Math.random() * 0.24;
      st.z = z + (Math.random() - 0.5) * 0.28;
      st.vx = normalX * (8 + Math.random() * 13 * s) + (Math.random() - 0.5) * 15;
      st.vy = 2.0 + Math.random() * 8.2 * s;
      st.vz = normalZ * (8 + Math.random() * 13 * s) + (Math.random() - 0.5) * 15;
    }

    this.fireFlash.visible = true;
    this.fireFlash.position.set(x, y + 0.56, z);
    this.fireFlash.scale.setScalar(1.9 + s * 2.8);
    this.fireFlash.material.opacity = 0.72 + s * 0.25;
    this.fireFlashTimer = this.fireFlashMax;
  }

  /**
   * Emits electric-cyan / neon-blue Nitrous exhaust sparks & speed streaks (NFS Heat / The Crew 2 style).
   * Reuses pooled spark & streak buffers for zero extra draw calls.
   */
  emitNitroTrail(x, y, z, backX, backZ, carVx, carVz, burst = false) {
    const sparkCount = burst ? 8 : 2;
    for (let i = 0; i < sparkCount; i++) {
      const idx = this.sCursor;
      this.sCursor = (this.sCursor + 1) % this.maxSparks;
      const sd = this.sparkData[idx];
      sd.active = true;
      sd.nitro = true;
      sd.age = 0;
      sd.life = (burst ? 0.24 : 0.16) + Math.random() * 0.14;
      const jet = (burst ? 20 : 13) + Math.random() * 10;
      sd.vel.set(
        carVx * 0.35 + backX * jet + (Math.random() - 0.5) * (burst ? 4.8 : 2.2),
        (Math.random() - 0.35) * (burst ? 3.2 : 1.5),
        carVz * 0.35 + backZ * jet + (Math.random() - 0.5) * (burst ? 4.8 : 2.2)
      );
      this.sparkPositions[idx * 3] = x + (Math.random() - 0.5) * 0.1;
      this.sparkPositions[idx * 3 + 1] = y + (Math.random() - 0.5) * 0.08;
      this.sparkPositions[idx * 3 + 2] = z + (Math.random() - 0.5) * 0.1;
      this.sparkColors[idx * 3] = 0.75;
      this.sparkColors[idx * 3 + 1] = 0.98;
      this.sparkColors[idx * 3 + 2] = 1.0;
    }
    this.sparkGeo.attributes.position.needsUpdate = true;
    this.sparkGeo.attributes.color.needsUpdate = true;

    const streakCount = burst ? 5 : 2;
    for (let i = 0; i < streakCount; i++) {
      const idx = this.fireCursor;
      this.fireCursor = (this.fireCursor + 1) % this.maxFireStreaks;
      const st = this.fireData[idx];
      st.active = true;
      st.nitro = true;
      st.age = 0;
      st.life = (burst ? 0.19 : 0.13) + Math.random() * 0.08;
      st.groundY = y - 0.52;
      const jet = (burst ? 26 : 19) + Math.random() * 12;
      st.x = x + (Math.random() - 0.5) * 0.1;
      st.y = y + (Math.random() - 0.5) * 0.08;
      st.z = z + (Math.random() - 0.5) * 0.1;
      st.vx = carVx * 0.4 + backX * jet + (Math.random() - 0.5) * (burst ? 4.2 : 1.8);
      st.vy = (Math.random() - 0.4) * (burst ? 2.2 : 0.9);
      st.vz = carVz * 0.4 + backZ * jet + (Math.random() - 0.5) * (burst ? 4.2 : 1.8);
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
      sd.vel.y -= (sd.nitro ? 1.5 : 16) * dt;
      this.sparkPositions[i * 3] += sd.vel.x * dt;
      this.sparkPositions[i * 3 + 1] += sd.vel.y * dt;
      this.sparkPositions[i * 3 + 2] += sd.vel.z * dt;
      const heat = Math.max(0, 1 - sd.age / sd.life);
      if (sd.nitro) {
        // Blazing white-cyan -> electric neon blue -> deep cobalt-violet plasma
        this.sparkColors[i * 3] = 0.35 + 0.55 * heat * heat;
        this.sparkColors[i * 3 + 1] = 0.95 * heat;
        this.sparkColors[i * 3 + 2] = 1.0 * (0.55 + 0.45 * heat);
      } else {
        // Cool smoothly from blazing white-yellow -> fiery orange -> crimson ember
        this.sparkColors[i * 3] = 1.0 * (0.4 + 0.6 * heat);
        this.sparkColors[i * 3 + 1] = 0.92 * heat * heat;
        this.sparkColors[i * 3 + 2] = 0.35 * Math.pow(heat, 3.0);
      }
    }
    if (sparksChanged) {
      this.sparkGeo.attributes.position.needsUpdate = true;
      this.sparkGeo.attributes.color.needsUpdate = true;
    }

    let fireChanged = false;
    for (let i = 0; i < this.maxFireStreaks; i++) {
      const st = this.fireData[i];
      if (!st.active) continue;
      fireChanged = true;
      st.age += dt;
      if (st.age >= st.life) {
        st.active = false;
        this.firePos[i * 6 + 1] = -999;
        this.firePos[i * 6 + 4] = -999;
        continue;
      }
      st.vy -= (st.nitro ? 1.2 : 18) * dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      st.z += st.vz * dt;
      if (!st.nitro && st.y < st.groundY && st.vy < 0) {
        st.y = st.groundY;
        st.vy *= -0.38;
        st.vx *= 0.72;
        st.vz *= 0.72;
      }
      const tail = st.nitro ? 0.048 : 0.06;
      const heat = Math.max(0, 1 - st.age / st.life);
      this.firePos[i * 6] = st.x;
      this.firePos[i * 6 + 1] = st.y;
      this.firePos[i * 6 + 2] = st.z;
      this.firePos[i * 6 + 3] = st.x - st.vx * tail;
      this.firePos[i * 6 + 4] = st.y - st.vy * tail;
      this.firePos[i * 6 + 5] = st.z - st.vz * tail;

      if (st.nitro) {
        // White-cyan core tip -> electric blue-violet ionized streak tail
        this.fireCol[i * 6] = 0.78 * heat;
        this.fireCol[i * 6 + 1] = 0.98 * heat;
        this.fireCol[i * 6 + 2] = 1.0;
        this.fireCol[i * 6 + 3] = 0.22 * heat;
        this.fireCol[i * 6 + 4] = 0.45 * heat * heat;
        this.fireCol[i * 6 + 5] = 0.98 * heat;
      } else {
        // Blazing white-gold tip -> fierce orange-red tail
        this.fireCol[i * 6] = 1.0;
        this.fireCol[i * 6 + 1] = 0.65 + 0.35 * heat;
        this.fireCol[i * 6 + 2] = 0.18 + 0.52 * heat * heat;
        this.fireCol[i * 6 + 3] = 1.0 * heat;
        this.fireCol[i * 6 + 4] = 0.24 * heat * heat;
        this.fireCol[i * 6 + 5] = 0.02 * heat;
      }
    }
    if (fireChanged) {
      this.fireGeo.attributes.position.needsUpdate = true;
      this.fireGeo.attributes.color.needsUpdate = true;
    }

    if (this.fireFlashTimer > 0) {
      this.fireFlashTimer = Math.max(0, this.fireFlashTimer - dt);
      const frac = this.fireFlashTimer / this.fireFlashMax;
      this.fireFlash.material.opacity = frac * 0.9;
      this.fireFlash.scale.multiplyScalar(1 + dt * 2.5);
      if (this.fireFlashTimer <= 0) this.fireFlash.visible = false;
    }
  }
}
