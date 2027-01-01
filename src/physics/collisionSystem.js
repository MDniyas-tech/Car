import { clamp } from '../utils/math.js';

export const IMPACT_TYPES = {
  VEHICLE: 'vehicle',
  BUILDING: 'building',
  WALL: 'wall',
  STREET_OBJECT: 'street_object',
  ENVIRONMENT: 'environment',
};

const MATERIAL_DEBRIS = {
  vehicle: [0x141820, 0xd8dee6, 0xef4444, 0xf8fafc],
  wall: [0x64748b, 0x94a3b8, 0xcbd5e1, 0x334155],
  building: [0x78716c, 0xa8a29e, 0xd6d3d1, 0x334155],
  street_object: [0x334155, 0x94a3b8, 0xfacc15, 0xe2e8f0],
  environment: [0x785a3c, 0x9a6b43, 0x57534e, 0xb58a5e],
};

/**
 * Computes which cosmetic damage zone on a car faces an impact normal (outward from contact into car).
 */
export function classifyLocalHitZone(car, hitNx, hitNz) {
  const fx = Math.sin(car.yaw);
  const fz = Math.cos(car.yaw);
  const rx = -Math.cos(car.yaw);
  const rz = Math.sin(car.yaw);
  const dotF = hitNx * fx + hitNz * fz;
  const dotR = hitNx * rx + hitNz * rz;
  if (Math.abs(dotF) >= Math.abs(dotR)) {
    return dotF < 0 ? 'front' : 'rear';
  }
  return dotR < 0 ? 'right' : 'left';
}

export function classifySeverity(strength) {
  if (strength >= 0.78) return 'critical';
  if (strength >= 0.50) return 'heavy';
  if (strength >= 0.24) return 'medium';
  return 'light';
}

/**
 * Centralized AAA Collision & Impact System.
 * Keeps static track/street-object colliders lightweight & spatial,
 * resolves vehicle-vs-vehicle and vehicle-vs-world impacts with exact contact points,
 * material-specific particles/debris, per-zone cosmetic damage, audio, and cinematic camera response.
 */
export class CollisionSystem {
  constructor(track = null) {
    this.obstacles = []; // lightweight static circle colliders: { x, z, r, type, label, y }
    if (track) this.rebuildForTrack(track);
  }

  rebuildForTrack(track) {
    this.obstacles = [];
    if (!track || !track.points) return;

    // 1. Start/Finish Gantry steel pillars (heavy metallic street_object / building)
    const sp = track.points[track.startIndex];
    const sr = track.rights[track.startIndex];
    const spanHalf = track.barrierOffset + 1.0;
    [-1, 1].forEach((side) => {
      this.obstacles.push({
        x: sp.x + sr.x * side * spanHalf,
        z: sp.z + sr.z * side * spanHalf,
        y: sp.y,
        r: 0.95,
        type: IMPACT_TYPES.STREET_OBJECT,
        label: 'gantry_pillar',
      });
    });

    // 2. Floodlight poles & corner brake-board markers lining track edge (street_object)
    for (let i = 0; i < track.samples; i += 14) {
      const p = track.points[i];
      const r = track.rights[i];
      const side = (i / 14) % 2 === 0 ? 1 : -1;
      this.obstacles.push({
        x: p.x + r.x * side * (track.barrierOffset - 0.15),
        z: p.z + r.z * side * (track.barrierOffset - 0.15),
        y: p.y,
        r: 0.55,
        type: IMPACT_TYPES.STREET_OBJECT,
        label: 'streetlight',
      });
    }

    // 3. Pit-lane garage & grandstand structural faces along start straight (building)
    const st = track.tangents[track.startIndex];
    for (let off = -42; off <= 42; off += 14) {
      // Pit complex (right side)
      this.obstacles.push({
        x: sp.x + st.x * off + sr.x * (track.barrierOffset + 4.8),
        z: sp.z + st.z * off + sr.z * (track.barrierOffset + 4.8),
        y: sp.y,
        r: 3.2,
        type: IMPACT_TYPES.BUILDING,
        label: 'pit_building',
      });
      // Grandstand (left side)
      this.obstacles.push({
        x: sp.x + st.x * off - sr.x * (track.barrierOffset + 5.8),
        z: sp.z + st.z * off - sr.z * (track.barrierOffset + 5.8),
        y: sp.y,
        r: 3.6,
        type: IMPACT_TYPES.BUILDING,
        label: 'grandstand',
      });
    }

    // 4. Small trackside apex bollards / markers near tight corners (street_object)
    for (let i = 0; i < track.samples; i += 18) {
      if (Math.abs(track.curvatures[i]) > 0.0065) {
        const p = track.points[i];
        const r = track.rights[i];
        const out = track.curvatures[i] > 0 ? -1 : 1;
        this.obstacles.push({
          x: p.x + r.x * out * (track.barrierOffset - 1.1),
          z: p.z + r.z * out * (track.barrierOffset - 1.1),
          y: p.y,
          r: 0.42,
          type: IMPACT_TYPES.STREET_OBJECT,
          label: 'apex_bollard',
        });
      }
    }
  }

  /**
   * Resolves all vehicle-vs-vehicle and vehicle-vs-static-obstacle collisions.
   * Calls `onImpact(event)` with full contact metadata for VFX, audio, HUD, and camera.
   */
  resolve(cars, onImpact) {
    // 1. Vehicle-to-Vehicle collisions
    const minDist = 2.45;
    for (let i = 0; i < cars.length; i++) {
      for (let j = i + 1; j < cars.length; j++) {
        const a = cars[i];
        const b = cars[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const dist = Math.hypot(dx, dz);
        if (dist <= 0.001 || dist >= minDist) continue;

        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = (minDist - dist) * 0.52;
        a.x -= nx * overlap;
        a.z -= nz * overlap;
        b.x += nx * overlap;
        b.z += nz * overlap;

        const rvx = b.vx - a.vx;
        const rvz = b.vz - a.vz;
        const sepVel = rvx * nx + rvz * nz;
        if (sepVel >= 0) continue;

        const impactSpeed = -sepVel;
        const imp = impactSpeed * 0.72;
        a.vx -= nx * imp;
        a.vz -= nz * imp;
        b.vx += nx * imp;
        b.vz += nz * imp;

        // Off-center corner-clip torque/spin deflection
        const afx = Math.sin(a.yaw), afz = Math.cos(a.yaw);
        const bfx = Math.sin(b.yaw), bfz = Math.cos(b.yaw);
        const aLever = nx * afz - nz * afx;
        const bLever = -(nx * bfz - nz * bfx);
        a.yawRate += clamp(aLever * impactSpeed * 0.14, -2.4, 2.4);
        b.yawRate += clamp(bLever * impactSpeed * 0.14, -2.4, 2.4);

        const strength = clamp(impactSpeed / 20, 0.08, 1.0);
        a.applyImpactJolt(strength, -nx, -nz);
        b.applyImpactJolt(strength, nx, nz);

        if (imp > 1.5) {
          const cx = (a.x + b.x) * 0.5;
          const cz = (a.z + b.z) * 0.5;
          const zoneA = classifyLocalHitZone(a, -nx, -nz);
          const zoneB = classifyLocalHitZone(b, nx, nz);
          a.applyZoneDamage(zoneA, strength * 0.24);
          b.applyZoneDamage(zoneB, strength * 0.24);

          onImpact?.({
            type: IMPACT_TYPES.VEHICLE,
            severity: classifySeverity(strength),
            strength,
            x: cx,
            y: Math.max(a.y, b.y),
            z: cz,
            nx,
            nz,
            primaryCar: a.isPlayer ? a : b.isPlayer ? b : a,
            otherCar: a.isPlayer ? b : a,
            isPlayerInvolved: a.isPlayer || b.isPlayer,
            hitZone: a.isPlayer ? zoneA : zoneB,
            paintHex: a.isPlayer ? b.colorHex : a.colorHex,
            debrisPalette: MATERIAL_DEBRIS.vehicle,
          });
        }
      }
    }

    // 2. Vehicle-vs-Static Track/Street Obstacles (fast broad-phase radius check)
    const carRadius = 1.25;
    for (let c = 0; c < cars.length; c++) {
      const car = cars[c];
      for (let o = 0; o < this.obstacles.length; o++) {
        const obs = this.obstacles[o];
        const dx = car.x - obs.x;
        const dz = car.z - obs.z;
        const sumR = carRadius + obs.r;
        if (Math.abs(dx) > sumR || Math.abs(dz) > sumR) continue;
        const dist = Math.hypot(dx, dz);
        if (dist <= 0.001 || dist >= sumR) continue;

        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = sumR - dist;
        car.x += nx * overlap;
        car.z += nz * overlap;

        const vn = car.vx * nx + car.vz * nz;
        if (vn >= 0) continue;

        const impactSpeed = -vn;
        const restitution = obs.type === IMPACT_TYPES.BUILDING ? 0.25 : 0.38;
        car.vx -= nx * vn * (1 + restitution);
        car.vz -= nz * vn * (1 + restitution);
        car.vx *= 0.86;
        car.vz *= 0.86;

        const strength = clamp(impactSpeed / 18, 0.12, 1.0);
        car.applyImpactJolt(strength, nx, nz);

        if (impactSpeed > 1.8) {
          const cx = obs.x + nx * obs.r;
          const cz = obs.z + nz * obs.r;
          const zone = classifyLocalHitZone(car, nx, nz);
          car.applyZoneDamage(zone, strength * (obs.type === IMPACT_TYPES.BUILDING ? 0.28 : 0.2));

          onImpact?.({
            type: obs.type,
            severity: classifySeverity(strength),
            strength,
            x: cx,
            y: car.y,
            z: cz,
            nx,
            nz,
            primaryCar: car,
            isPlayerInvolved: car.isPlayer,
            hitZone: zone,
            label: obs.label,
            paintHex: car.colorHex,
            debrisPalette: MATERIAL_DEBRIS[obs.type] || MATERIAL_DEBRIS.wall,
          });
        }
      }
    }
  }
}

export { MATERIAL_DEBRIS };
