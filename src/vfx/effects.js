import * as THREE from 'three';
import { createSmokeTextureVariant } from '../world/textures.js';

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
  }
}
