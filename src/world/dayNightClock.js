import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';

/**
 * Smooth 24-Hour Game Environment Clock & Continuous Day-to-Night Interpolator.
 * Keyframes: Midnight (0h) -> Dawn (6h) -> Midday (12h) -> Golden Hour (17.75h) -> Dusk (19.5h) -> Night (22h) -> Midnight (24h).
 * Computes continuous sun/moon vectors, sky palette, fog, exposure, moonlight & nightFactor (0..1)
 * with zero jarring pops!
 */

const KEYFRAMES = [
  { h: 0.0,  top: 0x03060f, mid: 0x081224, hor: 0x101d35, sun: 0x9ab8f0, hemiSky: 0x1c2c48, hemiGnd: 0x0c0f16, fog: 0x0a1324, fogD: 0.0017, sunI: 0.65, hemiI: 0.44, exp: 1.08, night: 1.0 },
  { h: 5.2,  top: 0x070d1f, mid: 0x1b223d, hor: 0x4b384c, sun: 0xffa878, hemiSky: 0x3b4266, hemiGnd: 0x18151d, fog: 0x2a2434, fogD: 0.0016, sunI: 0.72, hemiI: 0.48, exp: 1.02, night: 0.82 },
  { h: 6.8,  top: 0x1d4375, mid: 0x6280a6, hor: 0xf4ae78, sun: 0xffcc90, hemiSky: 0x9ac0e8, hemiGnd: 0x423a32, fog: 0xcf9f7d, fogD: 0.00145, sunI: 2.3, hemiI: 0.75, exp: 1.0, night: 0.25 },
  { h: 12.0, top: 0x1450a3, mid: 0x5aa0e6, hor: 0xd7ecff, sun: 0xfff8eb, hemiSky: 0xc2e2ff, hemiGnd: 0x4f5a44, fog: 0xc5dcf2, fogD: 0.00105, sunI: 3.35, hemiI: 0.94, exp: 0.96, night: 0.0 },
  { h: 17.75, top: 0x1d4375, mid: 0x6280a6, hor: 0xf2ad6c, sun: 0xffcf94, hemiSky: 0x9ac0e8, hemiGnd: 0x4b4236, fog: 0xd9a980, fogD: 0.00138, sunI: 2.85, hemiI: 0.84, exp: 1.02, night: 0.14 },
  { h: 19.6, top: 0x0b1730, mid: 0x242645, hor: 0x6e3a42, sun: 0xff8a5c, hemiSky: 0x463f66, hemiGnd: 0x1e1820, fog: 0x282132, fogD: 0.00155, sunI: 0.88, hemiI: 0.52, exp: 1.04, night: 0.74 },
  { h: 21.5, top: 0x040814, mid: 0x0a1428, hor: 0x14223d, sun: 0x9bb8f5, hemiSky: 0x203252, hemiGnd: 0x0e121a, fog: 0x0c1628, fogD: 0.00168, sunI: 0.68, hemiI: 0.46, exp: 1.08, night: 1.0 },
  { h: 24.0, top: 0x03060f, mid: 0x081224, hor: 0x101d35, sun: 0x9ab8f0, hemiSky: 0x1c2c48, hemiGnd: 0x0c0f16, fog: 0x0a1324, fogD: 0.0017, sunI: 0.65, hemiI: 0.44, exp: 1.08, night: 1.0 },
];

export class DayNightClock {
  constructor(initialHour = 17.75) {
    this.hour = initialHour; // 0..24
    this.autoAdvance = true;
    this.cycleDurationSec = 180; // 1 full day-night cycle every 3 minutes when Auto is ON

    this._cA = new THREE.Color();
    this._cB = new THREE.Color();
    this.sample = {
      top: new THREE.Color(),
      mid: new THREE.Color(),
      hor: new THREE.Color(),
      sun: new THREE.Color(),
      hemiSky: new THREE.Color(),
      hemiGnd: new THREE.Color(),
      fog: new THREE.Color(),
      fogDensity: 0.00138,
      sunIntensity: 2.85,
      hemiIntensity: 0.84,
      exposure: 1.02,
      nightFactor: 0.14,
      sunDir: new THREE.Vector3(0.6, 0.28, 0.7).normalize(),
      moonDir: new THREE.Vector3(-0.6, 0.35, -0.7).normalize(),
    };
    this._evaluate();
  }

  setHour(h) {
    this.hour = ((h % 24) + 24) % 24;
    this._evaluate();
    return this.sample;
  }

  setPreset(id) {
    if (id === 'golden') this.setHour(17.75);
    else if (id === 'midday') this.setHour(12.25);
    else if (id === 'night') this.setHour(22.5);
    return this.sample;
  }

  getFormattedTime() {
    const hh = Math.floor(this.hour) % 24;
    const mm = Math.floor((this.hour % 1) * 60);
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  getPhaseLabel() {
    const h = this.hour;
    if (h >= 20.5 || h < 5.0) return 'NIGHT';
    if (h >= 5.0 && h < 7.5) return 'DAWN';
    if (h >= 7.5 && h < 16.5) return 'DAY';
    if (h >= 16.5 && h < 19.0) return 'GOLDEN';
    return 'DUSK';
  }

  _lerpCol(out, hexA, hexB, t) {
    this._cA.setHex(hexA);
    this._cB.setHex(hexB);
    out.copy(this._cA).lerp(this._cB, t);
  }

  _evaluate() {
    let k0 = KEYFRAMES[0];
    let k1 = KEYFRAMES[1];
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (this.hour >= KEYFRAMES[i].h && this.hour <= KEYFRAMES[i + 1].h) {
        k0 = KEYFRAMES[i];
        k1 = KEYFRAMES[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, k1.h - k0.h);
    const t = clamp((this.hour - k0.h) / span, 0, 1);
    const st = t * t * (3 - 2 * t); // smoothstep

    const s = this.sample;
    this._lerpCol(s.top, k0.top, k1.top, st);
    this._lerpCol(s.mid, k0.mid, k1.mid, st);
    this._lerpCol(s.hor, k0.hor, k1.hor, st);
    this._lerpCol(s.sun, k0.sun, k1.sun, st);
    this._lerpCol(s.hemiSky, k0.hemiSky, k1.hemiSky, st);
    this._lerpCol(s.hemiGnd, k0.hemiGnd, k1.hemiGnd, st);
    this._lerpCol(s.fog, k0.fog, k1.fog, st);

    s.fogDensity = lerp(k0.fogD, k1.fogD, st);
    s.sunIntensity = lerp(k0.sunI, k1.sunI, st);
    s.hemiIntensity = lerp(k0.hemiI, k1.hemiI, st);
    s.exposure = lerp(k0.exp, k1.exp, st);
    s.nightFactor = lerp(k0.night, k1.night, st);

    // Smooth solar & lunar arcs across the sky dome
    const sunAngle = ((this.hour - 6.0) / 12.0) * Math.PI; // 0 at 6am, PI/2 noon, PI 6pm
    const sunElev = Math.sin(sunAngle) * 0.92;
    const sunAzim = Math.cos(sunAngle) * 0.95 + 0.35;
    s.sunDir.set(Math.sin(sunAzim), Math.max(0.14, sunElev), Math.cos(sunAzim)).normalize();

    const moonElev = Math.max(0.18, -Math.sin(sunAngle) * 0.62 + 0.25);
    const moonAzim = sunAzim + Math.PI;
    s.moonDir.set(Math.sin(moonAzim), moonElev, Math.cos(moonAzim)).normalize();

    // At night, key directional light tracks the moon smoothly
    if (s.nightFactor > 0.55) {
      s.activeKeyDir = s.moonDir;
    } else {
      s.activeKeyDir = s.sunDir;
    }
  }

  update(dt) {
    if (this.autoAdvance) {
      this.hour = (this.hour + (24 / this.cycleDurationSec) * dt) % 24;
      this._evaluate();
    }
    return this.sample;
  }
}
