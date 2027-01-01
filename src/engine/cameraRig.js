import * as THREE from 'three';
import { clamp, damp } from '../utils/math.js';

export const CAMERA_MODES = [
  { id: 'chase', label: 'CHASE' },
  { id: 'bumper', label: 'BUMPER' },
  { id: 'hood', label: 'HOOD' },
  { id: 'cockpit', label: 'COCKPIT' },
];

/**
 * Spring-Arm Camera Rig with:
 * - Authored harmonic shake curves (speed buffet >200 km/h, curb sine wash, damped impact pulse)
 * - Barrier/terrain collision clamp so camera never clips through geometry
 * - Smooth spline dolly title-screen flyover (CatmullRomCurve3)
 * - Free Photo Mode camera (orbit, zoom, pan, FOV override)
 * - Saved camera bookmarks (?shot=1..6)
 */
export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.modeIndex = 0;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.posVel = new THREE.Vector3();
    this.orbitAngle = 0.65;
    this.flyT = 0;
    this.shakePhase = 0;
    this.impactPulse = 0;
    this.impactTimer = 0;
    this.shakeScale = 1.0;
    this.cinematicImpacts = true;
    this.impulsePos = new THREE.Vector3();
    this.impulseVel = new THREE.Vector3();
    this.impulseRoll = 0;
    this.lookBehind = false;
    this.fovKick = 0;
    this.roll = 0;
    this.transitionTimer = 0;
    this.initialized = false;
    this._up = new THREE.Vector3(0, 1, 0);

    // Photo mode state
    this.photoActive = false;
    this.photoYaw = 0.72;
    this.photoPitch = 0.22;
    this.photoDist = 6.2;
    this.photoFov = 42;
    this.photoPanX = 0;
    this.photoPanY = 0.82;

    // Authored dolly flyover spline (local space around hero car)
    this.flyCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-4.8, 1.55, -6.2), // dramatic rear-3/4 low Y-taillights & wing
        new THREE.Vector3(5.4, 1.85, -4.6),  // sweeping across rear diffuser & plate
        new THREE.Vector3(6.6, 2.35, 1.8),   // side profile & forged Y-spoke wheels
        new THREE.Vector3(4.2, 1.35, 6.2),   // low aggressive front splitter & DRLs
        new THREE.Vector3(-5.2, 2.85, 5.2),  // elevated clearcoat roof & skyline
        new THREE.Vector3(-6.8, 1.95, -0.5), // gliding back past flying buttresses
      ],
      true,
      'catmullrom',
      0.5
    );
  }

  cycleMode() {
    this.modeIndex = (this.modeIndex + 1) % CAMERA_MODES.length;
    this.transitionTimer = 0.45;
    return CAMERA_MODES[this.modeIndex];
  }

  getModeName() {
    return CAMERA_MODES[this.modeIndex].label;
  }

  setShakeScale(scale) {
    this.shakeScale = clamp(scale, 0, 1.5);
  }

  setCinematicImpacts(enabled) {
    this.cinematicImpacts = !!enabled;
    if (!this.cinematicImpacts) {
      this.impulsePos.set(0, 0, 0);
      this.impulseVel.set(0, 0, 0);
      this.impulseRoll = 0;
      this.impactPulse = 0;
    }
  }

  /**
   * Applies a smooth directional camera impulse opposite the collision hit normal.
   * Automatically scales down in first-person cams (Bumper/Hood/Cockpit) to avoid clipping.
   */
  addDirectionalImpulse(nx, nz, strength = 0.6) {
    if (!this.cinematicImpacts || this.shakeScale <= 0.01) return;
    const s = clamp(strength, 0.1, 1.0) * this.shakeScale;
    const isFirstPerson = this.modeIndex >= 1;
    const scale = isFirstPerson ? 0.24 : 0.72;
    this.impulseVel.x += -nx * s * scale * 9.5;
    this.impulseVel.y += s * (isFirstPerson ? 0.14 : 0.36) * 6.5;
    this.impulseVel.z += -nz * s * scale * 9.5;
    // Slight directional horizon roll toward the side of impact
    const rx = this.camera.right ? this.camera.right.x : 1;
    this.impulseRoll += clamp((nx * rx * 0.045 + (Math.random() - 0.5) * 0.01) * s, -0.06, 0.06);
  }

  setLookBehind(active) {
    this.lookBehind = !!active;
  }

  addFovKick(amount) {
    this.fovKick = Math.min(10, this.fovKick + amount);
  }

  addShake(amount) {
    this.impactPulse = Math.min(0.42, this.impactPulse + amount * this.shakeScale);
    this.impactTimer = 0;
  }

  enterPhotoMode(car) {
    this.photoActive = true;
    this.photoYaw = car.yaw + 0.68;
    this.photoPitch = 0.22;
    this.photoDist = 6.2;
    this.photoFov = 42;
    this.photoPanX = 0;
    this.photoPanY = 0.85;
  }

  exitPhotoMode() {
    this.photoActive = false;
  }

  updatePhotoMode(dt, car, keys) {
    const rotSpd = 1.45 * dt;
    const zoomSpd = 5.5 * dt;
    if (keys.KeyA || keys.ArrowLeft) this.photoYaw += rotSpd;
    if (keys.KeyD || keys.ArrowRight) this.photoYaw -= rotSpd;
    if (keys.KeyW || keys.ArrowUp) this.photoDist = clamp(this.photoDist - zoomSpd, 2.8, 18.0);
    if (keys.KeyS || keys.ArrowDown) this.photoDist = clamp(this.photoDist + zoomSpd, 2.8, 18.0);
    if (keys.KeyQ) this.photoPitch = clamp(this.photoPitch - 0.85 * dt, 0.04, 1.25);
    if (keys.KeyE) this.photoPitch = clamp(this.photoPitch + 0.85 * dt, 0.04, 1.25);

    const cx = car.x + Math.sin(this.photoYaw) * Math.cos(this.photoPitch) * this.photoDist;
    const cz = car.z + Math.cos(this.photoYaw) * Math.cos(this.photoPitch) * this.photoDist;
    const cy = Math.max(car.y + 0.48, car.y + Math.sin(this.photoPitch) * this.photoDist + 0.65);

    this.pos.x = damp(this.pos.x, cx, 10, dt);
    this.pos.y = damp(this.pos.y, cy, 10, dt);
    this.pos.z = damp(this.pos.z, cz, 10, dt);
    this.look.set(car.x + this.photoPanX, car.y + this.photoPanY, car.z);

    this.camera.up.set(0, 1, 0);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.look);
    this.camera.fov = damp(this.camera.fov, this.photoFov, 10, dt);
    this.camera.updateProjectionMatrix();
  }

  snapToCar(car) {
    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);
    this.pos.set(car.x - fx * 6.9, car.y + 2.5, car.z - fz * 6.9);
    this.look.set(car.x + fx * 6.5, car.y + 1.08, car.z + fz * 6.5);
    this.roll = 0;
    this.camera.position.copy(this.pos);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(this.look);
    this.initialized = true;
  }

  applyBookmarkShot(shotNum, car) {
    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);
    const rx = -Math.cos(car.yaw);
    const rz = Math.sin(car.yaw);
    const place = (fwd, right, up, lFwd, lUp, fov) => {
      this.camera.up.set(0, 1, 0);
      this.camera.position.set(car.x + fx * fwd + rx * right, car.y + up, car.z + fz * fwd + rz * right);
      this.camera.lookAt(car.x + fx * lFwd, car.y + lUp, car.z + fz * lFwd);
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    };
    switch (shotNum) {
      case 1: place(-6.4, 2.2, 2.0, 2.0, 0.9, 46); break;       // Hero rear 3/4 (taillights, plate, wing)
      case 2: place(5.8, -3.2, 1.4, 0.0, 0.72, 44); break;      // Low front 3/4 splitter & DRLs
      case 3: place(-0.2, 7.4, 1.45, 0.0, 0.65, 49); break;     // Side profile wheels, calipers & louvers
      case 4: place(-7.6, 0.0, 2.65, 16.0, 1.15, 58); break;    // Chase cam down start straight & gantry
      case 5: place(-20.0, 16.0, 11.5, 4.0, 1.5, 52); break;    // Elevated establishing shot (city + track)
      case 6: place(0.35, 0.0, 1.24, 26.0, 0.95, 62); break;    // Hood cam reflection & sky
      default: this.snapToCar(car); break;
    }
  }

  updateOrbit(dt, car, radius = 6.3, height = 2.05) {
    // Smooth spline dolly title-screen flyover sweeping past hero car & skyline
    this.flyT = (this.flyT + dt * 0.042) % 1;
    const localPt = this.flyCurve.getPointAt(this.flyT);
    const cosY = Math.cos(car.yaw);
    const sinY = Math.sin(car.yaw);
    const scale = radius / 6.3;

    const tx = car.x + (localPt.x * cosY + localPt.z * sinY) * scale;
    const tz = car.z + (-localPt.x * sinY + localPt.z * cosY) * scale;
    const ty = car.y + localPt.y * (height / 2.05) * 0.85;

    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);

    this.pos.set(damp(this.pos.x, tx, 4.2, dt), damp(this.pos.y, ty, 4.2, dt), damp(this.pos.z, tz, 4.2, dt));
    this.look.set(
      damp(this.look.x, car.x + fx * 0.25, 6.0, dt),
      damp(this.look.y, car.y + 0.82, 6.0, dt),
      damp(this.look.z, car.z + fz * 0.25, 6.0, dt)
    );
    this.roll = damp(this.roll, 0, 5, dt);
    this.camera.up.set(0, 1, 0);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.look);
    this.camera.fov = damp(this.camera.fov, 44, 4, dt);
    this.camera.updateProjectionMatrix();
  }

  updateRace(dt, car, track = null) {
    if (!this.initialized) this.snapToCar(car);
    if (this.transitionTimer > 0) this.transitionTimer -= dt;
    this.shakePhase += dt;

    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);
    const rx = -Math.cos(car.yaw);
    const rz = Math.sin(car.yaw);
    const dir = this.lookBehind ? -1 : 1;
    const speedRatio = clamp(car.speedKmh / 310, 0, 1.15);
    const highSpeedFrac = clamp((car.speedKmh - 200) / 130, 0, 1); // authored curve >200 km/h!

    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    let targetFov = 58 + speedRatio * 14 + highSpeedFrac * 8.5 + (car.boosting ? 7.5 : 0) + this.fovKick;
    this.fovKick = damp(this.fovKick, 0, 7.5, dt);

    let posRate = this.lookBehind ? 28.0 : 10.5;
    let lookRate = this.lookBehind ? 28.0 : 14.5;
    let targetRoll = this.lookBehind ? 0 : clamp(-car.yawRate * speedRatio * 0.024, -0.052, 0.052);

    if (this.modeIndex === 0) {
      const dist = this.lookBehind ? 6.8 : 6.7 + speedRatio * 1.4 + (car.boosting ? 0.65 : 0);
      const height = this.lookBehind ? 2.2 : 2.5 + speedRatio * 0.28;
      const latOffset = this.lookBehind ? 0 : clamp(-car.lateralSpeed * 0.08, -0.8, 0.8) + car.steerInput * 0.58;
      desiredPos.set(
        car.x - fx * dist * dir + rx * latOffset,
        car.y + height,
        car.z - fz * dist * dir + rz * latOffset
      );
      desiredLook.set(
        car.x + fx * (this.lookBehind ? -6.5 : 8.5 + speedRatio * 2.5) + rx * (this.lookBehind ? 0 : car.steerInput * 1.1),
        car.y + 1.04,
        car.z + fz * (this.lookBehind ? -6.5 : 8.5 + speedRatio * 2.5) + rz * (this.lookBehind ? 0 : car.steerInput * 1.1)
      );
      if (!this.lookBehind) {
        posRate = this.transitionTimer > 0 ? 7.5 : 10.5;
        lookRate = this.transitionTimer > 0 ? 9.5 : 14.5;
      }
    } else if (this.modeIndex === 1) {
      desiredPos.set(car.x + fx * (this.lookBehind ? -2.35 : 2.15), car.y + 0.66 + car.bounce * 0.6, car.z + fz * (this.lookBehind ? -2.35 : 2.15));
      desiredLook.set(car.x + fx * 28 * dir, car.y + 0.58, car.z + fz * 28 * dir);
      targetFov = 66 + speedRatio * 16 + highSpeedFrac * 7 + (car.boosting ? 7 : 0) + this.fovKick;
      targetRoll *= 0.65;
      posRate = this.transitionTimer > 0 ? 11.0 : 48.0;
      lookRate = this.transitionTimer > 0 ? 12.0 : 48.0;
    } else if (this.modeIndex === 2) {
      desiredPos.set(car.x + fx * (this.lookBehind ? -0.95 : 0.35), car.y + 1.24 + car.bounce * 0.6, car.z + fz * (this.lookBehind ? -0.95 : 0.35));
      desiredLook.set(car.x + fx * 28 * dir, car.y + 0.94, car.z + fz * 28 * dir);
      targetFov = 62 + speedRatio * 14 + highSpeedFrac * 6 + (car.boosting ? 6.5 : 0) + this.fovKick;
      posRate = this.transitionTimer > 0 ? 11.0 : 48.0;
      lookRate = this.transitionTimer > 0 ? 12.0 : 48.0;
    } else {
      desiredPos.set(
        car.x - fx * 0.16 - rx * 0.32,
        car.y + 1.09 + car.bounce * 0.7,
        car.z - fz * 0.16 - rz * 0.32
      );
      desiredLook.set(
        car.x + fx * 24 * dir + rx * (this.lookBehind ? 0 : car.steerInput * 1.6),
        car.y + 1.02 + car.pitch * 3.4,
        car.z + fz * 24 * dir + rz * (this.lookBehind ? 0 : car.steerInput * 1.6)
      );
      targetFov = 64 + speedRatio * 11 + highSpeedFrac * 5 + (car.boosting ? 6 : 0) + this.fovKick;
      posRate = this.transitionTimer > 0 ? 11.0 : 48.0;
      lookRate = this.transitionTimer > 0 ? 12.0 : 48.0;
    }

    // Spring-arm barrier & ground collision clamp so camera never clips outside track walls
    if (track && this.modeIndex === 0) {
      const camSample = track.sampleAtPosition(desiredPos.x, desiredPos.z, car.trackIndex);
      const maxCamLat = track.barrierOffset - 0.85;
      if (Math.abs(camSample.lateral) > maxCamLat) {
        const sgn = Math.sign(camSample.lateral);
        const excess = Math.abs(camSample.lateral) - maxCamLat;
        desiredPos.x -= camSample.right.x * sgn * excess;
        desiredPos.z -= camSample.right.z * sgn * excess;
      }
      desiredPos.y = Math.max(desiredPos.y, camSample.groundY + 0.55);
    }

    this.pos.x = damp(this.pos.x, desiredPos.x, posRate, dt);
    this.pos.y = damp(this.pos.y, desiredPos.y, posRate, dt);
    this.pos.z = damp(this.pos.z, desiredPos.z, posRate, dt);
    this.look.x = damp(this.look.x, desiredLook.x, lookRate, dt);
    this.look.y = damp(this.look.y, desiredLook.y, lookRate, dt);
    this.look.z = damp(this.look.z, desiredLook.z, lookRate, dt);
    this.roll = damp(this.roll, targetRoll, 7.5, dt);

    // Authored harmonic shake curves (NO raw random jitter alone!)
    this.impactTimer += dt;
    this.impactPulse = damp(this.impactPulse, 0, 8.5, dt);
    const impactWave = Math.sin(this.impactTimer * 44.0) * this.impactPulse;
    const curbWave =
      car.surface === 'curb' && car.speedKmh > 22
        ? Math.sin(this.shakePhase * 56.0) * 0.048
        : car.surface === 'mud' && car.speedKmh > 18
        ? Math.sin(this.shakePhase * 32.0) * 0.026
        : 0;
    const buffetWave =
      (highSpeedFrac * 0.022 + (car.boosting ? 0.02 : 0)) *
      (Math.sin(this.shakePhase * 28.0) * 0.65 + Math.cos(this.shakePhase * 41.0) * 0.35);

    // Smooth spring-damper recovery for directional collision impulse
    const impK = 78.0;
    const impC = 12.5;
    this.impulseVel.x += (-this.impulsePos.x * impK - this.impulseVel.x * impC) * dt;
    this.impulseVel.y += (-this.impulsePos.y * impK - this.impulseVel.y * impC) * dt;
    this.impulseVel.z += (-this.impulsePos.z * impK - this.impulseVel.z * impC) * dt;
    this.impulsePos.addScaledVector(this.impulseVel, dt);
    this.impulseRoll = damp(this.impulseRoll, 0, 9.5, dt);

    const sx = (impactWave * 0.55 + curbWave * 0.3 + buffetWave * 0.5) * this.shakeScale + this.impulsePos.x;
    const sy = (impactWave * 0.42 + curbWave + buffetWave * 0.7) * this.shakeScale + this.impulsePos.y;
    const sz = this.impulsePos.z;

    const totalRoll = this.roll + this.impulseRoll;
    this._up.set(Math.sin(totalRoll) * rx, Math.cos(totalRoll), Math.sin(totalRoll) * rz).normalize();
    this.camera.up.copy(this._up);
    this.camera.position.set(this.pos.x + sx, this.pos.y + sy, this.pos.z + sz);
    this.camera.lookAt(this.look);
    this.camera.fov = damp(this.camera.fov, targetFov, 7, dt);
    this.camera.updateProjectionMatrix();
  }
}
