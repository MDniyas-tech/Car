import { clamp, damp, wrapAngle } from '../utils/math.js';

const GEAR_MAX_KMH = [0, 74, 118, 162, 206, 250, 294, 342];

export class Vehicle {
  constructor(id, name, model, isPlayer = false) {
    this.id = id;
    this.name = name;
    this.model = model;
    this.isPlayer = isPlayer;

    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.vx = 0;
    this.vz = 0;
    this.yaw = 0;
    this.yawRate = 0;

    this.forwardSpeed = 0; // m/s
    this.lateralSpeed = 0; // m/s
    this.speedKmh = 0;
    this.damageZones = { front: 0, rear: 0, left: 0, right: 0 };

    this.gear = 1;
    this.rpmNorm = 0.14;
    this.shiftCutTimer = 0;
    this.flameTimer = 0;

    this.steerInput = 0;
    this.visualSteer = 0;
    this.damage = 0;
    this.hitFlickerTimer = 0;
    this.throttle = 0;
    this.braking = 0;
    this.handbrake = false;
    this.boosting = false;
    this.boostFuel = 1.0;
    this.slipstreaming = false;

    this.brakeHeat = 0;
    this.tireSlip = 0;
    this.pitch = 0;
    this.pitchVel = 0;
    this.roll = 0;
    this.rollVel = 0;
    this.bounce = 0;
    this.bounceVel = 0;
    this.slopePitch = 0;
    this.prevSpeed = 0;
    this.wheelbase = 2.70; // real GT3 wheelbase (front z=+1.38, rear z=-1.32)
    this.maxSpeedMs = 89.0; // ~320 km/h speed limit (347 km/h w/ DRS boost)
    this.surface = 'asphalt';
    this.wrongWay = false;

    // Race tracking
    this.trackIndex = -1;
    this.progressNorm = 0;
    this.prevProgressNorm = 0;
    this.lap = 1;
    this.totalProgress = 0;
    this.lapStartTime = 0;
    this.currentLapTime = 0;
    this.bestLapTime = Infinity;
    this.finished = false;
    this.finishTime = 0;
    this.topSpeedKmh = 0;

    this.aiSkill = 1.0;
    this.aiLane = 0;
    this.aiLaneTimer = 0;
    this.colorHex = 0xff4a2e;
    this.skidCooldown = 0;
    this.smokeCooldown = 0;
    this.damage = 0;
    this.damageZones = { front: 0, rear: 0, left: 0, right: 0 };
    this.hitFlickerTimer = 0;
    this.engineSmokeCooldown = 0;
    this.onWallImpact = null;
  }

  applyZoneDamage(zone = 'front', amount = 0.1) {
    const a = clamp(amount, 0, 1);
    if (this.damageZones[zone] !== undefined) {
      this.damageZones[zone] = Math.min(1.0, this.damageZones[zone] + a);
    }
    this.damage = Math.min(1.0, this.damage + a * 0.65);
    this.hitFlickerTimer = Math.max(this.hitFlickerTimer, 0.22 + a * 0.65);
  }

  reset(pose) {
    this.x = pose.x;
    this.y = pose.y;
    this.z = pose.z;
    this.yaw = pose.yaw;
    this.vx = 0;
    this.vz = 0;
    this.yawRate = 0;
    this.forwardSpeed = 0;
    this.lateralSpeed = 0;
    this.speedKmh = 0;
    this.damageZones = { front: 0, rear: 0, left: 0, right: 0 };
    this.gear = 1;
    this.rpmNorm = 0.14;
    this.shiftCutTimer = 0;
    this.flameTimer = 0;
    this.steerInput = 0;
    this.visualSteer = 0;
    this.damage = 0;
    this.hitFlickerTimer = 0;
    this.throttle = 0;
    this.braking = 0;
    this.boosting = false;
    this.boostFuel = 1.0;
    this.slipstreaming = false;
    this.brakeHeat = 0;
    this.tireSlip = 0;
    this.pitch = 0;
    this.pitchVel = 0;
    this.roll = 0;
    this.rollVel = 0;
    this.bounce = 0;
    this.bounceVel = 0;
    this.slopePitch = 0;
    this.prevSpeed = 0;
    this.wheelbase = 2.70; // real GT3 wheelbase (front z=+1.38, rear z=-1.32)
    this.maxSpeedMs = 89.0; // ~320 km/h speed limit (347 km/h w/ DRS boost)
    this.surface = 'asphalt';
    this.wrongWay = false;
    this.trackIndex = pose.index ?? -1;
    this.progressNorm = 0.99;
    this.prevProgressNorm = 0.99;
    this.lap = 0; // becomes 1 immediately when crossing start line 10m ahead
    this.totalProgress = -0.02 + ((pose.index ?? 0) % 100) * 0.0001;
    this.lapStartTime = 0;
    this.currentLapTime = 0;
    this.bestLapTime = Infinity;
    this.finished = false;
    this.finishTime = 0;
    this.topSpeedKmh = 0;

    this.syncTransform();
  }

  step(dt, input, track, vfx, audio, canMove = true, raceTime = 0, weather = null) {
    const sample = track.sampleAtPosition(this.x, this.z, this.trackIndex);
    this.trackIndex = sample.index;
    this.surface = sample.surface;

    // Local basis vectors (car faces +Z at yaw=0; right = forward x up)
    const fx = Math.sin(this.yaw);
    const fz = Math.cos(this.yaw);
    const rx = -Math.cos(this.yaw);
    const rz = Math.sin(this.yaw);

    // Decompose current world velocity
    let vf = this.vx * fx + this.vz * fz;
    let vl = this.vx * rx + this.vz * rz;

    this.throttle = canMove ? clamp(input.throttle, 0, 1) : 0;
    this.braking = canMove ? clamp(input.brake, 0, 1) : 0;
    this.handbrake = canMove && !!input.handbrake;
    this.drifting = false;

    // Speed-sensitive smooth steering transitions (prevents twitchy high-speed snapping)
    const speedNorm = clamp(Math.abs(vf) / 88, 0, 1);
    const maxSteerAngle = clamp(0.46 - speedNorm * 0.34, 0.115, 0.46); // ~26 deg low speed -> ~6.6 deg at 320 km/h
    const steerInRate = 6.2 - speedNorm * 1.4;
    const steerReturnRate = 9.5;
    const steerRate = Math.abs(input.steer) > 0.01 ? steerInRate : steerReturnRate;
    this.steerInput = damp(this.steerInput, clamp(input.steer, -1, 1), steerRate, dt);
    this.visualSteer = this.steerInput * maxSteerAngle;

    // Handle pre-race engine revving cleanly
    if (!canMove) {
      const rev = clamp(input.throttle || 0, 0, 1);
      this.rpmNorm = damp(this.rpmNorm, 0.16 + rev * 0.72, 9, dt);
      this.y = sample.groundY;
      this.pitch = damp(this.pitch, -rev * 0.014, 12, dt);
      this.syncTransform();
      this.model.updateVisuals(dt, this);
      return sample;
    }

    // Surface grip & drag multipliers (scaled subtly by live weather wetness)
    const weatherGrip = weather?.gripMult ?? 1.0;
    const wetness = weather?.wetness ?? 0.0;
    let gripMult = 1.0 * weatherGrip;
    let rollDrag = 0.085;
    if (this.surface === 'mud') {
      gripMult = 0.72 * weatherGrip; // thrilling controllable rally-mud power-slides!
      rollDrag = 0.24;
    } else if (this.surface === 'curb') {
      gripMult = 0.94 * weatherGrip;
      rollDrag = 0.12;
    } else if (this.surface === 'gravel') {
      gripMult = 0.52;
      rollDrag = 1.35;
    } else if (this.surface === 'grass') {
      gripMult = 0.58;
      rollDrag = 0.92;
    }

    // Boost / DRS system
    const wantsBoost = !!input.boost && this.boostFuel > 0.04 && vf > 10 && this.throttle > 0.2;
    this.boosting = wantsBoost;
    if (this.boosting) {
      this.boostFuel = Math.max(0, this.boostFuel - dt * 0.26);
    } else {
      const driftBonus = this.handbrake && Math.abs(this.steerInput) > 0.12 && vf > 12 ? 0.13 : 0;
      const recharge = 0.032 + (this.braking > 0.3 && Math.abs(vf) > 22 ? 0.095 : 0) + (this.slipstreaming ? 0.075 : 0) + driftBonus;
      this.boostFuel = Math.min(1.0, this.boostFuel + dt * recharge);
    }

    // Shift cut pause for crisp sequential gearbox feel
    if (this.shiftCutTimer > 0) this.shiftCutTimer -= dt;
    if (this.flameTimer > 0) this.flameTimer -= dt;

    // 7-speed GT acceleration curve
    const absKmh = Math.abs(vf * 3.6);
    const speedFactor = clamp(1 - absKmh / 355, 0.22, 1.0);
    const skillMult = this.isPlayer ? 1.0 : this.aiSkill;
    const baseAccel = 26.8 * speedFactor * skillMult; // ~0-100 km/h in ~2.8s!
    const boostAccel = this.boosting ? 11.5 : 0;
    const slipBonus = this.slipstreaming ? 4.2 : 0;

    let longAccel = 0;
    if (this.throttle > 0 && vf >= -2) {
      const cut = this.shiftCutTimer > 0 ? 0.25 : 1.0;
      longAccel += this.throttle * (baseAccel + boostAccel + slipBonus) * cut;
    } else if (this.throttle > 0 && vf < -2) {
      longAccel += this.throttle * 34; // brake from reverse
    }

    if (this.braking > 0) {
      if (vf > 1.5) {
        longAccel -= this.braking * 38.5 * gripMult; // strong carbon-ceramic braking
      } else {
        longAccel -= this.braking * 14.5; // reverse gear
      }
    }

    // Controllable Space-bar drifting when turning (responds instantly even on high-speed corners!)
    const activeDrift = this.handbrake && (Math.abs(input.steer) > 0.05 || Math.abs(this.steerInput) > 0.08) && vf > 8.0;
    this.drifting = activeDrift;

    if (this.handbrake && Math.abs(vf) > 3) {
      // Preserve drift momentum smoothly on throttle; firmer handbrake drag off-throttle
      const hbDrag = activeDrift ? (this.throttle > 0.25 ? 2.8 : 9.0) : 16.5;
      longAccel -= Math.sign(vf) * hbDrag;
    }

    // Aerodynamic quadratic drag (tuned so max speed ~322 km/h, ~345 km/h w/ boost)
    const dragCoeff = this.boosting ? 0.00205 : 0.00248;
    const aeroDrag = vf * Math.abs(vf) * dragCoeff;
    const linearDrag = vf * rollDrag;
    longAccel -= aeroDrag + linearDrag;

    // Smooth progressive braking/acceleration clamp with realistic speed limits
    vf += longAccel * dt;
    const speedCap = this.boosting ? 96.5 : this.maxSpeedMs; // ~320 km/h normal, ~347 km/h DRS
    vf = clamp(vf, -16.5, speedCap);

    // Kinematic Bicycle-Model Turning Radius + dedicated responsive Space-bar drift arc!
    const steerAngleRad = this.visualSteer;
    const tanSteer = Math.tan(steerAngleRad);
    const lowSpeedFade = clamp(Math.abs(vf) / 1.2, 0, 1);
    const downforce = 1 + (vf * vf) * 0.00022;
    let targetYawRate = (vf / this.wheelbase) * tanSteer * lowSpeedFade;

    if (activeDrift) {
      // Direct, tight drift turning authority so holding Space + A/D carves sharply around hairpins!
      const steerDir = Math.abs(input.steer) > 0.05 ? clamp(input.steer, -1, 1) : this.steerInput;
      const driftTurnRate = (1.18 + (1 - speedNorm) * 0.92) * clamp(vf / 16, 0.45, 1.0);
      targetYawRate = clamp(steerDir * driftTurnRate * Math.max(0.88, gripMult), -2.25, 2.25);
    } else {
      const maxLatAccel = (this.handbrake ? 14.0 : 18.5) * gripMult * downforce;
      if (Math.abs(vf) > 6.0) {
        const maxYaw = Math.min(1.85, maxLatAccel / Math.abs(vf));
        targetYawRate = clamp(targetYawRate, -maxYaw, maxYaw);
      }
    }
    this.yawRate = damp(this.yawRate, targetYawRate, activeDrift ? 9.5 : this.handbrake ? 7.5 : 14.0, dt);
    this.yaw = wrapAngle(this.yaw + this.yawRate * dt);

    // High lateral grip normally; authentic rear-outward slip angle while drifting!
    if (activeDrift) {
      // Since +right = (-cos(yaw), sin(yaw)), turning LEFT (+yaw) swings velocity lag to +right (+vl)!
      const driftSlideTarget = Math.sign(this.yawRate || this.steerInput) * clamp(vf * 0.30, 3.2, 12.5);
      vl = damp(vl, driftSlideTarget, 4.2, dt);
    } else {
      const latGrip = (this.handbrake ? 5.2 : 20.5) * gripMult * downforce;
      vl = damp(vl, 0, latGrip, dt);
      if (!this.handbrake && this.surface === 'asphalt' && Math.abs(vl) < 0.35) {
        vl = 0; // dead-zone lock eliminates micro sideways drift on straights
      }
    }

    // Reconstruct world velocity from updated heading
    const nfx = Math.sin(this.yaw);
    const nfz = Math.cos(this.yaw);
    const nrx = -Math.cos(this.yaw);
    const nrz = Math.sin(this.yaw);

    this.vx = nfx * vf + nrx * vl;
    this.vz = nfz * vf + nrz * vl;
    this.forwardSpeed = vf;
    this.lateralSpeed = vl;
    this.speedKmh = Math.abs(vf) * 3.6;

    if (this.speedKmh > this.topSpeedKmh) this.topSpeedKmh = this.speedKmh;

    // Move vehicle
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    // Keep smoothly inside track guardrails with realistic impact jolt, sparks & dust
    const afterSample = track.sampleAtPosition(this.x, this.z, this.trackIndex);
    const maxLat = track.barrierOffset - 1.38;
    if (Math.abs(afterSample.lateral) > maxLat) {
      const sign = Math.sign(afterSample.lateral);
      const excess = Math.abs(afterSample.lateral) - maxLat;
      this.x -= afterSample.right.x * sign * excess;
      this.z -= afterSample.right.z * sign * excess;

      const vn = this.vx * afterSample.right.x * sign + this.vz * afterSample.right.z * sign;
      if (vn > 0) {
        this.vx -= afterSample.right.x * sign * vn * 1.28;
        this.vz -= afterSample.right.z * sign * vn * 1.28;
        this.vx *= 0.88;
        this.vz *= 0.88;

        const impactStrength = clamp(vn / 18, 0.15, 1.0);
        this.applyImpactJolt(impactStrength, -afterSample.right.x * sign, -afterSample.right.z * sign);
        if (vn > 2.2) {
          const hitNx = -afterSample.right.x * sign;
          const hitNz = -afterSample.right.z * sign;
          const hitZone = sign > 0 ? 'left' : 'right';
          this.applyZoneDamage(hitZone, impactStrength * 0.2);
          const wallType = track?.isMud ? 'environment' : 'wall';
          if (vfx) {
            const wx = this.x + afterSample.right.x * sign * 0.9;
            const wz = this.z + afterSample.right.z * sign * 0.9;
            const pal = wallType === 'environment' ? [0x785a3c, 0x9a6b43, 0xb58a5e] : [0x64748b, 0x94a3b8, 0xcbd5e1];
            vfx.emitImpactBurst(wx, afterSample.groundY, wz, hitNx, hitNz, impactStrength, this.colorHex, pal, wallType);
          }
          if (this.isPlayer) {
            if (audio) audio.playImpact(impactStrength, wallType);
            if (this.onWallImpact) this.onWallImpact(impactStrength, hitNx, hitNz, wallType, hitZone);
          }
        }
      }
      this.forwardSpeed = this.vx * nfx + this.vz * nfz;
    }

    // Track elevation matching
    this.y = damp(this.y, afterSample.groundY, 24, dt);

    // Automatic 7-speed sequential gear shifting + shift pops
    const prevGear = this.gear;
    let newGear = 1;
    if (vf < -1) {
      newGear = 0; // Reverse
    } else {
      for (let g = 1; g < GEAR_MAX_KMH.length; g++) {
        if (this.speedKmh <= GEAR_MAX_KMH[g]) {
          newGear = g;
          break;
        }
        newGear = 7;
      }
    }
    if (newGear !== prevGear) {
      if (newGear > prevGear && newGear >= 2) {
        this.shiftCutTimer = 0.085;
        this.flameTimer = 0.14;
        if (this.isPlayer && audio) audio.playShiftPop();
      }
      this.gear = newGear;
    }

    if (this.gear === 0) {
      this.rpmNorm = clamp(0.2 + this.speedKmh / 65, 0.2, 0.95);
    } else {
      const low = this.gear === 1 ? 0 : GEAR_MAX_KMH[this.gear - 1] * 0.62;
      const high = GEAR_MAX_KMH[this.gear];
      this.rpmNorm = clamp((this.speedKmh - low) / Math.max(high - low, 1), 0.15, 1.0);
    }

    // Tire slip & glowing brake rotors
    const slipRaw = Math.abs(vl) / Math.max(8, Math.abs(vf) * 0.55) + (this.handbrake && Math.abs(vf) > 6 ? 0.6 : 0);
    this.tireSlip = damp(this.tireSlip, clamp(slipRaw, 0, 1.4), 10, dt);

    const brakeLoad = this.braking > 0.2 && this.speedKmh > 55 ? this.braking * clamp(this.speedKmh / 200, 0.2, 1.2) : 0;
    this.brakeHeat = damp(this.brakeHeat, brakeLoad, brakeLoad > 0 ? 3.8 : 0.75, dt);

    // True 2nd-order Spring-Damper Suspension (squat, dive, roll & bump compression)
    const dv = (vf - this.prevSpeed) / Math.max(dt, 0.008);
    this.prevSpeed = vf;
    const targetPitch = clamp(-dv * 0.00145, -0.042, 0.036);
    const targetRoll = clamp(this.yawRate * vf * 0.00155, -0.056, 0.056);

    const kPitch = 68.0;
    const cPitch = 11.8;
    this.pitchVel += ((targetPitch - this.pitch) * kPitch - this.pitchVel * cPitch) * dt;
    this.pitch += this.pitchVel * dt;

    const kRoll = 62.0;
    const cRoll = 11.2;
    this.rollVel += ((targetRoll - this.roll) * kRoll - this.rollVel * cRoll) * dt;
    this.roll += this.rollVel * dt;

    const bumpTarget =
      this.surface === 'curb' && this.speedKmh > 20
        ? Math.sin(raceTime * 46) * 0.036
        : this.surface === 'mud' && this.speedKmh > 12
        ? (Math.sin(raceTime * 29) * 0.024 + (Math.random() - 0.5) * 0.026) * clamp(this.speedKmh / 90, 0.2, 1)
        : this.surface === 'gravel' || this.surface === 'grass'
        ? (Math.random() - 0.5) * 0.032 * clamp(this.speedKmh / 60, 0, 1)
        : 0;
    this.bounceVel += ((bumpTarget - this.bounce) * 185.0 - this.bounceVel * 19.5) * dt;
    this.bounce += this.bounceVel * dt;

    // Emit realistic skid marks, turbulent tire smoke (launch wheelspin, drifts, hard braking) & gravel/water plumes!
    this.skidCooldown -= dt;
    this.smokeCooldown -= dt;
    const rearOffset = -1.32;
    const trackHalf = 0.94;
    const launchWheelspin = this.throttle > 0.78 && this.gear === 1 && this.speedKmh > 6 && this.speedKmh < 68 && this.surface === 'asphalt';
    const hardSlide = this.drifting || this.tireSlip > 0.28 || (this.braking > 0.7 && this.speedKmh > 85) || this.handbrake && this.speedKmh > 18;

    if (vfx && (hardSlide || launchWheelspin) && this.surface !== 'grass') {
      if (this.skidCooldown <= 0 && this.surface === 'asphalt') {
        this.skidCooldown = 0.028;
        [-trackHalf, trackHalf].forEach((tx) => {
          vfx.addSkidMark(
            this.x + nfx * rearOffset + nrx * tx,
            this.y,
            this.z + nfz * rearOffset + nrz * tx,
            this.yaw,
            clamp(this.speedKmh * 0.016, 0.65, 1.8)
          );
        });
      }
      if (this.smokeCooldown <= 0) {
        this.smokeCooldown = launchWheelspin ? 0.036 : 0.038;
        const smokeOp = launchWheelspin ? 0.42 : this.handbrake ? 0.48 : 0.36;
        const smokeCol = launchWheelspin ? 0xf1f5f9 : 0xe4e8ef;
        [-trackHalf, trackHalf].forEach((tx) => {
          vfx.emitSmoke(
            this.x + nfx * rearOffset + nrx * tx,
            this.y,
            this.z + nfz * rearOffset + nrz * tx,
            smokeCol,
            0.92,
            smokeOp,
            1.15,
            this.vx * 0.35,
            this.vz * 0.35
          );
        });
      }
    } else if (vfx && this.surface === 'mud' && this.speedKmh > 14) {
      // Rich dark wet mud rooster-tail splatter & billowing dirt haze behind both rear tires!
      if (this.smokeCooldown <= 0) {
        this.smokeCooldown = 0.038;
        [-trackHalf, trackHalf].forEach((tx) => {
          vfx.addSkidMark(
            this.x + nfx * rearOffset + nrx * tx,
            this.y,
            this.z + nfz * rearOffset + nrz * tx,
            this.yaw,
            clamp(this.speedKmh * 0.018, 0.7, 2.0)
          );
          const mudPlumeCol = track?.isDesert
            ? (Math.random() > 0.42 ? 0xa46234 : 0xd09a64)
            : (Math.random() > 0.4 ? 0x5c422c : 0x7c5c3e);
          vfx.emitSmoke(
            this.x + nfx * (rearOffset - 0.45) + nrx * tx,
            this.y + 0.14,
            this.z + nfz * (rearOffset - 0.45) + nrz * tx,
            mudPlumeCol,
            1.15 + (this.speedKmh / 240) * 0.75,
            track?.isDesert ? 0.54 : 0.48,
            1.15,
            this.vx * 0.28,
            this.vz * 0.28
          );
        });
      }
    } else if (vfx && (this.surface === 'gravel' || this.surface === 'grass') && this.speedKmh > 18) {
      if (this.smokeCooldown <= 0) {
        this.smokeCooldown = 0.05;
        const dustCol = this.surface === 'gravel' ? 0xb5a489 : 0x6f7f5a;
        [-trackHalf, trackHalf].forEach((tx) => {
          vfx.emitSmoke(
            this.x + nfx * rearOffset + nrx * tx,
            this.y,
            this.z + nfz * rearOffset + nrz * tx,
            dustCol,
            1.22,
            0.44,
            1.05,
            this.vx * 0.25,
            this.vz * 0.25
          );
        });
      }
    } else if (vfx && wetness > 0.52 && this.surface === 'asphalt' && this.speedKmh > 75) {
      // Realistic wet-weather tire rooster-tail spray plumes!
      if (this.smokeCooldown <= 0) {
        this.smokeCooldown = 0.044;
        [-trackHalf, trackHalf].forEach((tx) => {
          vfx.emitSmoke(
            this.x + nfx * (rearOffset - 0.5) + nrx * tx,
            this.y + 0.18,
            this.z + nfz * (rearOffset - 0.5) + nrz * tx,
            0xcfe3f7,
            1.05 + (this.speedKmh / 300) * 0.65,
            0.28 * wetness,
            0.68,
            this.vx * 0.2,
            this.vz * 0.2
          );
        });
      }
    }

    // Wrong way detection
    const headingDot = nfx * afterSample.tangent.x + nfz * afterSample.tangent.z;
    this.wrongWay = headingDot < -0.35 && this.speedKmh > 12;

    // Lap counting & continuous race progress
    this.prevProgressNorm = this.progressNorm;
    this.progressNorm = afterSample.progressNorm;
    const delta = this.progressNorm - this.prevProgressNorm;
    if (delta < -0.65) {
      // Crossed start/finish forward!
      this.lap += 1;
      if (this.lap >= 2 && this.lapStartTime > 0) {
        const lapTime = raceTime - this.lapStartTime;
        if (lapTime > 8 && lapTime < this.bestLapTime) {
          this.bestLapTime = lapTime;
        }
      }
      this.lapStartTime = raceTime;
      this.onCrossedLine = true;
    } else if (delta > 0.65) {
      // Crossed backwards
      this.lap -= 1;
      this.onCrossedLine = false;
    } else {
      this.onCrossedLine = false;
    }

    this.currentLapTime = this.lap >= 1 ? Math.max(0, raceTime - this.lapStartTime) : 0;
    this.totalProgress = Math.max(-0.1, this.lap - 1 + this.progressNorm);

    // Sync 3D model transform & slope alignment
    if (this.hitFlickerTimer > 0) this.hitFlickerTimer = Math.max(0, this.hitFlickerTimer - dt);

    // Persistent damaged radiator steam / charred engine smoke curling off the hood!
    if (vfx && this.damage > 0.38) {
      this.engineSmokeCooldown -= dt;
      if (this.engineSmokeCooldown <= 0) {
        this.engineSmokeCooldown = this.damage > 0.7 ? 0.085 : 0.14;
        const hx = this.x + nfx * 1.45;
        const hz = this.z + nfz * 1.45;
        const col = this.damage > 0.7 ? (Math.random() > 0.35 ? 0x3a3f47 : 0x8b929d) : 0xdbe2ea;
        vfx.emitSmoke(hx, this.y + 0.68, hz, col, 0.45 + this.damage * 0.55, 0.24 + this.damage * 0.22, 0.95, this.vx * 0.18, this.vz * 0.18);
        if (this.damage > 0.75 && Math.random() < 0.35) {
          vfx.emitSparks(hx, this.y + 0.55, hz, 3, -nfx * 0.5, -nfz * 0.5);
        }
      }
    }

    this.syncTransform(afterSample.tangent);
    this.model.updateVisuals(dt, this);
    return afterSample;
  }

  applyImpactJolt(strength, normalX, normalZ) {
    const s = clamp(strength, 0.1, 1.0);
    const fx = Math.sin(this.yaw);
    const fz = Math.cos(this.yaw);
    const rx = -Math.cos(this.yaw);
    const rz = Math.sin(this.yaw);
    const localFront = normalX * fx + normalZ * fz;
    const localSide = normalX * rx + normalZ * rz;
    // Physically jolt the spring-damper chassis suspension away from impact!
    this.pitchVel += -localFront * s * 0.95;
    this.rollVel += localSide * s * 1.15;
    this.bounceVel += s * 0.48;
  }

  syncTransform(tangent = null) {
    this.model.root.position.set(this.x, this.y, this.z);
    this.model.root.rotation.order = 'YXZ';
    this.model.root.rotation.y = this.yaw;
    if (tangent) {
      const rawSlope = -Math.asin(clamp(tangent.y, -0.35, 0.35));
      const align = Math.sin(this.yaw) * tangent.x + Math.cos(this.yaw) * tangent.z;
      const targetSlope = rawSlope * align;
      // Smoothly transition pitch across hill crests & dips (prevents sudden orientation snaps)
      this.slopePitch = this.slopePitch + (targetSlope - this.slopePitch) * 0.22;
      this.model.root.rotation.x = this.slopePitch;
    }
  }
}
