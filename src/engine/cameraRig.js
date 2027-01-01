import * as THREE from 'three';
import { clamp, damp } from '../utils/math.js';

export const CAMERA_MODES = [
  { id: 'chase', label: 'CHASE' },
  { id: 'bumper', label: 'BUMPER' },
  { id: 'hood', label: 'HOOD' },
  { id: 'cockpit', label: 'COCKPIT' },
];

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.modeIndex = 0;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.orbitAngle = 0.65;
    this.shake = 0;
    this.shakeScale = 1.0; // adjustable 0.0 -> 1.5 from Graphics Settings
    this.lookBehind = false;
    this.fovKick = 0;
    this.roll = 0;
    this.transitionTimer = 0;
    this.initialized = false;
    this._up = new THREE.Vector3(0, 1, 0);
  }

  cycleMode() {
    this.modeIndex = (this.modeIndex + 1) % CAMERA_MODES.length;
    this.transitionTimer = 0.45; // smooth cross-mode camera glide!
    return CAMERA_MODES[this.modeIndex];
  }

  getModeName() {
    return CAMERA_MODES[this.modeIndex].label;
  }

  setShakeScale(scale) {
    this.shakeScale = clamp(scale, 0, 1.5);
  }

  setLookBehind(active) {
    this.lookBehind = !!active;
  }

  addFovKick(amount) {
    this.fovKick = Math.min(10, this.fovKick + amount);
  }

  addShake(amount) {
    this.shake = Math.min(0.45, this.shake + amount * this.shakeScale);
  }

  snapToCar(car) {
    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);
    this.pos.set(car.x - fx * 7.4, car.y + 3.1, car.z - fz * 7.4);
    this.look.set(car.x + fx * 6, car.y + 1.15, car.z + fz * 6);
    this.roll = 0;
    this.camera.position.copy(this.pos);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(this.look);
    this.initialized = true;
  }

  updateOrbit(dt, car, radius = 6.3, height = 2.05) {
    this.orbitAngle += dt * 0.22;
    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);
    const angle = car.yaw + this.orbitAngle;
    const breathR = Math.sin(this.orbitAngle * 1.1) * 0.45;
    const tx = car.x + Math.sin(angle) * (radius + breathR);
    const tz = car.z + Math.cos(angle) * (radius + breathR);
    const ty = car.y + height + Math.sin(this.orbitAngle * 1.35) * 0.34;

    this.pos.set(damp(this.pos.x, tx, 3.6, dt), damp(this.pos.y, ty, 3.6, dt), damp(this.pos.z, tz, 3.6, dt));
    this.look.set(
      damp(this.look.x, car.x + fx * 0.45, 5.5, dt),
      damp(this.look.y, car.y + 0.78, 5.5, dt),
      damp(this.look.z, car.z + fz * 0.45, 5.5, dt)
    );
    this.roll = damp(this.roll, 0, 5, dt);
    this.camera.up.set(0, 1, 0);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.look);
    this.camera.fov = damp(this.camera.fov, 45, 5, dt);
    this.camera.updateProjectionMatrix();
  }

  updateRace(dt, car) {
    if (!this.initialized) this.snapToCar(car);
    if (this.transitionTimer > 0) this.transitionTimer -= dt;

    const fx = Math.sin(car.yaw);
    const fz = Math.cos(car.yaw);
    const rx = -Math.cos(car.yaw);
    const rz = Math.sin(car.yaw);
    const dir = this.lookBehind ? -1 : 1; // flip camera rearward cleanly!
    const speedRatio = clamp(car.speedKmh / 310, 0, 1.15);

    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    let targetFov = 58 + speedRatio * 17 + (car.boosting ? 7.5 : 0) + this.fovKick;
    this.fovKick = damp(this.fovKick, 0, 7.5, dt);
    let posRate = this.lookBehind ? 28.0 : 10.0;
    let lookRate = this.lookBehind ? 28.0 : 14.5;
    let targetRoll = this.lookBehind ? 0 : clamp(-car.yawRate * speedRatio * 0.024, -0.052, 0.052);

    if (this.modeIndex === 0) {
      // Dynamic Chase Cam (or Front-Looking-Back Rear View when Look Behind active!)
      const dist = this.lookBehind ? 6.8 : 6.9 + speedRatio * 1.45 + (car.boosting ? 0.72 : 0);
      const height = this.lookBehind ? 2.2 : 2.6 + speedRatio * 0.28;
      const latOffset = this.lookBehind ? 0 : clamp(-car.lateralSpeed * 0.09, -0.9, 0.9) + car.steerInput * 0.62;
      desiredPos.set(
        car.x - fx * dist * dir + rx * latOffset,
        car.y + height,
        car.z - fz * dist * dir + rz * latOffset
      );
      desiredLook.set(
        car.x + fx * (this.lookBehind ? -6.5 : 8.5 + speedRatio * 2.5) + rx * (this.lookBehind ? 0 : car.steerInput * 1.15),
        car.y + 1.04,
        car.z + fz * (this.lookBehind ? -6.5 : 8.5 + speedRatio * 2.5) + rz * (this.lookBehind ? 0 : car.steerInput * 1.15)
      );
      if (!this.lookBehind) {
        posRate = this.transitionTimer > 0 ? 7.5 : 10.0;
        lookRate = this.transitionTimer > 0 ? 9.5 : 14.5;
      }
    } else if (this.modeIndex === 1) {
      // Low Bumper Cam
      desiredPos.set(car.x + fx * (this.lookBehind ? -2.35 : 2.15), car.y + 0.66 + car.bounce * 0.6, car.z + fz * (this.lookBehind ? -2.35 : 2.15));
      desiredLook.set(car.x + fx * 28 * dir, car.y + 0.58, car.z + fz * 28 * dir);
      targetFov = 66 + speedRatio * 18 + (car.boosting ? 8 : 0) + this.fovKick;
      targetRoll *= 0.65;
      posRate = this.transitionTimer > 0 ? 11.0 : 48.0;
      lookRate = this.transitionTimer > 0 ? 12.0 : 48.0;
    } else if (this.modeIndex === 2) {
      // Hood / Bonnet Cam (or rear-deck mirror cam when Look Behind active!)
      desiredPos.set(car.x + fx * (this.lookBehind ? -0.95 : 0.35), car.y + 1.24 + car.bounce * 0.6, car.z + fz * (this.lookBehind ? -0.95 : 0.35));
      desiredLook.set(car.x + fx * 28 * dir, car.y + 0.94, car.z + fz * 28 * dir);
      targetFov = 62 + speedRatio * 16 + (car.boosting ? 7 : 0) + this.fovKick;
      posRate = this.transitionTimer > 0 ? 11.0 : 48.0;
      lookRate = this.transitionTimer > 0 ? 12.0 : 48.0;
    } else {
      // Driver Cockpit Cam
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
      targetFov = 64 + speedRatio * 12 + (car.boosting ? 6 : 0) + this.fovKick;
      posRate = this.transitionTimer > 0 ? 11.0 : 48.0;
      lookRate = this.transitionTimer > 0 ? 12.0 : 48.0;
    }

    this.pos.x = damp(this.pos.x, desiredPos.x, posRate, dt);
    this.pos.y = damp(this.pos.y, desiredPos.y, posRate, dt);
    this.pos.z = damp(this.pos.z, desiredPos.z, posRate, dt);
    this.look.x = damp(this.look.x, desiredLook.x, lookRate, dt);
    this.look.y = damp(this.look.y, desiredLook.y, lookRate, dt);
    this.look.z = damp(this.look.z, desiredLook.z, lookRate, dt);
    this.roll = damp(this.roll, targetRoll, 7.5, dt);

    // Subtle micro-shake on curbs, rain-slicked boosts & impacts
    const roadVib =
      car.surface === 'curb' && car.speedKmh > 25 ? 0.045 :
      car.surface === 'gravel' || car.surface === 'grass' ? 0.032 :
      car.boosting ? 0.02 : 0;
    const totalShake = (this.shake + roadVib) * this.shakeScale;
    this.shake = damp(this.shake, 0, 9.5, dt);

    const sx = (Math.random() - 0.5) * totalShake;
    const sy = (Math.random() - 0.5) * totalShake;

    // Apply subtle horizon roll banking perpendicular to view direction
    this._up.set(Math.sin(this.roll) * rx, Math.cos(this.roll), Math.sin(this.roll) * rz).normalize();
    this.camera.up.copy(this._up);
    this.camera.position.set(this.pos.x + sx, this.pos.y + sy, this.pos.z);
    this.camera.lookAt(this.look);
    this.camera.fov = damp(this.camera.fov, targetFov, 7, dt);
    this.camera.updateProjectionMatrix();
  }
}
