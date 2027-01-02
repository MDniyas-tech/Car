/**
 * Studio-Synthesized Web Audio GT3 Racing Sound Engine.
 * Zero external audio files — mastered through a dynamics compressor for punchy,
 * distortion-free audio featuring:
 * - Multi-harmonic V10 exhaust howl + body resonance + intake roar + lift-off burble
 * - Dedicated NFS Heat / Crew 2 Nitrous suite: ignition boom, supersonic jet roar,
 *   rising turbine scream & pressurized purge blow-off hiss
 * - Dual-layered DCT shift gunshot pops
 * - Dual-band rubber tire screech, gravel/mud rumble, wind rush, curb thumps
 * - Material-specific collision impacts, F1 start tones, reverb zone & adaptive music
 */
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.muted = false;
    this.masterVolume = 0.48;
    this.initialized = false;
    this.noiseBuffer = null;

    this.engineGain = null;
    this.engineFilter = null;
    this.engineBodyEQ = null;
    this.osc1 = null;
    this.osc2 = null;
    this.osc3 = null;
    this.osc4 = null;
    this.subOsc = null;
    this.intakeFilter = null;
    this.intakeGain = null;

    this.turboOsc = null;
    this.turboGain = null;

    // Dedicated Nitrous audio layers
    this.nitroLowFilter = null;
    this.nitroLowGain = null;
    this.nitroJetFilter = null;
    this.nitroJetGain = null;
    this.nitroTurbine1 = null;
    this.nitroTurbine2 = null;
    this.nitroTurbineGain = null;
    this.wasBoosting = false;

    // Lift-off crackle / burble tracking
    this.prevThrottle = 0;
    this.crackleTimer = 0;
    this.crackleCooldown = 0;

    this.screechGain = null;
    this.screechFilter1 = null;
    this.screechFilter2 = null;
    this.windGain = null;
    this.windFilter = null;
    this.gravelGain = null;
    this.rainGain = null;
    this.cityGain = null;
    this.reverbGain = null;
    this.convolver = null;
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

    // Master bus: Dynamics Compressor glues V10 + Nitrous + impacts cleanly without clipping!
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -13;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4.5;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.14;

    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.masterVolume;

    this.compressor.connect(this.master).connect(this.ctx.destination);
    this.bus = this.compressor;

    // Shared 2.5s pink-weighted noise buffer (warmer, less harsh hiss than pure white noise)
    const len = Math.floor(this.ctx.sampleRate * 2.5);
    this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.42)));
    }

    // Two-stage soft-saturating exhaust waveshaper for rich metallic titanium V10 rasp
    const shaper = this.ctx.createWaveShaper();
    const curve = new Float32Array(512);
    for (let i = 0; i < 512; i++) {
      const x = (i / 256) - 1;
      curve[i] = Math.tanh(x * 2.8) * 0.85 + Math.tanh(x * 6.0) * 0.15;
    }
    shaper.curve = curve;
    shaper.oversample = 'none';

    // Mid-body exhaust resonance peak (gives meaty supercar chest punch!)
    this.engineBodyEQ = this.ctx.createBiquadFilter();
    this.engineBodyEQ.type = 'peaking';
    this.engineBodyEQ.frequency.value = 285;
    this.engineBodyEQ.Q.value = 1.4;
    this.engineBodyEQ.gain.value = 6.5;

    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 680;
    this.engineFilter.Q.value = 2.3;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;

    // 5-oscillator high-rev GT3 V10 firing stack (rich odd/even harmonics + subtle detune)
    this.osc1 = this.ctx.createOscillator(); this.osc1.type = 'sawtooth';
    this.osc2 = this.ctx.createOscillator(); this.osc2.type = 'sawtooth';
    this.osc3 = this.ctx.createOscillator(); this.osc3.type = 'triangle';
    this.osc4 = this.ctx.createOscillator(); this.osc4.type = 'sawtooth';
    this.subOsc = this.ctx.createOscillator(); this.subOsc.type = 'triangle';

    const g1 = this.ctx.createGain(); g1.gain.value = 0.30;
    const g2 = this.ctx.createGain(); g2.gain.value = 0.22;
    const g3 = this.ctx.createGain(); g3.gain.value = 0.26;
    const g4 = this.ctx.createGain(); g4.gain.value = 0.13;
    const gSub = this.ctx.createGain(); gSub.gain.value = 0.22;

    this.osc1.connect(g1).connect(shaper);
    this.osc2.connect(g2).connect(shaper);
    this.osc3.connect(g3).connect(shaper);
    this.osc4.connect(g4).connect(shaper);
    this.subOsc.connect(gSub).connect(this.engineBodyEQ);
    shaper.connect(this.engineBodyEQ).connect(this.engineFilter).connect(this.engineGain).connect(this.bus);

    this.osc1.start();
    this.osc2.start();
    this.osc3.start();
    this.osc4.start();
    this.subOsc.start();

    // Mechanical induction / airbox intake roar tracking throttle & RPM
    const intakeSrc = this.ctx.createBufferSource();
    intakeSrc.buffer = this.noiseBuffer;
    intakeSrc.loop = true;
    this.intakeFilter = this.ctx.createBiquadFilter();
    this.intakeFilter.type = 'bandpass';
    this.intakeFilter.frequency.value = 950;
    this.intakeFilter.Q.value = 1.6;
    this.intakeGain = this.ctx.createGain();
    this.intakeGain.gain.value = 0;
    intakeSrc.connect(this.intakeFilter).connect(this.intakeGain).connect(this.bus);
    intakeSrc.start();

    // Straight-cut sequential gearbox / turbo whine
    this.turboOsc = this.ctx.createOscillator();
    this.turboOsc.type = 'sine';
    this.turboGain = this.ctx.createGain();
    this.turboGain.gain.value = 0;
    this.turboOsc.connect(this.turboGain).connect(this.bus);
    this.turboOsc.start();

    // === DEDICATED NITROUS AFTERBURNER AUDIO ENGINE ===
    // 1. Deep supersonic low-end rocket rumble
    const nLowSrc = this.ctx.createBufferSource();
    nLowSrc.buffer = this.noiseBuffer;
    nLowSrc.loop = true;
    this.nitroLowFilter = this.ctx.createBiquadFilter();
    this.nitroLowFilter.type = 'lowpass';
    this.nitroLowFilter.frequency.value = 260;
    this.nitroLowFilter.Q.value = 1.8;
    this.nitroLowGain = this.ctx.createGain();
    this.nitroLowGain.gain.value = 0;
    nLowSrc.connect(this.nitroLowFilter).connect(this.nitroLowGain).connect(this.bus);
    nLowSrc.start();

    // 2. High-velocity pressurized plasma jet hiss
    const nJetSrc = this.ctx.createBufferSource();
    nJetSrc.buffer = this.noiseBuffer;
    nJetSrc.loop = true;
    this.nitroJetFilter = this.ctx.createBiquadFilter();
    this.nitroJetFilter.type = 'bandpass';
    this.nitroJetFilter.frequency.value = 1450;
    this.nitroJetFilter.Q.value = 0.72;
    this.nitroJetGain = this.ctx.createGain();
    this.nitroJetGain.gain.value = 0;
    nJetSrc.connect(this.nitroJetFilter).connect(this.nitroJetGain).connect(this.bus);
    nJetSrc.start();

    // 3. Rising twin-harmonic electric N2O turbine scream (iconic NFS Heat / Crew 2 cue!)
    this.nitroTurbine1 = this.ctx.createOscillator();
    this.nitroTurbine1.type = 'sawtooth';
    this.nitroTurbine2 = this.ctx.createOscillator();
    this.nitroTurbine2.type = 'sine';
    const ntFilter = this.ctx.createBiquadFilter();
    ntFilter.type = 'bandpass';
    ntFilter.frequency.value = 920;
    ntFilter.Q.value = 1.4;
    this.nitroTurbineGain = this.ctx.createGain();
    this.nitroTurbineGain.gain.value = 0;
    this.nitroTurbine1.connect(ntFilter);
    this.nitroTurbine2.connect(ntFilter);
    ntFilter.connect(this.nitroTurbineGain).connect(this.bus);
    this.nitroTurbine1.start();
    this.nitroTurbine2.start();

    // Dual-band realistic warm-rubber tire screech loop
    const screechSrc = this.ctx.createBufferSource();
    screechSrc.buffer = this.noiseBuffer;
    screechSrc.loop = true;
    this.screechFilter1 = this.ctx.createBiquadFilter();
    this.screechFilter1.type = 'bandpass';
    this.screechFilter1.frequency.value = 1180;
    this.screechFilter1.Q.value = 7.5;
    this.screechFilter2 = this.ctx.createBiquadFilter();
    this.screechFilter2.type = 'bandpass';
    this.screechFilter2.frequency.value = 2050;
    this.screechFilter2.Q.value = 9.0;
    const sg2 = this.ctx.createGain(); sg2.gain.value = 0.52;
    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;
    screechSrc.connect(this.screechFilter1).connect(this.screechGain);
    screechSrc.connect(this.screechFilter2).connect(sg2).connect(this.screechGain);
    this.screechGain.connect(this.bus);
    screechSrc.start();

    // High-speed aerodynamic wind rush
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;
    windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 460;
    this.windFilter.Q.value = 0.7;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.bus);
    windSrc.start();

    // Off-track gravel / grass / mud rumble
    const gravelSrc = this.ctx.createBufferSource();
    gravelSrc.buffer = this.noiseBuffer;
    gravelSrc.loop = true;
    const gravelFilter = this.ctx.createBiquadFilter();
    gravelFilter.type = 'lowpass';
    gravelFilter.frequency.value = 780;
    this.gravelGain = this.ctx.createGain();
    this.gravelGain.gain.value = 0;
    gravelSrc.connect(gravelFilter).connect(this.gravelGain).connect(this.bus);
    gravelSrc.start();

    // Ambient rain patter hiss
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = this.noiseBuffer;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 2100;
    rainFilter.Q.value = 0.55;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainFilter).connect(this.rainGain).connect(this.bus);
    rainSrc.start();

    // Distant ambient city traffic hum
    const citySrc = this.ctx.createBufferSource();
    citySrc.buffer = this.noiseBuffer;
    citySrc.loop = true;
    const cityFilter = this.ctx.createBiquadFilter();
    cityFilter.type = 'lowpass';
    cityFilter.frequency.value = 180;
    this.cityGain = this.ctx.createGain();
    this.cityGain.gain.value = 0;
    citySrc.connect(cityFilter).connect(this.cityGain).connect(this.bus);
    citySrc.start();

    // Procedural Reverb Zone Convolver (start/finish gantry & grandstand echo)
    const revLen = Math.floor(this.ctx.sampleRate * 0.9);
    const revBuf = this.ctx.createBuffer(2, revLen, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const cd = revBuf.getChannelData(ch);
      for (let i = 0; i < revLen; i++) {
        cd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / revLen, 2.7);
      }
    }
    this.convolver = this.ctx.createConvolver();
    this.convolver.buffer = revBuf;
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.04;
    this.engineFilter.connect(this.convolver).connect(this.reverbGain).connect(this.bus);
    this.nitroJetGain.connect(this.convolver);

    // 3-Layer Adaptive Synthesized Music (calm pad -> tension bass -> action pulse)
    this.musicCalmGain = this.ctx.createGain(); this.musicCalmGain.gain.value = 0.04;
    this.musicTensionGain = this.ctx.createGain(); this.musicTensionGain.gain.value = 0.0;
    this.musicActionGain = this.ctx.createGain(); this.musicActionGain.gain.value = 0.0;

    const pad1 = this.ctx.createOscillator(); pad1.type = 'sine'; pad1.frequency.value = 110; // A2
    const pad2 = this.ctx.createOscillator(); pad2.type = 'triangle'; pad2.frequency.value = 164.8; // E3
    const padFilter = this.ctx.createBiquadFilter(); padFilter.type = 'lowpass'; padFilter.frequency.value = 420;
    pad1.connect(padFilter); pad2.connect(padFilter);
    padFilter.connect(this.musicCalmGain).connect(this.bus);
    pad1.start(); pad2.start();

    const bassOsc = this.ctx.createOscillator(); bassOsc.type = 'sawtooth'; bassOsc.frequency.value = 55;
    const bassFilter = this.ctx.createBiquadFilter(); bassFilter.type = 'lowpass'; bassFilter.frequency.value = 190;
    const bassLfo = this.ctx.createOscillator(); bassLfo.frequency.value = 2.0;
    const bassLfoG = this.ctx.createGain(); bassLfoG.gain.value = 90;
    bassLfo.connect(bassLfoG).connect(bassFilter.frequency);
    bassOsc.connect(bassFilter).connect(this.musicTensionGain).connect(this.bus);
    bassOsc.start(); bassLfo.start();

    const arpOsc = this.ctx.createOscillator(); arpOsc.type = 'triangle'; arpOsc.frequency.value = 220;
    const arpLfo = this.ctx.createOscillator(); arpLfo.type = 'square'; arpLfo.frequency.value = 4.0;
    const arpG = this.ctx.createGain(); arpG.gain.value = 55;
    arpLfo.connect(arpG).connect(arpOsc.frequency);
    const arpFilter = this.ctx.createBiquadFilter(); arpFilter.type = 'bandpass'; arpFilter.frequency.value = 640;
    arpOsc.connect(arpFilter).connect(this.musicActionGain).connect(this.bus);
    arpOsc.start(); arpLfo.start();

    this.initialized = true;
  }

  setVolume(vol) {
    this.masterVolume = Math.max(0, Math.min(1, vol)) * 0.72;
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
      this.engineGain.gain.setTargetAtTime(state && state.mode === 'menu' ? 0.055 : 0.0, t, 0.12);
      if (this.intakeGain) this.intakeGain.gain.setTargetAtTime(0, t, 0.08);
      this.screechGain.gain.setTargetAtTime(0, t, 0.08);
      this.windGain.gain.setTargetAtTime(0, t, 0.08);
      this.gravelGain.gain.setTargetAtTime(0, t, 0.08);
      if (this.nitroLowGain) this.nitroLowGain.gain.setTargetAtTime(0, t, 0.06);
      if (this.nitroJetGain) this.nitroJetGain.gain.setTargetAtTime(0, t, 0.06);
      if (this.nitroTurbineGain) this.nitroTurbineGain.gain.setTargetAtTime(0, t, 0.06);
      if (this.rainGain) this.rainGain.gain.setTargetAtTime((state?.rainIntensity || 0) * 0.1, t, 0.15);
      if (this.cityGain) this.cityGain.gain.setTargetAtTime(state && state.mode === 'menu' ? 0.065 : 0.0, t, 0.2);
      this.turboGain.gain.setTargetAtTime(0, t, 0.08);
      this.osc1.frequency.setTargetAtTime(52, t, 0.08);
      this.osc2.frequency.setTargetAtTime(104.6, t, 0.08);
      this.osc3.frequency.setTargetAtTime(156.2, t, 0.08);
      if (this.osc4) this.osc4.frequency.setTargetAtTime(78.4, t, 0.08);
      this.subOsc.frequency.setTargetAtTime(26, t, 0.08);
      this.wasBoosting = false;
      return;
    }

    const rpmNorm = Math.max(0.08, Math.min(1.08, state.rpmNorm || 0.1));
    const speedKmh = Math.abs(state.speedKmh || 0);
    const load = state.throttle || 0;
    const boosting = !!state.boosting;
    const boostNum = boosting ? 1 : 0;
    const cockpit = state.cameraMode === 3;

    // Trigger Nitrous ignition boom & pressurized cut-off blow-off hiss!
    if (boosting && !this.wasBoosting) {
      this.playNitroIgnite();
    } else if (!boosting && this.wasBoosting) {
      this.playNitroStop();
    }
    this.wasBoosting = boosting;

    // Harmonic fundamental tuned like a screaming high-rev GT3 V10
    const baseFreq = 60 + rpmNorm * 238 + boostNum * 32;
    this.osc1.frequency.setTargetAtTime(baseFreq, t, 0.02);
    this.osc2.frequency.setTargetAtTime(baseFreq * 1.503 + 0.9, t, 0.02); // V10 fifth
    this.osc3.frequency.setTargetAtTime(baseFreq * 2.008 - 0.7, t, 0.02); // Screaming octave
    if (this.osc4) this.osc4.frequency.setTargetAtTime(baseFreq * 2.505, t, 0.02); // Upper metallic shimmer
    this.subOsc.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.02); // Chest-thumping sub

    const filterCutoff = (cockpit ? 480 : 720) + rpmNorm * (cockpit ? 1750 : 2950) + load * 880 + boostNum * 780;
    this.engineFilter.frequency.setTargetAtTime(filterCutoff, t, 0.028);
    if (this.engineBodyEQ) {
      this.engineBodyEQ.frequency.setTargetAtTime(220 + rpmNorm * 240, t, 0.05);
    }
    const targetVol = 0.16 + rpmNorm * 0.22 + load * 0.16 + boostNum * 0.1;
    this.engineGain.gain.setTargetAtTime(state.shiftCut ? targetVol * 0.28 : targetVol, t, 0.018);

    // Mechanical intake roar tracking load & high RPM
    if (this.intakeFilter && this.intakeGain) {
      this.intakeFilter.frequency.setTargetAtTime(620 + rpmNorm * 1650 + boostNum * 450, t, 0.04);
      this.intakeGain.gain.setTargetAtTime((0.02 + load * 0.085) * (0.35 + rpmNorm * 0.75), t, 0.04);
    }

    // Lift-off exhaust crackle/burble pops when releasing throttle at high RPM!
    if (this.crackleCooldown > 0) this.crackleCooldown -= dt;
    if (this.prevThrottle > 0.52 && load < 0.16 && rpmNorm > 0.5 && speedKmh > 65 && this.crackleCooldown <= 0) {
      this.crackleTimer = 0.36;
      this.crackleCooldown = 0.7;
    }
    this.prevThrottle = load;
    if (this.crackleTimer > 0) {
      this.crackleTimer -= dt;
      if (Math.random() < dt * 13 && load < 0.18) {
        this._playExhaustBurble();
      }
    }

    // Continuous supersonic Nitrous afterburner roar + rising plasma turbine!
    if (this.nitroLowGain && this.nitroJetGain && this.nitroTurbineGain) {
      const spdFrac = Math.min(1, speedKmh / 330);
      this.nitroLowFilter.frequency.setTargetAtTime(190 + spdFrac * 180 + boostNum * 75, t, 0.04);
      this.nitroLowGain.gain.setTargetAtTime(boosting ? 0.34 + spdFrac * 0.1 : 0.0, t, boosting ? 0.04 : 0.08);

      this.nitroJetFilter.frequency.setTargetAtTime(1150 + spdFrac * 1150 + boostNum * 380, t, 0.045);
      this.nitroJetGain.gain.setTargetAtTime(boosting ? 0.24 + spdFrac * 0.12 : 0.0, t, boosting ? 0.035 : 0.09);

      this.nitroTurbine1.frequency.setTargetAtTime(boosting ? 290 + spdFrac * 340 : 210, t, 0.06);
      this.nitroTurbine2.frequency.setTargetAtTime(boosting ? 580 + spdFrac * 680 : 420, t, 0.06);
      this.nitroTurbineGain.gain.setTargetAtTime(boosting ? 0.075 + spdFrac * 0.04 : 0.0, t, boosting ? 0.04 : 0.09);
    }

    // Straight-cut gearbox whine + turbo spool
    this.turboOsc.frequency.setTargetAtTime(360 + speedKmh * 6.8 + boostNum * 280, t, 0.05);
    this.turboGain.gain.setTargetAtTime(Math.min(0.062, (speedKmh / 340) * 0.038 + boostNum * 0.034), t, 0.06);

    // Dual-band tire screech based on lateral slip
    const slip = Math.max(0, (state.tireSlip || 0) - 0.16);
    const screechTarget = state.surface === 'asphalt' ? Math.min(0.28, slip * 0.34) : 0;
    this.screechFilter1.frequency.setTargetAtTime(1120 + slip * 620, t, 0.04);
    this.screechFilter2.frequency.setTargetAtTime(1920 + slip * 820, t, 0.04);
    this.screechGain.gain.setTargetAtTime(screechTarget, t, 0.04);

    // Aerodynamic wind rush (thickens noticeably above 200 km/h & Nitrous!)
    const windAmt = Math.pow(Math.min(1.15, speedKmh / 310), 1.55);
    this.windFilter.frequency.setTargetAtTime(320 + windAmt * 1280 + boostNum * 380, t, 0.07);
    this.windGain.gain.setTargetAtTime(windAmt * 0.15 + boostNum * 0.055, t, 0.07);

    // Off-track gravel / grass / mud rumble
    const offTrack = state.surface === 'gravel' || state.surface === 'grass' || state.surface === 'mud';
    this.gravelGain.gain.setTargetAtTime(offTrack ? Math.min(0.28, (speedKmh / 95) * 0.25) : 0, t, 0.05);
    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime((state.rainIntensity || 0) * 0.18, t, 0.12);
    }
    if (this.cityGain) {
      this.cityGain.gain.setTargetAtTime(0.055 * (state.trafficActive !== false ? 1 : 0), t, 0.2);
    }

    // Tunnel / gantry acoustic reverb zone crossfade
    if (this.reverbGain) {
      this.reverbGain.gain.setTargetAtTime(state.inTunnel ? 0.38 : 0.06, t, 0.14);
    }

    // Adaptive 3-layer music crossfade (ducks under impacts, beeps & roaring Nitrous!)
    if (this.duckTimer > 0) this.duckTimer -= dt;
    const duckMult = (this.duckTimer > 0 ? 0.30 : 1.0) * (boosting ? 0.65 : 1.0);
    if (this.musicCalmGain && this.musicTensionGain && this.musicActionGain) {
      const racing = state.mode === 'racing';
      const highSpeed = Math.max(0, Math.min(1, (speedKmh - 140) / 140));
      this.musicCalmGain.gain.setTargetAtTime((racing ? 0.025 : 0.045) * duckMult, t, 0.35);
      this.musicTensionGain.gain.setTargetAtTime((racing ? 0.055 : 0.0) * duckMult, t, 0.35);
      this.musicActionGain.gain.setTargetAtTime((racing ? 0.05 * highSpeed : 0.0) * duckMult, t, 0.25);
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

  /**
   * Explosive NFS Heat / Crew 2 Nitrous ignition boom + pressurized N2O rush!
   */
  playNitroIgnite() {
    if (!this.initialized || this.muted || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    // 1. Deep jet-afterburner ignition sub-bass thump (feels physical!)
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(142, t);
    sub.frequency.exponentialRampToValueAtTime(34, t + 0.28);
    sg.gain.setValueAtTime(0.55, t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    sub.connect(sg).connect(this.bus);
    sub.start(t);
    sub.stop(t + 0.34);

    // 2. High-pressure flame-front ignition whoosh burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3800, t);
    bp.frequency.exponentialRampToValueAtTime(720, t + 0.34);
    bp.Q.value = 1.1;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.42, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    src.connect(bp).connect(ng).connect(this.bus);
    src.start(t);
    src.stop(t + 0.42);

    // 3. Rising futuristic plasma spool pitch chirp
    const chirp = this.ctx.createOscillator();
    const cg = this.ctx.createGain();
    chirp.type = 'triangle';
    chirp.frequency.setValueAtTime(180, t);
    chirp.frequency.exponentialRampToValueAtTime(860, t + 0.26);
    cg.gain.setValueAtTime(0.14, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    chirp.connect(cg).connect(this.bus);
    chirp.start(t);
    chirp.stop(t + 0.34);
  }

  /**
   * Crisp pressurized N2O purge / turbo blow-off hiss when releasing Nitrous.
   */
  playNitroStop() {
    if (!this.initialized || this.muted || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2800, t);
    hp.frequency.exponentialRampToValueAtTime(1150, t + 0.22);
    hp.Q.value = 1.8;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.19, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    src.connect(hp).connect(g).connect(this.bus);
    src.start(t);
    src.stop(t + 0.26);
  }

  _playExhaustBurble() {
    if (!this.initialized || this.muted || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 190 + Math.random() * 180;
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.11 + Math.random() * 0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    src.connect(bp).connect(g).connect(this.bus);
    src.start(t);
    src.stop(t + 0.075);
  }

  playCurbThump() {
    if (!this.initialized || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(114, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.048);
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(g).connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  /**
   * Meaty dual-layered DCT gear-shift gunshot pop (chest thump + crisp titanium crack).
   */
  playShiftPop() {
    if (!this.initialized || this.muted || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    // 1. Sub exhaust punch
    const thump = this.ctx.createOscillator();
    const tg = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(128, t);
    thump.frequency.exponentialRampToValueAtTime(42, t + 0.09);
    tg.gain.setValueAtTime(0.32, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    thump.connect(tg).connect(this.bus);
    thump.start(t);
    thump.stop(t + 0.12);

    // 2. Crisp exhaust bang noise crack
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340 + Math.random() * 140;
    filter.Q.value = 1.1;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.38, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    src.connect(filter).connect(g).connect(this.bus);
    src.start(t);
    src.stop(t + 0.15);
  }

  /**
   * Material- and severity-specific synthesized collision audio.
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
      type === 'wall' ? 118 :
      type === 'street_object' ? 210 :
      type === 'environment' ? 102 : 148;
    osc.frequency.setValueAtTime(baseFreq * (0.85 + s * 0.35), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(26, baseFreq * 0.24), t + (type === 'building' ? 0.36 : 0.24));
    g.gain.setValueAtTime((type === 'street_object' ? 0.34 : 0.50) * s, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (type === 'building' ? 0.40 : 0.27));
    osc.connect(g).connect(this.bus);
    osc.start(t);
    osc.stop(t + 0.44);

    // 2. Material-specific metallic / concrete / gravel noise crunch
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type === 'wall' || type === 'environment' ? 'lowpass' : 'bandpass';
    filter.frequency.value =
      type === 'street_object' ? 1850 :
      type === 'vehicle' ? 1180 :
      type === 'wall' ? 920 :
      type === 'building' ? 680 : 540;
    filter.Q.value = type === 'street_object' ? 2.4 : 0.9;
    const ng = this.ctx.createGain();
    const dur = type === 'wall' ? 0.30 : 0.22;
    ng.gain.setValueAtTime(0.34 * s, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter).connect(ng).connect(this.bus);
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
        ring.connect(rg).connect(this.bus);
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
      gg.gain.setValueAtTime(0.15 * s, t + 0.02);
      gg.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      gSrc.connect(hp).connect(gg).connect(this.bus);
      gSrc.start(t + 0.02);
      gSrc.stop(t + 0.22);
    }

    // 5. Delayed debris scatter ticks on medium+ hits
    if (s > 0.32) {
      for (let k = 0; k < 3; k++) {
        const delay = 0.08 + k * 0.06 + Math.random() * 0.04;
        const dSrc = this.ctx.createBufferSource();
        dSrc.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 2100 + Math.random() * 1400;
        const dg = this.ctx.createGain();
        dg.gain.setValueAtTime(0.09 * s * (1 - k * 0.25), t + delay);
        dg.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.06);
        dSrc.connect(bp).connect(dg).connect(this.bus);
        dSrc.start(t + delay);
        dSrc.stop(t + delay + 0.07);
      }
    }
  }

  playCountdownBeep(go = false) {
    if (!this.initialized) this.unlock();
    if (!this.initialized || !this.ctx || this.muted) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.duckTimer = 0.65;
    const t = this.ctx.currentTime;
    const freqs = go ? [1174.66, 1760.0] : [587.33, 1174.66];
    const dur = go ? 0.56 : 0.24;
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = go ? 'triangle' : (idx === 0 ? 'square' : 'sine');
      osc.frequency.setValueAtTime(f, t);
      if (go && idx === 1) {
        osc.frequency.exponentialRampToValueAtTime(f * 1.03, t + 0.16);
      }
      const peak = go ? (idx === 0 ? 0.34 : 0.24) : (idx === 0 ? 0.20 : 0.22);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = go ? 4200 : 2400;
      osc.connect(filter).connect(g).connect(this.bus);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    });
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
      g.gain.setValueAtTime(0.24, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      osc.connect(g).connect(this.bus);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  }

  /**
   * Cinematic mobile-game studio logo intro sound:
   * deep bass drop -> rising turbo swoosh -> gleaming metallic chord -> soft exit whoosh.
   */
  playLogoIntro() {
    if (!this.initialized) this.unlock();
    if (!this.initialized || !this.ctx || this.muted || !this.noiseBuffer) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const t = this.ctx.currentTime;

    // 1. Deep cinematic bass hit right as the monkey emblem appears
    const bass = this.ctx.createOscillator();
    const bg = this.ctx.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(128, t);
    bass.frequency.exponentialRampToValueAtTime(36, t + 0.65);
    bg.gain.setValueAtTime(0.001, t);
    bg.gain.linearRampToValueAtTime(0.55, t + 0.04);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
    bass.connect(bg).connect(this.bus);
    bass.start(t);
    bass.stop(t + 1.0);

    // 2. Rising turbo-engine swoosh sweeping into lock-in
    const sw = this.ctx.createBufferSource();
    sw.buffer = this.noiseBuffer;
    const swf = this.ctx.createBiquadFilter();
    swf.type = 'bandpass';
    swf.frequency.setValueAtTime(260, t);
    swf.frequency.exponentialRampToValueAtTime(2600, t + 0.72);
    swf.frequency.exponentialRampToValueAtTime(480, t + 1.4);
    swf.Q.value = 1.4;
    const swg = this.ctx.createGain();
    swg.gain.setValueAtTime(0.001, t);
    swg.gain.linearRampToValueAtTime(0.28, t + 0.55);
    swg.gain.exponentialRampToValueAtTime(0.001, t + 1.45);
    sw.connect(swf).connect(swg).connect(this.bus);
    sw.start(t);
    sw.stop(t + 1.5);

    // 3. Gleaming metallic motorsport chord chime as emblem shines
    [220.0, 329.63, 440.0, 659.25].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const cg = this.ctx.createGain();
      osc.type = i < 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t + 0.32 + i * 0.04);
      cg.gain.setValueAtTime(0.001, t + 0.32 + i * 0.04);
      cg.gain.linearRampToValueAtTime(i < 2 ? 0.14 : 0.1, t + 0.42 + i * 0.04);
      cg.gain.exponentialRampToValueAtTime(0.001, t + 1.75);
      osc.connect(cg).connect(this.bus);
      osc.start(t + 0.32 + i * 0.04);
      osc.stop(t + 1.8);
    });

    // 4. Soft descending fade-out air whoosh transitioning into the garage
    const out = this.ctx.createBufferSource();
    out.buffer = this.noiseBuffer;
    const outf = this.ctx.createBiquadFilter();
    outf.type = 'lowpass';
    outf.frequency.setValueAtTime(1900, t + 1.9);
    outf.frequency.exponentialRampToValueAtTime(220, t + 2.75);
    const outg = this.ctx.createGain();
    outg.gain.setValueAtTime(0.001, t + 1.9);
    outg.gain.linearRampToValueAtTime(0.24, t + 2.08);
    outg.gain.exponentialRampToValueAtTime(0.001, t + 2.8);
    out.connect(outf).connect(outg).connect(this.bus);
    out.start(t + 1.9);
    out.stop(t + 2.85);

    return this.ctx.state === 'running';
  }
}
