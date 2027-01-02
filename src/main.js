import * as THREE from 'three';
import { PostFXPipeline } from './engine/postFX.js';

import { clamp } from './utils/math.js';
import './style.css';
import { AI_ROSTER, PAINT_PRESETS, TIME_PRESETS } from './config/constants.js';
import { CIRCUITS } from './config/circuits.js';
import { SkyEnvironment } from './world/environment.js';
import { DayNightClock } from './world/dayNightClock.js';
import { RaceTrack } from './world/track.js';
import { CityDistrict } from './world/cityDistrict.js';
import { LivingMetropolis } from './world/metropolis.js';
import { CityTrafficSystem } from './world/cityTraffic.js';
import { createCarModel } from './car/carModel.js';
import { Vehicle } from './car/vehicle.js';
import { computeAIInput } from './car/aiDriver.js';
import { RaceVFX } from './vfx/effects.js';
import { EnergyFXSystem } from './vfx/energyFX.js';
import { AtmosphereSystem } from './vfx/atmosphere.js';
import { EngineAudio } from './audio/engineAudio.js';
import { CameraRig } from './engine/cameraRig.js';
import { CollisionSystem } from './physics/collisionSystem.js';
import { RaceHUD } from './ui/hud.js';

class ApexGTGame {
  constructor() {
    this.canvasRoot = document.getElementById('canvas-root');
    this.hudRoot = document.getElementById('hud-root');

    this.mode = 'menu'; // 'menu' | 'countdown' | 'racing' | 'paused' | 'finished'
    this.totalLaps = 3;
    this.selectedPaint = PAINT_PRESETS[0];
    this.selectedCircuit = CIRCUITS[0];
    this.selectedTime = 'golden';
    this.selectedWeather = 'clear';
    this.racingLineOn = false;

    this.keys = {};
    this.raceTime = 0;
    this.countdownTimer = 0;
    this.lastBeepStep = -1;
    this.finishOrbit = false;
    this.lastFrameTime = performance.now();

    this.cars = [];
    this.player = null;
    this.playerHealth = 100;
    this.fpsAccum = 0;
    this.fpsFrames = 0;
    this.currentFps = 60;
    this.currentFrameMs = 16;
    this.frameTimes = [];
    this.slowMoTimer = 0;
    this.photoMode = false;

    // URL query flags: ?shot=1..6 (frozen camera bookmark), ?perf=1 (perf overlay), ?bot=1 (bot driver), ?circuit=desert
    const params = new URLSearchParams(window.location.search);
    this.bookmarkShot = parseInt(params.get('shot') || '0', 10) || 0;
    this.showPerf = params.get('perf') === '1';
    this.botDrive = params.get('bot') === '1';
    const circuitParam = params.get('circuit');
    if (circuitParam) {
      const match = CIRCUITS.find((c) => c.id === circuitParam);
      if (match) this.selectedCircuit = match;
    }

    this._initRenderer();
    this._initWorld();
    this._initCars();
    this._initHUD();
    this._bindInputs();
    this._initPWA();

    // Apply initial Golden Hour lighting & bake real-time sky reflections
    this.applyTimePreset(this.selectedTime);

    // Position grid & start showroom orbit
    this.resetGrid();
    this.cameraRig.snapToCar(this.player);

    // Play cinematic Monkey Racing logo fade-in / sheen / fade-out intro with sound effects!
    requestAnimationFrame(() => {
      this._renderFrame();
      this.lastFrameTime = performance.now();
      this._loop(this.lastFrameTime);
      const tryIntroAudio = () => {
        if (this._logoAudioPlayed) return;
        const ok = this.audio.playLogoIntro?.();
        if (ok) {
          this._logoAudioPlayed = true;
          this.hud.hideSoundHint?.();
        }
      };
      tryIntroAudio();
      const unlockOnGesture = () => {
        tryIntroAudio();
        window.removeEventListener('pointerdown', unlockOnGesture);
        window.removeEventListener('keydown', unlockOnGesture);
      };
      window.addEventListener('pointerdown', unlockOnGesture, { once: true });
      window.addEventListener('keydown', unlockOnGesture, { once: true });
      this.hud.playLogoIntroAndHide();
    });
  }

  _initRenderer() {
    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.25, 2200);
    this.cameraRig = new CameraRig(this.camera);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.isMobile =
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      window.innerWidth <= 900;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.0 : 1.25));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    // PCFShadowMap respects shadow.radius for true soft feathered penumbra edges!
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvasRoot.appendChild(this.renderer.domElement);

    // Full Post-Processing Pipeline (auto-tuned half-res bloom & mobile-safe passes!)
    this.postFX = new PostFXPipeline(this.renderer, this.scene, this.camera, this.isMobile);

    this.audio = new EngineAudio();
    this.vfx = new RaceVFX(this.scene);

    window.addEventListener('resize', () => this._onResize());
  }

  _onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    if (this.postFX) this.postFX.resize(w, h);
  }

  _initWorld() {
    this.clock = new DayNightClock(17.75); // starts at cinematic Golden Hour, smoothly transitions through Dusk -> Night -> Dawn!
    this.env = new SkyEnvironment(this.scene, this.renderer, this.isMobile);
    this.track = new RaceTrack(this.scene, this.selectedCircuit);
    if (this.isMobile) this.track.setReflectionsEnabled(false);
    this.collisions = new CollisionSystem(this.track);
    this.city = new CityDistrict(this.scene, this.track);
    this.metropolis = new LivingMetropolis(this.scene, this.track);
    this.traffic = new CityTrafficSystem(this.scene, this.camera);
    if (this.isMobile) this.traffic.setDensity('low');
    this.energyFX = new EnergyFXSystem(this.scene, this.track);
    this.atmosphere = new AtmosphereSystem(this.scene, this.isMobile);
    this.atmosphere.setWeather(this.selectedWeather);
    this.atmosphere.setDesertMode(this.selectedCircuit.biome === 'desert');

    // Hide modern city skyline, metropolis & city traffic when racing on the Sahara Desert biome!
    const isDesert = this.selectedCircuit.biome === 'desert';
    if (this.city?.group) this.city.group.visible = !isDesert;
    if (this.metropolis?.group) this.metropolis.group.visible = !isDesert;
    if (this.traffic?.group) this.traffic.group.visible = !isDesert;
  }

  _initCars() {
    // Player GT3 car (starts P4 on grid for exciting immediate battles!)
    const playerModel = createCarModel({
      paintHex: this.selectedPaint.hex,
      accentHex: this.selectedPaint.accent,
      caliperHex: this.selectedPaint.caliper,
      metalness: this.selectedPaint.metalness,
      roughness: this.selectedPaint.roughness,
      isPlayer: true,
    });
    this.scene.add(playerModel.root);
    this.player = new Vehicle('player', 'APEX DRIVER', playerModel, true);
    this.player.colorHex = this.selectedPaint.hex;

    // 11 AI GT3 Rivals (full 12-car race grid!)
    const lanes = [-2.8, 2.8, 0.0, -2.1, 2.1, -1.2, 1.2, -3.0, 3.0, -0.8, 0.8];
    const aiCars = AI_ROSTER.map((spec, idx) => {
      const m = createCarModel({
        paintHex: spec.paint,
        accentHex: spec.accent,
        caliperHex: spec.caliper,
        metalness: 0.78,
        roughness: 0.17,
        isPlayer: false,
      });
      this.scene.add(m.root);
      const car = new Vehicle(`ai-${idx}`, spec.name, m, false);
      car.aiSkill = spec.skill;
      car.colorHex = spec.paint;
      car.aiLane = lanes[idx % lanes.length];
      return car;
    });

    // Grid order: P1..P6 ahead, Player at P7 mid-pack, P8..P12 behind
    this.cars = [
      aiCars[0], aiCars[1], aiCars[2], aiCars[3], aiCars[4], aiCars[5],
      this.player,
      aiCars[6], aiCars[7], aiCars[8], aiCars[9], aiCars[10],
    ];
  }

  _initHUD() {
    this.hud = new RaceHUD(this.hudRoot, {
      onPaintChange: (preset) => {
        this.selectedPaint = preset;
        this.player.model.setPaint(preset);
        this.player.colorHex = preset.hex;
      },
      onTimeChange: (timeId) => {
        this.selectedTime = timeId;
        this.applyTimePreset(timeId);
      },
      onWeatherChange: (weatherId) => {
        this.selectedWeather = weatherId;
        if (this.atmosphere) this.atmosphere.setWeather(weatherId);
      },
      onLapsChange: (laps) => {
        this.totalLaps = laps;
      },
      onCircuitChange: (circuit) => this.switchCircuit(circuit),
      onStartRace: () => this.startRace(),
      onLookBehind: (on) => this.cameraRig.setLookBehind(on),
      onTogglePhoto: () => this.togglePhotoMode(),
      onPhotoChange: (p) => {
        this.cameraRig.photoFov = p.fov;
        this.postFX?.setPhotoOverrides(p.dof, p.exposure);
      },
      onCycleCamera: () => this.cycleCamera(),
      onToggleLine: (on) => {
        this.racingLineOn = on;
        this.track.setRacingLineVisible(on);
      },
      onToggleMute: (muted) => this.audio.setMuted(muted),
      onVolumeChange: (vol) => this.audio.setVolume(vol),
      onTrafficDensity: (level) => this.traffic?.setDensity(level),
      onColorGrade: (mode) => this.postFX?.setColorGrade(mode),
      onClockScrub: (hour) => {
        this.clock.setHour(hour);
        this.clock.autoAdvance = false;
        this._syncClockEffects(this.clock.sample);
        this.env.bakeEnvMap(0.72 + (1 - this.clock.sample.nightFactor) * 0.32);
      },
      onAutoCycleToggle: (on) => {
        this.clock.autoAdvance = on;
      },
      onShakeChange: (scale) => this.cameraRig.setShakeScale(scale),
      onVirtualKey: (code, pressed) => {
        this.keys[code] = pressed;
      },
      onAnalogSteer: (val) => {
        this.analogSteer = clamp(val || 0, -1, 1);
      },
      onSteerModeChange: () => {
        this.analogSteer = 0;
      },
      onInstallApp: () => this.promptInstallPWA(),
      onToggleFullscreen: () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      },
      onToggleFX: (feature, on) => {
        if (feature === 'reflections') {
          this.track.setReflectionsEnabled(on);
        } else if (feature === 'energyFX') {
          this.energyFX?.setEnabled(on);
        } else if (feature === 'cityLife') {
          this.metropolis?.setEnabled(on);
        }
        if (this.postFX && ['bloom', 'godRays', 'motionBlur', 'reflections', 'ao'].includes(feature)) {
          this.postFX.setFeature(feature, on);
        }
      },
      onTogglePause: () => this.togglePause(),
      onReturnGarage: () => this.returnToGarage(),
    });

    this.hud.setupMinimap(this.track.getMinimapPoints(3), this.track.bounds, this.cars);
    this.hud.setMode('menu');
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys[e.code] = true;

      if (e.code === 'KeyB' || e.code === 'Tab') {
        this.cameraRig.setLookBehind(true);
        this.hud.setRearActive(true);
      }

      if (e.repeat) return;
      if (e.code === 'KeyC' && (this.mode === 'racing' || this.mode === 'countdown')) {
        this.cycleCamera();
      } else if (e.code === 'KeyP' && (this.mode === 'racing' || this.mode === 'menu' || this.photoMode)) {
        this.togglePhotoMode();
      } else if (e.code === 'KeyL') {
        this.racingLineOn = !this.racingLineOn;
        this.track.setRacingLineVisible(this.racingLineOn);
        this.hud.syncLineToggle(this.racingLineOn);
      } else if (e.code === 'KeyM') {
        this.audio.setMuted(!this.audio.muted);
        this.hud.syncMuteToggle(this.audio.muted);
      } else if (e.code === 'KeyR' && this.mode === 'racing') {
        this.resetPlayerOnTrack();
      } else if (e.code === 'Escape' && (this.mode === 'racing' || this.mode === 'paused')) {
        this.togglePause();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      if (e.code === 'KeyB' || e.code === 'Tab') {
        this.cameraRig.setLookBehind(false);
        this.hud.setRearActive(false);
      }
    });

    window.addEventListener('blur', () => {
      this.keys = {};
      this.cameraRig.setLookBehind(false);
      this.hud.setRearActive(false);
    });
  }

  _initPWA() {
    this._deferredInstall = null;
    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this._deferredInstall = e;
      this.hud?.setInstallAvailable(true);
    });
    window.addEventListener('appinstalled', () => {
      this._deferredInstall = null;
      this.hud?.setInstallAvailable(false);
      this.hud?.showToast('APEX GT Installed!', 1.8);
    });
  }

  promptInstallPWA() {
    if (!this._deferredInstall) return;
    this._deferredInstall.prompt();
    this._deferredInstall.userChoice?.finally(() => {
      this._deferredInstall = null;
      this.hud?.setInstallAvailable(false);
    });
  }

  _syncClockEffects(sample) {
    this.env.applyClockSample(sample);
    const nf = sample.nightFactor;
    if (this.selectedCircuit?.biome === 'desert' && this.scene.fog && nf < 0.65) {
      this.scene.fog.color.lerp(new THREE.Color(0xdca970), 1 - nf * 0.8);
    }
    this.city?.setNightFactor(nf);
    this.traffic?.setNightFactor(nf);
    const isNight = nf > 0.55;
    if (isNight !== this._lastNightBool) {
      this._lastNightBool = isNight;
      this.track.setNightMode(isNight);
      this.metropolis?.setNightMode(isNight);
      this.atmosphere?.setNightMode(isNight);
      this.cars.forEach((c) => c.model.setNightMode(isNight));
    }
  }

  applyTimePreset(timeId) {
    const preset = TIME_PRESETS[timeId] || TIME_PRESETS.golden;
    if (this.clock) {
      this.clock.setPreset(timeId);
      this._syncClockEffects(this.clock.sample);
    }
    this.env.applyPreset(preset, (isNight) => {
      this._lastNightBool = isNight;
      this.track.setNightMode(isNight);
      if (this.city) this.city.setNightFactor(isNight ? 1.0 : timeId === 'golden' ? 0.16 : 0.0);
      if (this.metropolis) this.metropolis.setNightMode(isNight);
      if (this.traffic) this.traffic.setNightFactor(isNight ? 1.0 : timeId === 'golden' ? 0.16 : 0.0);
      if (this.atmosphere) this.atmosphere.setNightMode(isNight);
      this.cars.forEach((c) => c.model.setNightMode(isNight));
    });
    if (this.postFX) {
      this.postFX.applyTimePreset(preset);
    }
    if (this.selectedCircuit?.biome === 'desert' && this.scene.fog && !preset.ambientNight) {
      this.scene.fog.color.setHex(0xdca970);
      this.scene.fog.density = Math.max(this.scene.fog.density, 0.0017);
    }
  }

  resetGrid() {
    this.vfx.clearSkids();
    this.energyFX?.resetAssets();
    this.cars.forEach((car, slot) => {
      const pose = this.track.getGridSlotPose(slot);
      car.reset(pose);
    });
    this.raceTime = 0;
    this.playerHealth = 100;
    this.finishOrbit = false;
    this.track.setStartLights(0, false);
  }

  switchCircuit(circuit) {
    if (!circuit || circuit.id === this.selectedCircuit.id) return;
    this.selectedCircuit = circuit;
    this.track.dispose();
    this.track = new RaceTrack(this.scene, circuit);
    if (this.isMobile) this.track.setReflectionsEnabled(false);
    this.collisions?.rebuildForTrack(this.track);
    this.track.setRacingLineVisible(this.racingLineOn);
    this.track.setNightMode(this._lastNightBool || false);
    const isDesert = circuit.biome === 'desert';
    this.atmosphere?.setDesertMode(isDesert);
    // Rebuild city skyline, living metropolis & energy pylons cleanly around the new circuit so NO props ever sit on the road!
    if (this.city) {
      this.city.dispose?.();
      this.city = new CityDistrict(this.scene, this.track);
      this.city.group.visible = !isDesert;
    }
    if (this.metropolis) {
      this.metropolis.dispose?.();
      this.metropolis = new LivingMetropolis(this.scene, this.track);
      this.metropolis.group.visible = !isDesert;
    }
    if (this.traffic?.group) this.traffic.group.visible = !isDesert;
    if (this.energyFX) {
      this.energyFX.rebuildForTrack?.(this.track);
    }
    this.applyTimePreset(this.selectedTime);
    this.hud.setupMinimap(this.track.getMinimapPoints(3), this.track.bounds, this.cars);
    this.resetGrid();
    this.cameraRig.snapToCar(this.player);
  }

  startRace() {
    this.audio.unlock();
    this.resetGrid();
    this.track.setRacingLineVisible(this.racingLineOn);
    this.mode = 'countdown';
    this.countdownTimer = 4.2;
    this.lastBeepStep = -1;
    this.cameraRig.snapToCar(this.player);
    this.hud.setMode('countdown');
    this.hud.setStartLights(0, false, true);
    this.hud.setCameraLabel(this.cameraRig.getModeName());
  }

  returnToGarage() {
    this.mode = 'menu';
    this.resetGrid();
    this.hud.setMode('menu');
  }

  togglePhotoMode() {
    this.photoMode = !this.photoMode;
    this.hud.setPhotoVisible(this.photoMode);
    if (this.photoMode) {
      this.cameraRig.enterPhotoMode(this.player);
    } else {
      this.cameraRig.exitPhotoMode();
      this.postFX?.setPhotoOverrides(0, 1.0);
    }
  }

  togglePause() {
    if (this.mode === 'racing') {
      this.mode = 'paused';
      this.hud.setMode('paused');
    } else if (this.mode === 'paused') {
      this.mode = 'racing';
      this.hud.setMode('racing');
      this.lastFrameTime = performance.now();
    }
  }

  cycleCamera() {
    const m = this.cameraRig.cycleMode();
    this.hud.setCameraLabel(m.label);
  }

  resetPlayerOnTrack() {
    const sample = this.track.sampleAtPosition(this.player.x, this.player.z, this.player.trackIndex);
    this.player.x = sample.point.x;
    this.player.y = sample.groundY;
    this.player.z = sample.point.z;
    this.player.yaw = Math.atan2(sample.tangent.x, sample.tangent.z);
    this.player.vx = 0;
    this.player.vz = 0;
    this.player.forwardSpeed = 0;
    this.player.lateralSpeed = 0;
    this.player.speedKmh = 0;
    this.player.yawRate = 0;
    this.player.syncTransform(sample.tangent);
    this.cameraRig.snapToCar(this.player);
  }

  _readPlayerInput() {
    const up = this.keys.KeyW || this.keys.ArrowUp ? 1 : 0;
    const down = this.keys.KeyS || this.keys.ArrowDown ? 1 : 0;
    const left = this.keys.KeyA || this.keys.ArrowLeft ? 1 : 0;
    const right = this.keys.KeyD || this.keys.ArrowRight ? 1 : 0;
    const keySteer = left - right;
    const steer = keySteer !== 0 ? keySteer : (this.analogSteer || 0);
    return {
      throttle: up,
      brake: down,
      steer: clamp(steer, -1, 1), // +1 left (+yaw), -1 right (-yaw)
      handbrake: !!this.keys.Space,
      boost: !!(this.keys.ShiftLeft || this.keys.ShiftRight),
    };
  }

  _handleImpact(ev) {
    if (!ev) return;
    const s = clamp(ev.strength ?? 0.5, 0.1, 1.0);
    // Pure fiery spark burst right at the collision contact point!
    this.vfx.emitFireSparks(ev.x, ev.y, ev.z, ev.nx, ev.nz, s);
    if (!ev.isPlayerInvolved || ev.skipAudio) return;
    this.audio.playImpact(Math.max(0.24, s), ev.type);
  }

  _resolveCarCollisions() {
    if (this.collisions) {
      this.collisions.resolve(this.cars, (ev) => this._handleImpact(ev));
      return;
    }
  }

  _updateSlipstream() {
    this.cars.forEach((car) => {
      car.slipstreaming = false;
      if (car.speedKmh < 120) return;
      const fx = Math.sin(car.yaw);
      const fz = Math.cos(car.yaw);
      const rx = Math.cos(car.yaw);
      const rz = -Math.sin(car.yaw);
      for (let i = 0; i < this.cars.length; i++) {
        const other = this.cars[i];
        if (other === car) continue;
        const dx = other.x - car.x;
        const dz = other.z - car.z;
        const ahead = dx * fx + dz * fz;
        const lat = Math.abs(dx * rx + dz * rz);
        if (ahead > 5 && ahead < 26 && lat < 2.25) {
          car.slipstreaming = true;
          break;
        }
      }
    });
  }

  _getStandings() {
    return [...this.cars].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.totalProgress - a.totalProgress;
    });
  }

  _updateWorldAtmosphere(dt) {
    const focus = this.player.model.root.position;
    if (this.clock && this.clock.autoAdvance) {
      const sample = this.clock.update(dt);
      this._syncClockEffects(sample);
    }
    this.env.update(dt, focus);
    this.track.update(dt, this.env.sunDir, focus);
    const weatherState = this.atmosphere.update(dt, focus, this.player.vx, this.player.vz);
    this.env.applyWeatherState(weatherState);
    this.track.setWetness(weatherState.wetness);
    if (this.selectedCircuit?.biome !== 'desert') {
      if (this.city) this.city.update(dt, weatherState.windSpeed, weatherState.wetness);
      if (this.metropolis) this.metropolis.update(dt, weatherState.windSpeed);
      if (this.traffic) {
        this.traffic.setWetness(weatherState.wetness);
        this.traffic.update(dt);
      }
    }
    if (this.energyFX) this.energyFX.update(dt);

    // Track rolling FPS, 1% low & WebGL stats for HUD and ?perf=1 overlay
    this._updatePerfStats(dt);
    return weatherState;
  }

  _updatePerfStats(dt) {
    const frameMsRaw = dt * 1000;
    this.frameTimes.push(frameMsRaw);
    if (this.frameTimes.length > 180) this.frameTimes.shift();

    this.fpsAccum += dt;
    this.fpsFrames++;
    if (this.fpsAccum >= 0.4) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.currentFrameMs = Math.round((this.fpsAccum / this.fpsFrames) * 1000);
      if (this.showPerf && this.frameTimes.length > 10) {
        const sorted = [...this.frameTimes].sort((a, b) => b - a);
        const p99Ms = sorted[Math.floor(sorted.length * 0.01)] || this.currentFrameMs;
        const low1 = Math.round(1000 / Math.max(1, p99Ms));
        const info = this.renderer.info;
        this.hud.updatePerfOverlay(
          `AVG ${this.currentFps} FPS | 1% LOW ${low1} FPS | CALLS ${info.render.calls} | TRIS ${Math.round(info.render.triangles / 1000)}K | TEX ${info.memory.textures}`
        );
      }
      this.fpsAccum = 0;
      this.fpsFrames = 0;

      // Sustained lag safety guard: gracefully step down DPR / heavy screen passes on low-end GPUs
      if (this.mode === 'racing') {
        if (this.currentFps < 30) {
          this._lowFpsStreak = (this._lowFpsStreak || 0) + 1;
          if (this._lowFpsStreak >= 3) {
            this._lowFpsStreak = 0;
            this._autoScaleTier = (this._autoScaleTier || 0) + 1;
            if (this._autoScaleTier === 1) {
              this.renderer.setPixelRatio(0.85);
              this.renderer.setSize(window.innerWidth, window.innerHeight);
              this.postFX?.resize(window.innerWidth, window.innerHeight);
              this.postFX?.setFeature('godRays', false);
            } else if (this._autoScaleTier === 2) {
              this.postFX?.setFeature('motionBlur', false);
              this.track?.setReflectionsEnabled(false);
            }
          }
        } else {
          this._lowFpsStreak = 0;
        }
      }
    }
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));
    let dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;

    // Saved camera bookmark mode (?shot=1..6 freezes time cleanly for deterministic inspection)
    if (this.bookmarkShot >= 1 && this.bookmarkShot <= 6) {
      if (!this._bookmarkModeSet) {
        this._bookmarkModeSet = true;
        this.hud.setMode('bookmark');
        this.cameraRig.applyBookmarkShot(this.bookmarkShot, this.player);
      }
      this.env.update(0, this.player.model.root.position);
      this._renderFrame();
      this._updatePerfStats(dt);
      return;
    }

    // Photo Mode (freezes simulation while player orbits, zooms, adjusts FOV/DOF/exposure)
    if (this.photoMode) {
      this.cameraRig.updatePhotoMode(dt, this.player, this.keys);
      this._renderFrame();
      return;
    }

    // Short slow-motion photo-finish beat on checkered flag crossing
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= dt;
      dt *= 0.35;
    }

    // Brief cinematic hitstop micro-freeze on heavy high-speed hits
    if (this._hitstopTimer && this._hitstopTimer > 0) {
      this._hitstopTimer -= dt;
      this._renderFrame();
      return;
    }

    if (this.mode === 'menu') {
      this.cars.forEach((c) => {
        c.model.updateVisuals(dt, { forwardSpeed: 0, visualSteer: 0, braking: 0, brakeHeat: 0, boosting: false, flameTimer: 0 });
      });
      this.cameraRig.updateOrbit(dt, this.player, 6.4, 2.0);
      const ws = this._updateWorldAtmosphere(dt);
      this.audio.update(dt, { mode: 'menu', rainIntensity: ws.rainIntensity });
      this._renderFrame();
      return;
    }

    if (this.mode === 'paused') {
      this.audio.update(dt, { paused: true });
      this._renderFrame();
      return;
    }

    if (this.mode === 'countdown') {
      this.countdownTimer -= dt;
      const elapsed = 4.2 - this.countdownTimer;
      const redCount = Math.min(5, Math.floor(elapsed / 0.72) + 1);
      if (redCount !== this.lastBeepStep && redCount <= 5) {
        this.lastBeepStep = redCount;
        this.track.setStartLights(redCount, false);
        this.hud.setStartLights(redCount, false, true);
        this.audio.playCountdownBeep(false);
      }

      const pInput = this._readPlayerInput();
      this.cars.forEach((c) => {
        c.step(dt, c.isPlayer ? pInput : { throttle: 0.3, brake: 0, steer: 0 }, this.track, this.vfx, this.audio, false, 0);
      });

      if (this.countdownTimer <= 0) {
        this.mode = 'racing';
        this.hud.setMode('racing');
        this.track.setStartLights(0, true);
        this.hud.setStartLights(0, true, true);
        this.hud.showToast('LIGHTS OUT — GO!', 1.2);
        this.audio.playCountdownBeep(true);
        setTimeout(() => {
          if (this.mode === 'racing') {
            this.hud.setStartLights(0, false, false);
            this.track.setStartLights(0, false);
          }
        }, 1100);
      }

      this.cameraRig.updateRace(dt, this.player, this.track);
      const ws = this._updateWorldAtmosphere(dt);
      this.audio.update(dt, {
        mode: 'countdown',
        rpmNorm: this.player.rpmNorm,
        speedKmh: 0,
        throttle: pInput.throttle,
        cameraMode: this.cameraRig.modeIndex,
        rainIntensity: ws.rainIntensity,
      });
      const standings = this._getStandings();
      this.hud.updateTelemetry(dt, this.player, this.cars, standings, this.totalLaps, standings.indexOf(this.player) + 1);
      this._renderFrame();
      return;
    }

    if (this.mode === 'racing' || this.mode === 'finished') {
      this.raceTime += dt;
      const pInput = this.mode === 'racing'
        ? (this.botDrive ? computeAIInput(dt, this.player, this.track, this.cars, this.player.totalProgress) : this._readPlayerInput())
        : computeAIInput(dt, this.player, this.track, this.cars, this.player.totalProgress);

      this._updateSlipstream();
      const ws = this._updateWorldAtmosphere(dt);

      this.cars.forEach((car) => {
        const prevLap = car.lap;
        const input = car.isPlayer && this.mode === 'racing'
          ? pInput
          : computeAIInput(dt, car, this.track, this.cars, this.player.totalProgress);

        car.step(dt, input, this.track, this.vfx, this.audio, true, this.raceTime, ws);

        if (car.onCrossedLine && car.lap > prevLap && car.lap >= 2) {
          if (car.lap > this.totalLaps && !car.finished) {
            car.finished = true;
            car.finishTime = this.raceTime;
            if (car.isPlayer && this.mode === 'racing') {
              this.mode = 'finished';
              this.finishOrbit = true;
              this.slowMoTimer = 1.65; // dramatic slow-motion photo-finish beat!
              this.audio.playLapChime(true);
              this.hud.showResults(this._getStandings(), this.player, this.raceTime, this.selectedCircuit.name);
            }
          } else if (car.isPlayer && this.mode === 'racing') {
            this.audio.playLapChime(false);
            this.hud.showToast(car.lap === this.totalLaps ? 'FINAL LAP!' : `LAP ${car.lap} / ${this.totalLaps}`, 1.8);
          }
        }
      });

      this._resolveCarCollisions();
      this.vfx.update(dt);

      if (this.finishOrbit) {
        this.cameraRig.updateOrbit(dt, this.player, 6.8, 2.25);
      } else {
        this.cameraRig.updateRace(dt, this.player, this.track);
      }

      // Windscreen rain sheeting scales smoothly with live rain & speed
      const glassWet = ws.rainIntensity * Math.min(1, 0.25 + this.player.speedKmh / 160);
      this.hud.setRainGlass(glassWet * 0.72);

      // Gentle controller haptic pulse on rumble strips
      if (this.player.surface === 'curb' && this.player.speedKmh > 30 && Math.random() < 0.25) {
        navigator.vibrate?.([14]);
      }

      // Acoustic reverb zone when passing under the start/finish gantry & grandstands
      const nearGantry = Math.hypot(this.player.x - this.track.points[this.track.startIndex].x, this.player.z - this.track.points[this.track.startIndex].z) < 42;

      this.audio.update(dt, {
        mode: this.mode,
        paused: false,
        inTunnel: nearGantry,
        rpmNorm: this.player.rpmNorm,
        speedKmh: this.player.speedKmh,
        throttle: this.player.throttle,
        boosting: this.player.boosting,
        shiftCut: this.player.shiftCutTimer > 0,
        tireSlip: this.player.tireSlip,
        surface: this.player.surface,
        cameraMode: this.cameraRig.modeIndex,
        rainIntensity: ws.rainIntensity,
      });

      if (this.mode === 'racing') {
        this.playerHealth = Math.min(100, this.playerHealth + dt * 1.4);

        const standings = this._getStandings();
        this.hud.updateTelemetry(
          dt,
          this.player,
          this.cars,
          standings,
          this.totalLaps,
          standings.indexOf(this.player) + 1,
          {
            fps: this.currentFps,
            frameMs: this.currentFrameMs,
            clockText: this.clock ? `${this.clock.getFormattedTime()} • ${this.clock.getPhaseLabel()}` : null,
            health: this.playerHealth,
          }
        );
      }
      this._renderFrame();
    }
  }

  _renderFrame() {
    if (this.postFX) {
      this.postFX.update(
        this.env.sunDir,
        this.player ? this.player.speedKmh : 0,
        this.player ? this.player.boosting : false,
        this.mode === 'racing'
      );
      this.postFX.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__APEX_GT__ = new ApexGTGame();
});
