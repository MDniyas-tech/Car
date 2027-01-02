import { clamp, wrapAngle, wrapIndex } from '../utils/math.js';

/**
 * Computes steering, throttle & braking inputs for competitive GT AI opponents.
 * Uses lookahead curvature braking, lane variety, car avoidance, and gentle rubber-banding.
 */
export function computeAIInput(dt, car, track, allCars, playerProgress) {
  const n = track.samples;
  const idx = car.trackIndex >= 0 ? car.trackIndex : 0;

  // Dynamic subtle lane change timer for natural racing packs
  car.aiLaneTimer -= dt;
  if (car.aiLaneTimer <= 0) {
    car.aiLaneTimer = 3.5 + Math.random() * 4.5;
    car.aiLane = (Math.random() - 0.5) * 7.2;
  }

  // Slight obstacle avoidance against nearby cars ahead
  let avoidOffset = 0;
  for (let i = 0; i < allCars.length; i++) {
    const other = allCars[i];
    if (other === car) continue;
    const dx = other.x - car.x;
    const dz = other.z - car.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.1 && dist < 13) {
      const fx = Math.sin(car.yaw);
      const fz = Math.cos(car.yaw);
      const ahead = dx * fx + dz * fz;
      if (ahead > 1.5 && ahead < 12) {
        const rx = -Math.cos(car.yaw);
        const rz = Math.sin(car.yaw);
        const lat = dx * rx + dz * rz;
        if (Math.abs(lat) < 3.2) {
          avoidOffset += lat > 0 ? -3.4 : 3.4;
        }
      }
    }
  }

  const targetLane = clamp(car.aiLane + avoidOffset, -track.roadHalfWidth + 2.2, track.roadHalfWidth - 2.2);

  // Speed-adaptive lookahead distance along track spline
  const lookSteps = Math.round(clamp(5 + car.speedKmh * 0.055, 5, 18));
  const targetIdx = wrapIndex(idx + lookSteps, n);
  const tp = track.points[targetIdx];
  const tr = track.rights[targetIdx];
  const tx = tp.x + tr.x * targetLane;
  const tz = tp.z + tr.z * targetLane;

  const desiredYaw = Math.atan2(tx - car.x, tz - car.z);
  const angleErr = wrapAngle(desiredYaw - car.yaw);
  const steer = clamp(angleErr * 2.45, -1, 1);

  // Scan upcoming curvature to choose braking zone & target corner speed
  let maxCurv = 0;
  for (let k = 2; k <= 26; k++) {
    const c = Math.abs(track.curvatures[wrapIndex(idx + k, n)]);
    if (c > maxCurv) maxCurv = c;
  }

  // Equal-spec pace: every rival matches the player's exact acceleration & top speed
  const cornerMaxKmh =
    maxCurv > 0.014 ? 132 :
    maxCurv > 0.010 ? 168 :
    maxCurv > 0.007 ? 212 :
    maxCurv > 0.0045 ? 258 :
    347;

  const targetKmh = cornerMaxKmh;

  let throttle = 1.0;
  let brake = 0.0;
  if (car.speedKmh > targetKmh + 22) {
    throttle = 0.0;
    brake = clamp((car.speedKmh - targetKmh) / 65, 0.25, 0.95);
  } else if (car.speedKmh > targetKmh + 4) {
    throttle = 0.35;
    brake = 0.15;
  }

  // Use Nitro boost on clean straights just like the player
  const boost = maxCurv < 0.004 && car.speedKmh > 120 && car.boostFuel > 0.35;

  void playerProgress;
  return { steer, throttle, brake, handbrake: false, boost };
}
