/**
 * Synthesized Web Audio GT Racing Sound Engine.
 * Zero external audio files — produces rich multi-harmonic V10 exhaust note,
 * turbo whine, shift pops, tire screech, curb rumble, wind rush, impacts & F1 start tones.
 */
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.masterVolume = 0.42;
    this.initialized = false;
    this.noiseBuffer = null;

    this.engineGain = null;
    this.engineFilter = null;
    this.osc1 = null;
    this.osc2 = null;
    this.osc3 = null;
    this.subOsc = null;
    this.turboOsc = null;
    this.turboGain = null;

    this.screechGain = null;
    this.screechFilter = null;
    this.windGain = null;
    this.windFilter = null;
    this.gravelGain = null;
    this.rainGain = null;
    this.cityGain = null;
    this.reverbGain = null;
    this.musicCalmGain = null;
    this.musicTensionGain = null;
    this.musicActionGain = null;
    this.duckTimer = 0;
    this.curbTimer = 0;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.42;
    this.master.connect(this.ctx.destination);

    // Build shared white noise buffer
    const len = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // Soft exhaust waveshaper for metallic GT rasp
    const shaper = this.ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 128) - 1;
      curve[i] = Math.tanh(x * 2.4);
    }
    shaper.curve = curve;

    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 600;
    this.engineFilter.Q.value = 2.1;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;

    // Multi-harmonic GT V10 oscillator stack
    this.osc1 = this.ctx.createOscillator();
    this.osc1.type = 'sawtooth';
    this.osc2 = this.ctx.createOscillator();
    this.osc2.type = 'sawtooth';
    this.osc3 = this.ctx.createOscillator();
    this.osc3.type = 'triangle';
    this.subOsc = this.ctx.createOscillator();
    this.subOsc.type = 'square';

    const g1 = this.ctx.createGain(); g1.gain.value = 0.32;
    const g2 = this.ctx.createGain(); g2.gain.value = 0.24;
    const g3 = this.ctx.createGain(); g3.gain.value = 0.28;
    const gSub = this.ctx.createGain(); gSub.gain.value = 0.14;

    this.osc1.connect(g1).connect(shaper);
    this.osc2.connect(g2).connect(shaper);
    this.osc3.connect(g3).connect(shaper);
    this.subOsc.connect(gSub).connect(shaper);
    shaper.connect(this.engineFilter).connect(this.engineGain).connect(this.master);

    this.osc1.start();
    this.osc2.start();
    this.osc3.start();
    this.subOsc.start();

    // Turbo / straight-cut gearbox whine
    this.turboOsc = this.ctx.createOscillator();
    this.turboOsc.type = 'sine';
    this.turboGain = this.ctx.createGain();
    this.turboGain.gain.value = 0;
    this.turboOsc.connect(this.turboGain).connect(this.master);
    this.turboOsc.start();

    // Tire screech loop
    const screechSrc = this.ctx.createBufferSource();
    screechSrc.buffer = this.noiseBuffer;
    screechSrc.loop = true;
    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.value = 1400;
    this.screechFilter.Q.value = 7.0;
    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;
    screechSrc.connect(this.screechFilter).connect(this.screechGain).connect(this.master);
    screechSrc.start();

    // High-speed wind rush
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;
    windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 450;
    this.windFilter.Q.value = 0.8;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master);
    windSrc.start();

    // Off-track gravel/grass hiss
    const gravelSrc = this.ctx.createBufferSource();
    gravelSrc.buffer = this.noiseBuffer;
    gravelSrc.loop = true;
    const gravelFilter = this.ctx.createBiquadFilter();
    gravelFilter.type = 'lowpass';
    gravelFilter.frequency.value = 900;
    this.gravelGain = this.ctx.createGain();
    this.gravelGain.gain.value = 0;
    gravelSrc.connect(gravelFilter).connect(this.gravelGain).connect(this.master);
    gravelSrc.start();

    // Ambient rain patter hiss
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = this.noiseBuffer;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 2100;
    rainFilter.Q.value = 0.6;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainFilter).connect(this.rainGain).connect(this.master);
    rainSrc.start();

    // Subtle distant ambient city traffic hum (low-pass filtered urban noise floor)
    const citySrc = this.ctx.createBufferSource();
    citySrc.buffer = this.noiseBuffer;
    citySrc.loop = true;
    const cityFilter = this.ctx.createBiquadFilter();
    cityFilter.type = 'lowpass';
    cityFilter.frequency.value = 180;
    this.cityGain = this.ctx.createGain();
    this.cityGain.gain.value = 0;
    citySrc.connect(cityFilter).connect(this.cityGain).connect(this.master);
    citySrc.start();

    // Procedural Reverb Zone Convolver (for start/finish gantry & grandstand tunnel echo)
    const revLen = Math.floor(this.ctx.sampleRate * 0.85);
    const revBuf = this.ctx.createBuffer(2, revLen, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const cd = revBuf.getChannelData(ch);
      for (let i = 0; i < revLen; i++) {
        cd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / revLen, 2.8);
      }
    }
    const convolver = this.ctx.createConvolver();
    convolver.buffer = revBuf;
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.0;
    this.engineFilter.connect(convolver).connect(this.reverbGain).connect(this.master);

    // 3-Layer Adaptive Synthesized Music (calm pad -> tension bass -> action pulse)
    this.musicCalmGain = this.ctx.createGain(); this.musicCalmGain.gain.value = 0.04;
    this.musicTensionGain = this.ctx.createGain(); this.musicTensionGain.gain.value = 0.0;
    this.musicActionGain = this.ctx.createGain(); this.musicActionGain.gain.value = 0.0;

    const pad1 = this.ctx.createOscillator(); pad1.type = 'sine'; pad1.frequency.value = 110; // A2
    const pad2 = this.ctx.createOscillator(); pad2.type = 'triangle'; pad2.frequency.value = 164.8; // E3
    const padFilter = this.ctx.createBiquadFilter(); padFilter.type = 'lowpass'; padFilter.frequency.value = 420;
    pad1.connect(padFilter); pad2.connect(padFilter);
    padFilter.connect(this.musicCalmGain).connect(this.master);
    pad1.start(); pad2.start();

    const bassOsc = this.ctx.createOscillator(); bassOsc.type = 'sawtooth'; bassOsc.frequency.value = 55;
    const bassFilter = this.ctx.createBiquadFilter(); bassFilter.type = 'lowpass'; bassFilter.frequency.value = 190;
    const bassLfo = this.ctx.createOscillator(); bassLfo.frequency.value = 2.0;
    const bassLfoG = this.ctx.createGain(); bassLfoG.gain.value = 90;
    bassLfo.connect(bassLfoG).connect(bassFilter.frequency);
    bassOsc.connect(bassFilter).connect(this.musicTensionGain).connect(this.master);
    bassOsc.start(); bassLfo.start();

    const arpOsc = this.ctx.createOscillator(); arpOsc.type = 'triangle'; arpOsc.frequency.value = 220;
    const arpLfo = this.ctx.createOscillator(); arpLfo.type = 'square'; arpLfo.frequency.value = 4.0;
    const arpG = this.ctx.createGain(); arpG.gain.value = 55;
    arpLfo.connect(arpG).connect(arpOsc.frequency);
    const arpFilter = this.ctx.createBiquadFilter(); arpFilter.type = 'bandpass'; arpFilter.frequency.value = 640;
    arpOsc.connect(arpFilter).connect(this.musicActionGain).connect(this.master);
    arpOsc.start(); arpLfo.start();

    this.initialized = true;
  }

  setVolume(vol) {
    this.masterVolume = Math.max(0, Math.min(1, vol)) * 0.65;
    if (this.master && this.ctx && !this.muted) {
      this.master.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(mute) {
    this.muted = mute;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(mute ? 0 : this.masterVolume, this.ctx.currentTime, 0.04);
    }
  }

  update(dt, state) {
    if (!this.initialized || !this.ctx) return;
    const t = this.ctx.currentTime;

    if (!state || state.paused || state.mode === 'menu') {
      this.engineGain.gain.setTargetAtTime(state && state.mode === 'menu' ? 0.05 : 0.0, t, 0.12);
      this.screechGain.gain.setTargetAtTime(0, t, 0.08);
      this.windGain.gain.setTargetAtTime(0, t, 0.08);
      this.gravelGain.gain.setTargetAtTime(0, t, 0.08);
      if (this.rainGain) this.rainGain.gain.setTargetAtTime((state?.rainIntensity || 0) * 0.1, t, 0.15);
      if (this.cityGain) this.cityGain.gain.setTargetAtTime(state && state.mode === 'menu' ? 0.065 : 0.0, t, 0.2);
      this.turboGain.gain.setTargetAtTime(0, t, 0.08);
      this.osc1.frequency.setTargetAtTime(52, t, 0.08);
      this.osc2.frequency.setTargetAtTime(104.6, t, 0.08);
      this.osc3.frequency.setTargetAtTime(156.2, t, 0.08);
      this.subOsc.frequency.setTargetAtTime(26, t, 0.08);
      return;
    }

    const rpmNorm = Math.max(0.08, Math.min(1.05, state.rpmNorm || 0.1));
    const speedKmh = Math.abs(state.speedKmh || 0);
    const load = state.throttle || 0;
    const boosting = state.boosting ? 1 : 0;
    const cockpit = state.cameraMode === 3;

    // Harmonic fundamental tuned like a screaming high-rev GT V10
    const baseFreq = 58 + rpmNorm * 225 + boosting * 22;
    this.osc1.frequency.setTargetAtTime(baseFreq, t, 0.02);
    this.osc2.frequency.setTargetAtTime(baseFreq * 1.503, t, 0.02);
    this.osc3.frequency.setTargetAtTime(baseFreq * 2.008, t, 0.02);
    this.subOsc.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.02);

    const filterCutoff = (cockpit ? 420 : 620) + rpmNorm * (cockpit ? 1500 : 2500) + load * 750 + boosting * 500;
    this.engineFilter.frequency.setTargetAtTime(filterCutoff, t, 0.03);
    const targetVol = 0.14 + rpmNorm * 0.18 + load * 0.14 + boosting * 0.08;
    this.engineGain.gain.setTargetAtTime(state.shiftCut ? targetVol * 0.35 : targetVol, t, 0.02);

    // Gearbox whine + turbo
    this.turboOsc.frequency.setTargetAtTime(340 + speedKmh * 6.4 + boosting * 220, t, 0.05);
    this.turboGain.gain.setTargetAtTime(Math.min(0.055, (speedKmh / 340) * 0.035 + boosting * 0.032), t, 0.06);

    // Tire screech based on lateral slip
    const slip = Math.max(0, (state.tireSlip || 0) - 0.18);
    const screechTarget = state.surface === 'asphalt' ? Math.min(0.26, slip * 0.32) : 0;
    this.screechFilter.frequency.setTargetAtTime(1150 + slip * 700, t, 0.04);
    this.screechGain.gain.setTargetAtTime(screechTarget, t, 0.04);

    // Wind rush
    const windAmt = Math.pow(Math.min(1, speedKmh / 320), 1.6);
    this.windFilter.frequency.setTargetAtTime(280 + windAmt * 1100, t, 0.08);
    this.windGain.gain.setTargetAtTime(windAmt * 0.14, t, 0.08);

    // Gravel / grass / mud surface rumble & ambient rain patter
    const offTrack = state.surface === 'gravel' || state.surface === 'grass' || state.surface === 'mud';
    this.gravelGain.gain.setTargetAtTime(offTrack ? Math.min(0.24, (speedKmh / 100) * 0.22) : 0, t, 0.05);
    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime((state.rainIntensity || 0) * 0.18, t, 0.12);
    }
    if (this.cityGain) {
      this.cityGain.gain.setTargetAtTime(0.055 * (state.trafficActive !== false ? 1 : 0), t, 0.2);
    }

    // Tunnel / gantry acoustic reverb zone crossfade
    if (this.reverbGain) {
      this.reverbGain.gain.setTargetAtTime(state.inTunnel ? 0.36 : 0.04, t, 0.14);
    }

    // Adaptive 3-layer music crossfade with ducking under impacts/beeps
    if (this.duckTimer > 0) this.duckTimer -= dt;
    const duckMult = this.duckTimer > 0 ? 0.32 : 1.0;
    if (this.musicCalmGain && this.musicTensionGain && this.musicActionGain) {
      const racing = state.mode === 'racing';
      const highSpeed = Math.max(0, Math.min(1, (speedKmh - 140) / 140));
      this.musicCalmGain.gain.setTargetAtTime((racing ? 0.025 : 0.045) * duckMult, t, 0.35);
      this.musicTensionGain.gain.setTargetAtTime((racing ? 0.055 : 0.0) * duckMult, t, 0.35);
      this.musicActionGain.gain.setTargetAtTime((racing ? 0.045 * highSpeed : 0.0) * duckMult, t, 0.25);
    }

    // Rumble strip thump
    if (state.surface === 'curb' && speedKmh > 18) {
      this.curbTimer -= dt;
      if (this.curbTimer <= 0) {
        this.curbTimer = Math.max(0.032, 0.095 - speedKmh * 0.00025);
        this.playCurbThump();
      }
    }
  }

  playCurbThump() {
    if (!this.initialized || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(108, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + 0.045);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.055);
  }

  playShiftPop() {
    if (!this.initialized || this.muted || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 260;
    filter.Q.value = 1.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    src.connect(filter).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + 0.12);
  }

  /**
   * Material- and severity-specific synthesized collision audio:
   * - 'vehicle': bumper polymer thud -> metallic panel crunch -> heavy slam + glass shatter shimmer
   * - 'wall': concrete/guardrail low boom + metallic scrape hiss
   * - 'street_object': hollow resonant metal pole clang
   * - 'building': heavy structural thud + crumbling masonry debris scatter
   * - 'environment': muffled earth/rock thump + gravel rattle
   */
  playImpact(strength = 0.6, type = 'vehicle') {
    if (!this.initialized || this.muted || !this.noiseBuffer) return;
    this.duckTimer = Math.max(this.duckTimer, 0.45 + strength * 0.4);
    const s = Math.max(0.15, Math.min(1, strength));
    const t = this.ctx.currentTime;

    // 1. Primary body thud / chassis impact oscillator
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type === 'street_object' ? 'triangle' : 'sine';
    const baseFreq =
      type === 'building' ? 92 :
      type === 'wall' ? 115 :
      type === 'street_object' ? 210 :
      type === 'environment' ? 102 : 145;
    osc.frequency.setValueAtTime(baseFreq * (0.85 + s * 0.35), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(28, baseFreq * 0.25), t + (type === 'building' ? 0.34 : 0.22));
    g.gain.setValueAtTime((type === 'street_object' ? 0.32 : 0.46) * s, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (type === 'building' ? 0.38 : 0.25));
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.42);

    // 2. Material-specific metallic / concrete / gravel noise crunch
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type === 'wall' || type === 'environment' ? 'lowpass' : 'bandpass';
    filter.frequency.value =
      type === 'street_object' ? 1850 :
      type === 'vehicle' ? 1150 :
      type === 'wall' ? 900 :
      type === 'building' ? 680 : 540;
    filter.Q.value = type === 'street_object' ? 2.4 : 0.9;
    const ng = this.ctx.createGain();
    const dur = type === 'wall' ? 0.28 : 0.20;
    ng.gain.setValueAtTime(0.30 * s, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter).connect(ng).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.04);

    // 3. Hollow metallic ringing clang for streetlights, gantry pillars & bollards
    if (type === 'street_object') {
      [482, 748].forEach((freq, i) => {
        const ring = this.ctx.createOscillator();
        const rg = this.ctx.createGain();
        ring.type = 'sine';
        ring.frequency.setValueAtTime(freq, t);
        ring.frequency.exponentialRampToValueAtTime(freq * 0.94, t + 0.34);
        rg.gain.setValueAtTime((i === 0 ? 0.14 : 0.09) * s, t);
        rg.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
        ring.connect(rg).connect(this.master);
        ring.start(t);
        ring.stop(t + 0.38);
      });
    }

    // 4. Subtle glass-like high-frequency fracture sparkle on heavy vehicle/building impacts
    if ((type === 'vehicle' || type === 'building') && s > 0.48) {
      const gSrc = this.ctx.createBufferSource();
      gSrc.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 3600;
      const gg = this.ctx.createGain();
      gg.gain.setValueAtTime(0.14 * s, t + 0.02);
      gg.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
      gSrc.connect(hp).connect(gg).connect(this.master);
      gSrc.start(t + 0.02);
      gSrc.stop(t + 0.22);
    }

    // 5. Delayed debris scatter ticks on medium+ hits
    if (s > 0.32) {
      for (let k = 0; k < 3; k++) {
        const dt = 0.08 + k * 0.06 + Math.random() * 0.04;
        const dSrc = this.ctx.createBufferSource();
        dSrc.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 2100 + Math.random() * 1400;
        const dg = this.ctx.createGain();
        dg.gain.setValueAtTime(0.08 * s * (1 - k * 0.25), t + dt);
        dg.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.06);
        dSrc.connect(bp).connect(dg).connect(this.master);
        dSrc.start(t + dt);
        dSrc.stop(t + dt + 0.07);
      }
    }
  }

  playCountdownBeep(go = false) {
    if (!this.initialized || this.muted) return;
    this.duckTimer = 0.55;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(go ? 987.77 : 523.25, t);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (go ? 0.52 : 0.24));
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + (go ? 0.55 : 0.26));
  }

  playLapChime(final = false) {
    if (!this.initialized || this.muted) return;
    const notes = final ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 880];
    notes.forEach((freq, i) => {
      const t = this.ctx.currentTime + i * 0.11;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }
}
