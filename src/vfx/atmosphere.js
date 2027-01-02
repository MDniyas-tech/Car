import * as THREE from 'three';
import { WEATHER_PRESETS } from '../config/constants.js';
import { damp } from '../utils/math.js';
import { createGlowTexture, createSmokeTexture } from '../world/textures.js';

/**
 * Environmental Atmosphere, Particle Systems & Smooth Weather Transitions:
 * - Smooth crossfade across Clear / Overcast / Rain / Storm
 * - Slanted 3D high-speed rain streaks following camera
 * - Sunlit golden dust motes & pollen drifting through air
 * - Soft drifting mist wisps above the infield alpine lake
 * - Distant sheet-lightning flashes during Storm weather
 */
export class AtmosphereSystem {
  constructor(scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = !!isMobile;
    this.targetPreset = WEATHER_PRESETS.clear;
    this.state = {
      cloudCoverage: WEATHER_PRESETS.clear.cloudCoverage,
      cloudDarkness: WEATHER_PRESETS.clear.cloudDarkness,
      fogMult: WEATHER_PRESETS.clear.fogMult,
      sunMult: WEATHER_PRESETS.clear.sunMult,
      hemiMult: WEATHER_PRESETS.clear.hemiMult,
      wetness: WEATHER_PRESETS.clear.wetness,
      rainIntensity: WEATHER_PRESETS.clear.rainIntensity,
      dustIntensity: WEATHER_PRESETS.clear.dustIntensity,
      windSpeed: WEATHER_PRESETS.clear.windSpeed,
      lightning: WEATHER_PRESETS.clear.lightning,
      exposureOffset: WEATHER_PRESETS.clear.exposureOffset,
      gripMult: WEATHER_PRESETS.clear.gripMult,
      lightningFlash: 0,
    };

    this.lightningTimer = 4 + Math.random() * 5;
    this.time = 0;
    this.isDesert = false;

    this._buildRainSystem();
    this._buildDustMotes();
    this._buildSpeedStreaks();
    this._buildLakeMist();
  }

  _buildRainSystem() {
    this.rainCount = this.isMobile ? 400 : 750;
    const positions = new Float32Array(this.rainCount * 2 * 3);
    this.rainOffsets = new Float32Array(this.rainCount * 3);
    this.rainSpeeds = new Float32Array(this.rainCount);

    for (let i = 0; i < this.rainCount; i++) {
      this.rainOffsets[i * 3] = (Math.random() - 0.5) * 90;
      this.rainOffsets[i * 3 + 1] = Math.random() * 44;
      this.rainOffsets[i * 3 + 2] = (Math.random() - 0.5) * 90;
      this.rainSpeeds[i] = 38 + Math.random() * 18;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 0xaec8e6,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    this.rainLines = new THREE.LineSegments(geo, this.rainMat);
    this.rainLines.frustumCulled = false;
    this.scene.add(this.rainLines);
  }

  _buildDustMotes() {
    this.dustCount = this.isMobile ? 140 : 220;
    const positions = new Float32Array(this.dustCount * 3);
    this.dustBase = new Float32Array(this.dustCount * 3);
    for (let i = 0; i < this.dustCount; i++) {
      const rx = (Math.random() - 0.5) * 76;
      const ry = 0.4 + Math.random() * 11.5;
      const rz = (Math.random() - 0.5) * 76;
      this.dustBase[i * 3] = rx;
      this.dustBase[i * 3 + 1] = ry;
      this.dustBase[i * 3 + 2] = rz;
      positions[i * 3] = rx;
      positions[i * 3 + 1] = ry;
      positions[i * 3 + 2] = rz;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.dustMat = new THREE.PointsMaterial({
      map: createGlowTexture(),
      color: 0xffdfaa,
      size: 0.42,
      transparent: true,
      opacity: 0.28,
      alphaTest: 0.01,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dustPoints = new THREE.Points(geo, this.dustMat);
    this.dustPoints.frustumCulled = false;
    this.scene.add(this.dustPoints);
  }

  _buildSpeedStreaks() {
    // Aerodynamic airflow / slipstream dust streaks whipping past the car above ~115 km/h
    this.streakCount = 120;
    const pos = new Float32Array(this.streakCount * 2 * 3);
    this.streakOffsets = new Float32Array(this.streakCount * 3);
    for (let i = 0; i < this.streakCount; i++) {
      this.streakOffsets[i * 3] = (Math.random() - 0.5) * 44;
      this.streakOffsets[i * 3 + 1] = 0.5 + Math.random() * 10;
      this.streakOffsets[i * 3 + 2] = (Math.random() - 0.5) * 44;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.streakMat = new THREE.LineBasicMaterial({
      color: 0xe2f0ff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.speedStreaks = new THREE.LineSegments(geo, this.streakMat);
    this.speedStreaks.frustumCulled = false;
    this.scene.add(this.speedStreaks);
  }

  _buildLakeMist() {
    const tex = createSmokeTexture();
    this.mistSprites = [];
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: 0xdce8f2,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      const a = (i / 16) * Math.PI * 2;
      const r = 20 + Math.random() * 68;
      sp.position.set(42 + Math.cos(a) * r, 1.5 + Math.random() * 3.5, 15 + Math.sin(a) * r);
      const sc = 42 + Math.random() * 38;
      sp.scale.set(sc, sc * 0.34, 1);
      sp.userData.baseX = sp.position.x;
      sp.userData.phase = Math.random() * Math.PI * 2;
      this.scene.add(sp);
      this.mistSprites.push(sp);
    }
  }

  setNightMode(isNight) {
    this.isNightMode = isNight;
  }

  setDesertMode(isDesert) {
    this.isDesert = !!isDesert;
  }

  setWeather(weatherId) {
    this.targetPreset = WEATHER_PRESETS[weatherId] || WEATHER_PRESETS.clear;
  }

  update(dt, focusPos, carVelX = 0, carVelZ = 0) {
    this.time += dt;
    const t = this.targetPreset;
    const rate = 0.85; // ~3–4s buttery smooth real-time weather transition

    this.state.cloudCoverage = damp(this.state.cloudCoverage, t.cloudCoverage, rate, dt);
    this.state.cloudDarkness = damp(this.state.cloudDarkness, t.cloudDarkness, rate, dt);
    this.state.fogMult = damp(this.state.fogMult, t.fogMult, rate, dt);
    this.state.sunMult = damp(this.state.sunMult, t.sunMult, rate, dt);
    this.state.hemiMult = damp(this.state.hemiMult, t.hemiMult, rate, dt);
    this.state.wetness = damp(this.state.wetness, t.wetness, rate * 0.65, dt);
    this.state.rainIntensity = damp(this.state.rainIntensity, t.rainIntensity, rate, dt);
    this.state.dustIntensity = damp(this.state.dustIntensity, t.dustIntensity, rate, dt);
    this.state.windSpeed = damp(this.state.windSpeed, t.windSpeed, rate, dt);
    this.state.lightning = damp(this.state.lightning, t.lightning, rate, dt);
    this.state.exposureOffset = damp(this.state.exposureOffset, t.exposureOffset, rate, dt);
    this.state.gripMult = damp(this.state.gripMult, t.gripMult, rate * 0.65, dt);

    // Distant storm sheet lightning flash (controlled so it never whitewashes night fog)
    this.state.lightningFlash = damp(this.state.lightningFlash, 0, 8.5, dt);
    if (this.state.lightning > 0.35) {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningTimer = 4.2 + Math.random() * 7.0;
        this.state.lightningFlash = 0.38 + Math.random() * 0.22;
      }
    }

    // Update slanted 3D rain streaks around camera / player
    const ri = this.state.rainIntensity;
    this.rainMat.opacity = ri * 0.34;
    this.rainLines.visible = ri > 0.02;
    if (this.rainLines.visible) {
      const pos = this.rainLines.geometry.attributes.position;
      const windX = this.state.windSpeed * 2.2 - carVelX * 0.06;
      const windZ = -carVelZ * 0.06;
      const streakLen = 1.65 + ri * 1.1;

      for (let i = 0; i < this.rainCount; i++) {
        let ox = this.rainOffsets[i * 3];
        let oy = this.rainOffsets[i * 3 + 1];
        let oz = this.rainOffsets[i * 3 + 2];

        oy -= this.rainSpeeds[i] * dt;
        ox += windX * dt;
        oz += windZ * dt;

        if (oy < -2) {
          oy = 36 + Math.random() * 10;
          ox = (Math.random() - 0.5) * 90;
          oz = (Math.random() - 0.5) * 90;
        }
        this.rainOffsets[i * 3] = ox;
        this.rainOffsets[i * 3 + 1] = oy;
        this.rainOffsets[i * 3 + 2] = oz;

        const wx = focusPos.x + ox;
        const wy = focusPos.y + oy;
        const wz = focusPos.z + oz;
        const vi = i * 2;
        pos.setXYZ(vi, wx, wy, wz);
        pos.setXYZ(vi + 1, wx + windX * 0.04, wy - streakLen, wz + windZ * 0.04);
      }
      pos.needsUpdate = true;
    }

    // Update drifting sunlit dust motes, Sahara blowing sand, or night ambient bokeh embers
    const di = this.isDesert ? Math.max(0.95, this.state.dustIntensity) : this.state.dustIntensity;
    this.dustMat.color.setHex(this.isDesert ? 0xe6b576 : this.isNightMode ? 0x7dd3fc : 0xffdfaa);
    this.dustMat.size = this.isDesert ? 0.62 : 0.44;
    this.dustMat.opacity = this.isDesert ? di * 0.42 : this.isNightMode ? di * 0.16 : di * 0.28;
    this.dustPoints.visible = di > 0.04;
    if (this.dustPoints.visible) {
      const dPos = this.dustPoints.geometry.attributes.position;
      const windPush = this.isDesert ? 4.8 + this.state.windSpeed * 4.5 : 0.0;
      for (let i = 0; i < this.dustCount; i++) {
        const bx = this.dustBase[i * 3];
        const by = this.dustBase[i * 3 + 1];
        const bz = this.dustBase[i * 3 + 2];
        const sx = this.isDesert
          ? (((bx + this.time * windPush + 38) % 76) + 76) % 76 - 38
          : bx + Math.sin(this.time * 0.35 + i) * 2.2;
        const driftY = Math.cos(this.time * (this.isDesert ? 0.9 : 0.48) + i * 0.7) * (this.isDesert ? 0.45 : 0.85);
        dPos.setXYZ(i, focusPos.x + sx, focusPos.y + (this.isDesert ? by * 0.45 : by) + driftY, focusPos.z + bz);
      }
      dPos.needsUpdate = true;
    }

    // Update high-speed aerodynamic airflow / slipstream streaks whipping past camera
    const spdMs = Math.hypot(carVelX, carVelZ);
    const spdNorm = Math.max(0, Math.min(1, (spdMs - 30) / 56));
    this.speedStreaks.visible = spdNorm > 0.02;
    this.streakMat.color.setHex(this.isDesert ? 0xf2c98d : 0xdbeeff);
    this.streakMat.opacity = spdNorm * (this.isDesert ? 0.26 : 0.18);
    if (this.speedStreaks.visible) {
      const sPos = this.speedStreaks.geometry.attributes.position;
      const lenScale = 0.045 + spdNorm * 0.065;
      for (let i = 0; i < this.streakCount; i++) {
        let ox = this.streakOffsets[i * 3] - carVelX * dt * 0.65;
        let oy = this.streakOffsets[i * 3 + 1];
        let oz = this.streakOffsets[i * 3 + 2] - carVelZ * dt * 0.65;
        if (ox < -22) ox += 44; else if (ox > 22) ox -= 44;
        if (oz < -22) oz += 44; else if (oz > 22) oz -= 44;
        this.streakOffsets[i * 3] = ox;
        this.streakOffsets[i * 3 + 2] = oz;
        const wx = focusPos.x + ox;
        const wy = focusPos.y + oy;
        const wz = focusPos.z + oz;
        sPos.setXYZ(i * 2, wx, wy, wz);
        sPos.setXYZ(i * 2 + 1, wx - carVelX * lenScale, wy, wz - carVelZ * lenScale);
      }
      sPos.needsUpdate = true;
    }

    // Gently drift lake mist wisps (kept moody & translucent at night)
    const mistOp = this.isNightMode ? 0.045 : 0.08 + this.state.cloudDarkness * 0.08;
    for (let i = 0; i < this.mistSprites.length; i++) {
      const sp = this.mistSprites[i];
      sp.position.x = sp.userData.baseX + Math.sin(this.time * 0.08 + sp.userData.phase) * 14;
      sp.material.opacity = mistOp;
      sp.material.color.setHex(this.isNightMode ? 0x1e2c44 : 0xdce8f2);
    }

    return this.state;
  }
}
