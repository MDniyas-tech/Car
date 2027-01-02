import { PAINT_PRESETS, TIME_PRESETS, WEATHER_PRESETS } from '../config/constants.js';
import { CIRCUITS } from '../config/circuits.js';
import { formatTime } from '../utils/math.js';

export class RaceHUD {
  constructor(root, callbacks = {}) {
    this.root = root;
    this.cb = callbacks;
    this.selectedPaint = PAINT_PRESETS[0].id;
    this.selectedCircuit = CIRCUITS[0].id;
    this.selectedTime = 'golden';
    this.selectedWeather = 'clear';
    this.selectedLaps = 3;
    this.racingLineOn = true;
    this.muted = false;
    this.toastTimer = 0;

    this._renderShell();
    this._cacheRefs();
    this._bindEvents();
  }

  _renderShell() {
    const swatches = PAINT_PRESETS.map(
      (p) =>
        `<button class="paint-swatch ${p.id === this.selectedPaint ? 'active' : ''}" data-paint="${p.id}" title="${p.name}" style="background:${p.swatch}"></button>`
    ).join('');

    const timeBtns = Object.values(TIME_PRESETS)
      .map(
        (t) =>
          `<button class="seg-btn ${t.id === this.selectedTime ? 'active' : ''}" data-time="${t.id}">${t.label}</button>`
      )
      .join('');

    const weatherBtns = Object.values(WEATHER_PRESETS)
      .map(
        (w) =>
          `<button class="fx-chip weather-btn ${w.id === this.selectedWeather ? 'active' : ''}" data-weather="${w.id}">${w.label}</button>`
      )
      .join('');

    const circuitBtns = CIRCUITS.map(
      (c) =>
        `<button class="fx-chip circuit-btn ${c.id === this.selectedCircuit ? 'active' : ''}" data-circuit="${c.id}" title="${c.region}">${c.name.split(' ')[0]} · ${c.turns}T</button>`
    ).join('');

    const rpmSegs = Array.from({ length: 18 }, (_, i) => `<div class="rpm-seg" data-seg="${i}"></div>`).join('');

    this.root.innerHTML = `
      <!-- Loading Overlay -->
      <div class="loading-overlay" id="loading-overlay">
        <div class="loading-brand">APEX GT</div>
        <div class="loading-bar-wrap"><div class="loading-bar"></div></div>
        <div class="loading-text">Generating PBR Circuit &amp; Shaders</div>
      </div>

      <!-- Garage / Start Menu -->
      <div class="menu-screen" id="menu-screen">
        <div class="menu-top">
          <div class="brand-lockup">
            <div class="brand-eyebrow">WebGL2 Motorsport Simulator</div>
            <div class="brand-title">APEX <span>GT</span></div>
            <div class="brand-subtitle">Full-Grid GT3 Racing &bull; Real-Time Reflections &bull; Dynamic Lighting</div>
          </div>
          <div class="circuit-badge">
            <div class="cb-label">Circuit</div>
            <div class="cb-name" id="badge-circuit-name">${CIRCUITS[0].name.toUpperCase()}</div>
            <div class="cb-meta" id="badge-circuit-meta">${CIRCUITS[0].region} &bull; ${CIRCUITS[0].turns} Turns &bull; ${CIRCUITS[0].style}</div>
          </div>
        </div>

        <div class="menu-bottom">
          <div class="garage-panel">
            <div class="control-row">
              <div class="control-label"><span>Livery Paint</span><strong id="paint-name">${PAINT_PRESETS[0].name}</strong></div>
              <div class="swatch-row">${swatches}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Lighting Condition</span></div>
              <div class="segmented" id="time-seg">${timeBtns}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Weather Transition</span></div>
              <div class="fx-chip-row" id="weather-seg">${weatherBtns}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Select Circuit</span><strong id="circuit-style">${CIRCUITS[0].style}</strong></div>
              <div class="fx-chip-row" id="circuit-seg">${circuitBtns}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Race Distance</span></div>
              <div class="segmented" id="lap-seg">
                <button class="seg-btn" data-laps="1">1 Lap</button>
                <button class="seg-btn active" data-laps="3">3 Laps</button>
                <button class="seg-btn" data-laps="5">5 Laps</button>
              </div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Graphics Pipeline</span><strong style="color:#38bdf8;">ULTRA</strong></div>
              <div class="fx-chip-row" id="fx-chips">
                <button class="fx-chip active" data-fx="reflections">Planar Refl</button>
                <button class="fx-chip active" data-fx="bloom">Neon Bloom</button>
                <button class="fx-chip active" data-fx="godRays">God Rays</button>
                <button class="fx-chip active" data-fx="motionBlur">Motion Blur</button>
              </div>
            </div>

            <div class="menu-cta-sticky">
              <button class="race-cta" id="btn-start-race">Start Race</button>
              <button class="install-btn" id="btn-install-app" style="display:none;">&#11015; Install App on Phone</button>
            </div>
          </div>

          <div class="controls-legend">
            <div class="key-item"><span class="kbd">W/A/S/D</span> Drive</div>
            <div class="key-item"><span class="kbd">Shift</span> DRS Boost</div>
            <div class="key-item"><span class="kbd">Space</span> Handbrake</div>
            <div class="key-item"><span class="kbd">C</span> Camera</div>
            <div class="key-item"><span class="kbd">B</span> Look Behind</div>
            <div class="key-item"><span class="kbd">L</span> Racing Line</div>
            <div class="key-item"><span class="kbd">R</span> Reset Car</div>
          </div>
        </div>
      </div>

      <!-- In-Race HUD -->
      <div class="race-hud" id="race-hud">
        <div class="hud-top-left">
          <div class="race-pos-card">
            <div class="pos-block">
              <span class="pos-prefix">P</span>
              <span class="pos-value" id="hud-pos">4</span>
              <span class="pos-total">/ 6</span>
            </div>
            <div class="divider-v"></div>
            <div class="lap-block">
              <span class="micro-label">Lap</span>
              <div class="lap-value"><span id="hud-lap" style="color:#fff;font-size:1.35rem;">1</span> <span>/ <b id="hud-laps-total">3</b></span></div>
            </div>
          </div>

          <div class="timers-card">
            <div class="timer-item">
              <span class="micro-label">Current</span>
              <span class="timer-val" id="hud-time">00:00.000</span>
            </div>
            <div class="timer-item">
              <span class="micro-label">Best Lap</span>
              <span class="timer-val best" id="hud-best">--:--.---</span>
            </div>
          </div>

          <!-- AAA Integrity (Health) & Energy Meters -->
          <div class="vital-bars">
            <div class="vital-row">
              <span class="vital-lbl">HP</span>
              <div class="vital-track"><div class="vital-fill-hp" id="hud-health"></div></div>
            </div>
            <div class="vital-row">
              <span class="vital-lbl">ENG</span>
              <div class="vital-track"><div class="vital-fill-en" id="hud-energy"></div></div>
            </div>
          </div>

          <!-- Mission Objective Panel -->
          <div class="objective-card">
            <div class="micro-label">Mission Objective</div>
            <div class="obj-title" id="hud-obj-title">FINISH TOP 3 • LAP 1/3</div>
            <div class="obj-sub" id="hud-obj-sub">Hold Space to Drift • Shift DRS</div>
          </div>
        </div>

        <div class="hud-top-right">
          <div style="display:flex;gap:6px;align-items:center;">
            <div class="fps-badge" id="hud-clock" style="color:#fde68a;">17:45 • GOLDEN</div>
            <div class="fps-badge" id="hud-fps">60 FPS</div>
          </div>
          <div class="minimap-wrap circular">
            <svg id="minimap-svg" viewBox="-10 -10 120 120">
              <path id="minimap-path" fill="none" stroke="rgba(56,189,248,0.42)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
              <g id="minimap-dots"></g>
            </svg>
          </div>
          <div class="quick-actions">
            <button class="icon-btn active" id="btn-line" title="Toggle Racing Line (L)">Line</button>
            <button class="icon-btn" id="btn-cam" title="Switch Camera (C)">Chase</button>
            <button class="icon-btn" id="btn-rear" title="Hold or click to Look Behind (B / Tab)">Rear</button>
            <button class="icon-btn" id="btn-photo" title="Photo Mode (P)">Photo</button>
            <button class="icon-btn" id="btn-touch" title="Toggle On-Screen Touch Controls">Touch</button>
            <button class="icon-btn" id="btn-mute" title="Toggle Audio (M)">SFX</button>
            <button class="icon-btn" id="btn-fs" title="Toggle Fullscreen">&#9974;</button>
            <button class="icon-btn" id="btn-hud-toggle" title="Show/Hide HUD">HUD</button>
            <button class="icon-btn" id="btn-pause" title="Pause &amp; Settings (Esc)">Pause</button>
          </div>
        </div>

        <div class="start-lights-wrap" id="start-lights-wrap">
          <div class="gantry-box">
            <div class="light-pod" data-pod="0"></div>
            <div class="light-pod" data-pod="1"></div>
            <div class="light-pod" data-pod="2"></div>
            <div class="light-pod" data-pod="3"></div>
            <div class="light-pod" data-pod="4"></div>
          </div>
        </div>

        <div class="banner-toast" id="banner-toast">GO!</div>
        <div class="wrong-way" id="wrong-way">&#9888; WRONG WAY</div>
        <div class="slipstream-tag" id="slipstream-tag">SLIPSTREAM</div>
        <div class="drift-tag" id="drift-tag">DRIFT</div>

        <div class="hud-bottom-left">
          <span>CAM: <strong id="hud-cam-label">CHASE</strong></span>
          <span>&bull;</span>
          <span><span class="kbd">SPACE</span> Drift</span>
          <span>&bull;</span>
          <span><span class="kbd">SHIFT</span> DRS</span>
          <span>&bull;</span>
          <span><span class="kbd">C</span> Cycle</span>
          <span><span class="kbd">R</span> Reset</span>
        </div>

        <div class="speed-cluster">
          <div class="rpm-bar-wrap" id="rpm-bar">${rpmSegs}</div>
          <div class="speed-main">
            <div class="speed-num-wrap">
              <div class="speed-num" id="hud-speed">0</div>
              <div class="speed-unit">KM / H</div>
            </div>
            <div class="gear-badge">
              <span class="gb-lbl">GEAR</span>
              <span class="gb-val" id="hud-gear">1</span>
            </div>
          </div>
          <div class="boost-row">
            <span class="boost-lbl">DRS</span>
            <div class="boost-track"><div class="boost-fill" id="hud-boost"></div></div>
          </div>
          <div class="pedal-row">
            <div class="pedal-bar"><div class="pedal-fill-thr" id="hud-thr"></div></div>
            <div class="pedal-bar"><div class="pedal-fill-brk" id="hud-brk"></div></div>
          </div>
        </div>

        <!-- Multi-Touch Mobile Racing Buttons (auto-shown on phones/tablets, toggleable via Touch button) -->
        <div class="touch-controls" id="touch-controls" aria-label="Touch driving controls">
          <div class="touch-left">
            <button class="touch-btn steer-btn" data-key="KeyA" aria-label="Steer Left">&#9664;</button>
            <button class="touch-btn steer-btn" data-key="KeyD" aria-label="Steer Right">&#9654;</button>
          </div>
          <div class="touch-right">
            <div class="touch-row-top">
              <button class="touch-btn action-btn drs-btn" data-key="ShiftLeft" aria-label="Nitro Boost">NITRO</button>
              <button class="touch-btn action-btn drift-btn" data-key="Space" aria-label="Drift">DRIFT</button>
            </div>
            <div class="touch-row-bot touch-pedals">
              <button class="touch-btn race-pedal brk-pedal" data-key="KeyS" aria-label="Brake or Reverse Pedal">
                <span class="pedal-face">
                  <span class="pedal-slot"></span>
                  <span class="pedal-slot"></span>
                  <span class="pedal-slot"></span>
                </span>
                <span class="pedal-lbl">BRAKE</span>
              </button>
              <button class="touch-btn race-pedal gas-pedal" data-key="KeyW" aria-label="Accelerator Gas Pedal">
                <span class="pedal-face">
                  <span class="pedal-slot"></span>
                  <span class="pedal-slot"></span>
                  <span class="pedal-slot"></span>
                  <span class="pedal-slot"></span>
                </span>
                <span class="pedal-lbl">GAS</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pause & Settings Modal -->
      <div class="modal-overlay" id="pause-modal">
        <div class="modal-card">
          <div class="modal-title">Paused &amp; Settings</div>
          <div class="modal-subtitle">Tune graphics, audio &amp; camera shake in real time.</div>

          <div class="settings-grid">
            <div class="micro-label">Graphics Pipeline</div>
            <div class="settings-chips">
              <button class="fx-chip active" data-p-fx="reflections">Reflections</button>
              <button class="fx-chip active" data-p-fx="bloom">Neon Bloom</button>
              <button class="fx-chip active" data-p-fx="godRays">God Rays</button>
              <button class="fx-chip active" data-p-fx="motionBlur">Motion Blur</button>
              <button class="fx-chip active" data-p-fx="ao">Ambient AO</button>
              <button class="fx-chip active" data-p-fx="energyFX">Energy FX</button>
              <button class="fx-chip active" data-p-fx="cityLife">Living City</button>
            </div>
            <div class="setting-row">
              <span>Camera Shake (<b id="opt-shake-val">100%</b>)</span>
              <input type="range" id="opt-shake" min="0" max="150" value="100" />
            </div>
            <div class="setting-row">
              <span>Time of Day (<b id="opt-clock-val">17:45</b>)</span>
              <input type="range" id="opt-clock" min="0" max="24" step="0.1" value="17.75" />
            </div>
            <div class="setting-row">
              <span>Auto Day-Night Cycle</span>
              <button class="fx-chip active" id="opt-auto-cycle" style="width:90px;">ON</button>
            </div>
            <div class="setting-row">
              <span>Color Grade</span>
              <div class="fx-chip-row" style="width:225px;grid-template-columns:repeat(4,1fr);" id="opt-grade">
                <button class="fx-chip active" data-cg="cinema">Cinema</button>
                <button class="fx-chip" data-cg="vivid">Vivid</button>
                <button class="fx-chip" data-cg="desert">Warm</button>
                <button class="fx-chip" data-cg="noir">Noir</button>
              </div>
            </div>
            <div class="setting-row">
              <span>Traffic Density</span>
              <div class="fx-chip-row" style="width:190px;" id="opt-traffic">
                <button class="fx-chip" data-td="off">Off</button>
                <button class="fx-chip" data-td="low">Low</button>
                <button class="fx-chip" data-td="medium">Med</button>
                <button class="fx-chip active" data-td="high">High</button>
              </div>
            </div>
          </div>

          <div class="settings-grid">
            <div class="micro-label">Audio Settings</div>
            <div class="setting-row">
              <span>Master Volume</span>
              <input type="range" id="opt-volume" min="0" max="100" value="65" />
            </div>
          </div>

          <div class="modal-actions">
            <button class="btn-primary" id="btn-resume">Resume</button>
            <button class="btn-secondary" id="btn-restart-pause">Restart</button>
          </div>
          <button class="btn-secondary" id="btn-garage-pause">Back to Garage</button>
        </div>
      </div>

      <!-- Photo Mode Panel -->
      <div class="photo-panel" id="photo-panel">
        <div class="control-label"><span>Photo Mode &bull; WASD Orbit / Q-E Pitch</span><button class="icon-btn" id="btn-photo-exit">Exit (P)</button></div>
        <div class="setting-row"><span>FOV</span><input type="range" id="ph-fov" min="22" max="82" value="42" /></div>
        <div class="setting-row"><span>Depth of Field</span><input type="range" id="ph-dof" min="0" max="100" value="0" /></div>
        <div class="setting-row"><span>Exposure</span><input type="range" id="ph-exp" min="50" max="160" value="100" /></div>
        <div class="modal-actions">
          <button class="btn-secondary" id="btn-photo-hud">Hide HUD</button>
          <button class="btn-primary" id="btn-photo-done">Resume</button>
        </div>
      </div>

      <!-- Optional ?perf=1 Overlay -->
      <div class="perf-overlay" id="perf-overlay" style="display:none;">PERF</div>

      <!-- Race Results Modal -->
      <div class="modal-overlay" id="results-modal">
        <div class="modal-card">
          <div class="modal-title" id="res-title">Race Complete</div>
          <div class="modal-subtitle" id="res-subtitle">Autodromo Verde Grand Prix</div>
          <div class="stats-strip">
            <div class="stat-box"><div class="micro-label">Finish</div><div class="sv" id="res-pos">P1</div></div>
            <div class="stat-box"><div class="micro-label">Best Lap</div><div class="sv" id="res-best">--:--</div></div>
            <div class="stat-box"><div class="micro-label">Top Speed</div><div class="sv" id="res-top">0 km/h</div></div>
          </div>
          <div class="results-table" id="results-table"></div>
          <div class="modal-actions">
            <button class="btn-primary" id="btn-race-again">Race Again</button>
            <button class="btn-secondary" id="btn-garage-res">Garage</button>
          </div>
        </div>
      </div>
    `;
  }

  _cacheRefs() {
    const q = (id) => this.root.querySelector(`#${id}`);
    this.elLoading = q('loading-overlay');
    this.elMenu = q('menu-screen');
    this.elRaceHud = q('race-hud');
    this.elPaintName = q('paint-name');
    this.elPos = q('hud-pos');
    this.elLap = q('hud-lap');
    this.elLapsTotal = q('hud-laps-total');
    this.elTime = q('hud-time');
    this.elBest = q('hud-best');
    this.elSpeed = q('hud-speed');
    this.elGear = q('hud-gear');
    this.elBoost = q('hud-boost');
    this.elThr = q('hud-thr');
    this.elBrk = q('hud-brk');
    this.elHealth = q('hud-health');
    this.elEnergy = q('hud-energy');
    this.elObjTitle = q('hud-obj-title');
    this.elObjSub = q('hud-obj-sub');
    this.elFps = q('hud-fps');
    this.elClock = q('hud-clock');
    this.elOptClock = q('opt-clock');
    this.elOptClockVal = q('opt-clock-val');
    this.elCamLabel = q('hud-cam-label');
    this.elBtnCam = q('btn-cam');
    this.elBtnLine = q('btn-line');
    this.elBtnMute = q('btn-mute');
    this.elBtnHudToggle = q('btn-hud-toggle');
    this.hudManuallyShown = false;
    this.elBtnTouch = q('btn-touch');
    this.elBtnInstall = q('btn-install-app');
    this.elTouchControls = q('touch-controls');
    this.elWrongWay = q('wrong-way');
    this.elSlipstream = q('slipstream-tag');
    this.elDriftTag = q('drift-tag');
    this.elLightsWrap = q('start-lights-wrap');
    this.elToast = q('banner-toast');
    this.elPauseModal = q('pause-modal');
    this.elResultsModal = q('results-modal');
    this.elResultsTable = q('results-table');
    this.elResTitle = q('res-title');
    this.elResSubtitle = q('res-subtitle');
    this.elResPos = q('res-pos');
    this.elResBest = q('res-best');
    this.elResTop = q('res-top');
    this.elPerfOverlay = q('perf-overlay');
    this.elPhotoPanel = q('photo-panel');
    this.elRainGlass = document.getElementById('rain-glass');
    this.elSpeedLines = document.getElementById('speed-lines');

    this.rpmSegs = Array.from(this.root.querySelectorAll('.rpm-seg'));
    this.lightPods = Array.from(this.root.querySelectorAll('.light-pod'));
    this.minimapPath = q('minimap-path');
    this.minimapDots = q('minimap-dots');
    this.dotEls = [];
    this.mapTransform = null;
  }

  _bindEvents() {
    this.root.querySelectorAll('.paint-swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.paint;
        const preset = PAINT_PRESETS.find((p) => p.id === id);
        if (!preset) return;
        this.selectedPaint = id;
        this.elPaintName.textContent = preset.name;
        this.root.querySelectorAll('.paint-swatch').forEach((b) => b.classList.toggle('active', b === btn));
        this.cb.onPaintChange?.(preset);
      });
    });

    this.root.querySelectorAll('#time-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedTime = btn.dataset.time;
        this.root.querySelectorAll('#time-seg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this.cb.onTimeChange?.(this.selectedTime);
      });
    });

    this.root.querySelectorAll('#weather-seg .weather-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedWeather = btn.dataset.weather;
        this.root.querySelectorAll('#weather-seg .weather-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this.cb.onWeatherChange?.(this.selectedWeather);
      });
    });

    this.root.querySelectorAll('#lap-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedLaps = parseInt(btn.dataset.laps, 10);
        this.root.querySelectorAll('#lap-seg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this.cb.onLapsChange?.(this.selectedLaps);
      });
    });

    this.root.querySelectorAll('.fx-chip:not(.weather-btn)').forEach((chip) => {
      chip.addEventListener('click', () => {
        const on = !chip.classList.contains('active');
        chip.classList.toggle('active', on);
        this.cb.onToggleFX?.(chip.dataset.fx, on);
      });
    });

    this.root.querySelector('#btn-start-race').addEventListener('click', () => this.cb.onStartRace?.());

    this.root.querySelectorAll('#circuit-seg .circuit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.circuit;
        const c = CIRCUITS.find((x) => x.id === id);
        if (!c) return;
        this.selectedCircuit = id;
        this.root.querySelectorAll('#circuit-seg .circuit-btn').forEach((b) => b.classList.toggle('active', b === btn));
        const bn = this.root.querySelector('#badge-circuit-name');
        const bm = this.root.querySelector('#badge-circuit-meta');
        const bs = this.root.querySelector('#circuit-style');
        if (bn) bn.textContent = c.name.toUpperCase();
        if (bm) bm.innerHTML = `${c.region} &bull; ${c.turns} Turns &bull; ${c.style}`;
        if (bs) bs.textContent = c.style;
        this.cb.onCircuitChange?.(c);
      });
    });
    const btnRear = this.root.querySelector('#btn-rear');
    if (btnRear) {
      let toggleRear = false;
      btnRear.addEventListener('click', () => {
        toggleRear = !toggleRear;
        btnRear.classList.toggle('active', toggleRear);
        this.cb.onLookBehind?.(toggleRear);
      });
    }
    const btnPhoto = this.root.querySelector('#btn-photo');
    if (btnPhoto) btnPhoto.addEventListener('click', () => this.cb.onTogglePhoto?.());
    const btnPhotoExit = this.root.querySelector('#btn-photo-exit');
    if (btnPhotoExit) btnPhotoExit.addEventListener('click', () => this.cb.onTogglePhoto?.());
    const btnPhotoDone = this.root.querySelector('#btn-photo-done');
    if (btnPhotoDone) btnPhotoDone.addEventListener('click', () => this.cb.onTogglePhoto?.());
    const btnPhotoHud = this.root.querySelector('#btn-photo-hud');
    if (btnPhotoHud) {
      btnPhotoHud.addEventListener('click', () => {
        this.elRaceHud.style.opacity = this.elRaceHud.style.opacity === '0' ? '1' : '0';
      });
    }
    const phFov = this.root.querySelector('#ph-fov');
    const phDof = this.root.querySelector('#ph-dof');
    const phExp = this.root.querySelector('#ph-exp');
    const pushPhoto = () => this.cb.onPhotoChange?.({
      fov: phFov ? parseFloat(phFov.value) : 42,
      dof: phDof ? parseFloat(phDof.value) / 100 : 0,
      exposure: phExp ? parseFloat(phExp.value) / 100 : 1.0,
    });
    phFov?.addEventListener('input', pushPhoto);
    phDof?.addEventListener('input', pushPhoto);
    phExp?.addEventListener('input', pushPhoto);

    this.elBtnCam.addEventListener('click', () => this.cb.onCycleCamera?.());
    this.elBtnLine.addEventListener('click', () => {
      this.racingLineOn = !this.racingLineOn;
      this.elBtnLine.classList.toggle('active', this.racingLineOn);
      this.cb.onToggleLine?.(this.racingLineOn);
    });
    this.elBtnMute.addEventListener('click', () => {
      this.muted = !this.muted;
      this.elBtnMute.textContent = this.muted ? 'MUTE' : 'SFX';
      this.elBtnMute.classList.toggle('active', !this.muted);
      this.cb.onToggleMute?.(this.muted);
    });
    if (this.elBtnInstall) {
      this.elBtnInstall.addEventListener('click', () => this.cb.onInstallApp?.());
    }
    if (this.elBtnTouch && this.elTouchControls) {
      const autoTouch =
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
        'ontouchstart' in window ||
        window.innerWidth <= 900;
      if (autoTouch) {
        this.elTouchControls.classList.add('force-show');
        this.elBtnTouch.classList.add('active');
      }
      this.elBtnTouch.addEventListener('click', () => {
        const on = !this.elTouchControls.classList.contains('force-show');
        this.elTouchControls.classList.toggle('force-show', on);
        this.elTouchControls.classList.toggle('force-hide', !on);
        this.elBtnTouch.classList.toggle('active', on);
      });
    }

    // True multi-touch virtual racing buttons (supports holding Gas + Steer + Drift together!)
    this.root.querySelectorAll('.touch-btn[data-key]').forEach((btn) => {
      const code = btn.dataset.key;
      const activeIds = new Set();
      const sync = () => {
        const pressed = activeIds.size > 0;
        btn.classList.toggle('pressed', pressed);
        this.cb.onVirtualKey?.(code, pressed);
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.setPointerCapture?.(e.pointerId);
        activeIds.add(e.pointerId);
        sync();
      });
      const release = (e) => {
        if (activeIds.delete(e.pointerId)) sync();
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
    this.root.querySelector('#btn-fs').addEventListener('click', () => this.cb.onToggleFullscreen?.());
    this.root.querySelector('#btn-pause').addEventListener('click', () => this.cb.onTogglePause?.());
    if (this.elBtnHudToggle) {
      this.elBtnHudToggle.addEventListener('click', () => {
        this.hudManuallyShown = !this.hudManuallyShown;
        this.elRaceHud.classList.toggle('clean-view', !this.hudManuallyShown);
        this.elBtnHudToggle.classList.toggle('active', this.hudManuallyShown);
      });
    }
    this.root.querySelector('#btn-resume').addEventListener('click', () => this.cb.onTogglePause?.());
    this.root.querySelector('#btn-restart-pause').addEventListener('click', () => this.cb.onStartRace?.());
    this.root.querySelector('#btn-garage-pause').addEventListener('click', () => this.cb.onReturnGarage?.());
    this.root.querySelector('#btn-race-again').addEventListener('click', () => this.cb.onStartRace?.());
    this.root.querySelector('#btn-garage-res').addEventListener('click', () => this.cb.onReturnGarage?.());

    // Pause menu Graphics & Audio settings
    this.root.querySelectorAll('[data-p-fx]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const on = !chip.classList.contains('active');
        chip.classList.toggle('active', on);
        this.cb.onToggleFX?.(chip.dataset.pFx, on);
      });
    });

    const optShake = this.root.querySelector('#opt-shake');
    const optShakeVal = this.root.querySelector('#opt-shake-val');
    if (optShake) {
      optShake.addEventListener('input', () => {
        if (optShakeVal) optShakeVal.textContent = `${optShake.value}%`;
        this.cb.onShakeChange?.(parseFloat(optShake.value) / 100);
      });
    }
    const optVol = this.root.querySelector('#opt-volume');
    if (optVol) {
      optVol.addEventListener('input', () => {
        this.cb.onVolumeChange?.(parseFloat(optVol.value) / 100);
      });
    }
    this.root.querySelectorAll('#opt-grade [data-cg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.root.querySelectorAll('#opt-grade [data-cg]').forEach((b) => b.classList.toggle('active', b === btn));
        this.cb.onColorGrade?.(btn.dataset.cg);
      });
    });
    this.root.querySelectorAll('#opt-traffic [data-td]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.root.querySelectorAll('#opt-traffic [data-td]').forEach((b) => b.classList.toggle('active', b === btn));
        this.cb.onTrafficDensity?.(btn.dataset.td);
      });
    });

    if (this.elOptClock) {
      this.elOptClock.addEventListener('input', () => {
        const h = parseFloat(this.elOptClock.value);
        const hh = Math.floor(h) % 24;
        const mm = Math.floor((h % 1) * 60);
        if (this.elOptClockVal) {
          this.elOptClockVal.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
        }
        this.cb.onClockScrub?.(h);
      });
    }
    const autoBtn = this.root.querySelector('#opt-auto-cycle');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        const on = !autoBtn.classList.contains('active');
        autoBtn.classList.toggle('active', on);
        autoBtn.textContent = on ? 'ON' : 'OFF';
        this.cb.onAutoCycleToggle?.(on);
      });
    }
  }

  hideLoading() {
    this.elLoading.classList.add('hidden');
  }

  setupMinimap(points, bounds, cars) {
    const pad = 6;
    const width = Math.max(1, bounds.maxX - bounds.minX);
    const height = Math.max(1, bounds.maxZ - bounds.minZ);
    const scale = (100 - pad * 2) / Math.max(width, height);
    const ox = (100 - width * scale) * 0.5;
    const oz = (100 - height * scale) * 0.5;
    this.mapTransform = (x, z) => ({
      mx: (x - bounds.minX) * scale + ox,
      my: (z - bounds.minZ) * scale + oz,
    });

    const d = points
      .map((p, i) => {
        const { mx, my } = this.mapTransform(p.x, p.z);
        return `${i === 0 ? 'M' : 'L'}${mx.toFixed(1)},${my.toFixed(1)}`;
      })
      .join(' ') + ' Z';
    this.minimapPath.setAttribute('d', d);

    this.minimapDots.innerHTML = '';
    this.dotEls = cars.map((car) => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', car.isPlayer ? '4.8' : '3.3');
      circle.setAttribute('fill', car.isPlayer ? '#ff4a2e' : '#e2e8f0');
      circle.setAttribute('stroke', car.isPlayer ? '#ffffff' : '#0f172a');
      circle.setAttribute('stroke-width', car.isPlayer ? '1.6' : '0.8');
      this.minimapDots.appendChild(circle);
      return circle;
    });
  }

  setMode(mode) {
    this.elMenu.classList.toggle('hidden', mode !== 'menu');
    this.elRaceHud.classList.toggle('visible', mode === 'countdown' || mode === 'racing' || mode === 'paused');
    // Automatically hide all HUD telemetry once the race starts (keeps touch pedals + tiny HUD/Pause toggle!)
    if (mode === 'countdown') {
      this.hudManuallyShown = false;
      this.elBtnHudToggle?.classList.remove('active');
    }
    this.elRaceHud.classList.toggle('clean-view', mode === 'racing' && !this.hudManuallyShown);
    this.elPauseModal.classList.toggle('visible', mode === 'paused');
    this.elResultsModal.classList.toggle('visible', mode === 'finished');
    if (mode !== 'countdown') this.elLightsWrap.classList.remove('visible');
    if (mode !== 'racing') {
      this.elSpeedLines.style.opacity = '0';
    }
  }

  setPhotoVisible(on) {
    if (this.elPhotoPanel) this.elPhotoPanel.classList.toggle('visible', on);
    if (!on && this.elRaceHud) this.elRaceHud.style.opacity = '';
  }

  updatePerfOverlay(text) {
    if (this.elPerfOverlay) {
      this.elPerfOverlay.style.display = 'block';
      this.elPerfOverlay.textContent = text;
    }
  }

  setRainGlass(opacity) {
    if (this.elRainGlass) this.elRainGlass.style.opacity = String(Math.max(0, Math.min(0.85, opacity)));
  }

  setInstallAvailable(show) {
    if (this.elBtnInstall) {
      this.elBtnInstall.style.display = show ? 'flex' : 'none';
    }
  }

  setRearActive(on) {
    const b = this.root.querySelector('#btn-rear');
    if (b) b.classList.toggle('active', !!on);
  }

  setCameraLabel(label) {
    this.elCamLabel.textContent = label;
    this.elBtnCam.textContent = label;
  }

  syncLineToggle(on) {
    this.racingLineOn = on;
    this.elBtnLine.classList.toggle('active', on);
  }

  syncMuteToggle(muted) {
    this.muted = muted;
    this.elBtnMute.textContent = muted ? 'MUTE' : 'SFX';
    this.elBtnMute.classList.toggle('active', !muted);
  }

  setStartLights(redCount, isGreen = false, visible = true) {
    this.elLightsWrap.classList.toggle('visible', visible);
    this.lightPods.forEach((pod, i) => {
      pod.classList.remove('red', 'green');
      if (isGreen) pod.classList.add('green');
      else if (i < redCount) pod.classList.add('red');
    });
  }

  showToast(text, duration = 1.6) {
    this.elToast.textContent = text;
    this.elToast.classList.add('visible');
    this.toastTimer = duration;
  }

  updateTelemetry(dt, player, allCars, standings, totalLaps, position, extra = null) {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.elToast.classList.remove('visible');
    }

    if (extra) {
      if (this.elFps && extra.fps !== undefined) {
        this.elFps.textContent = `${extra.fps} FPS • ${extra.frameMs}ms`;
      }
      if (this.elClock && extra.clockText) {
        this.elClock.textContent = extra.clockText;
      }
      if (this.elHealth && extra.health !== undefined) {
        this.elHealth.style.width = `${Math.round(extra.health)}%`;
      }
      if (this.elEnergy) {
        this.elEnergy.style.width = `${Math.round(Math.max(0, Math.min(1, player.boostFuel)) * 100)}%`;
      }
      if (this.elObjTitle) {
        const lapCur = Math.max(1, Math.min(totalLaps, player.lap || 1));
        this.elObjTitle.textContent = position <= 3
          ? `HOLD P${position} • LAP ${lapCur}/${totalLaps}`
          : `REACH TOP 3 • LAP ${lapCur}/${totalLaps}`;
        if (this.elObjSub) this.elObjSub.textContent = 'Hold Space to Drift • Shift DRS';
      }
    }

    this.elPos.textContent = String(position);
    this.elLap.textContent = String(Math.max(1, Math.min(totalLaps, player.lap || 1)));
    this.elLapsTotal.textContent = String(totalLaps);
    this.elTime.textContent = formatTime(player.currentLapTime);
    this.elBest.textContent = formatTime(player.bestLapTime);

    this.elSpeed.textContent = String(Math.round(player.speedKmh));
    this.elGear.textContent = player.gear === 0 ? 'R' : String(player.gear);
    this.elBoost.style.transform = `scaleX(${Math.max(0, Math.min(1, player.boostFuel))})`;
    this.elThr.style.width = `${Math.round(player.throttle * 100)}%`;
    this.elBrk.style.width = `${Math.round(player.braking * 100)}%`;

    const lit = Math.round(player.rpmNorm * this.rpmSegs.length);
    this.rpmSegs.forEach((seg, i) => {
      seg.className = 'rpm-seg';
      if (i < lit) {
        if (i < 10) seg.classList.add('on-low');
        else if (i < 14) seg.classList.add('on-mid');
        else seg.classList.add('on-high');
      }
    });

    this.elWrongWay.classList.toggle('visible', player.wrongWay);
    this.elSlipstream.classList.toggle('visible', player.slipstreaming);
    if (this.elDriftTag) this.elDriftTag.classList.toggle('visible', !!player.drifting && player.speedKmh > 18);

    // Subtle speed vignette when screaming past 230 km/h or using DRS boost
    const warp = Math.max(0, (player.speedKmh - 210) / 130) + (player.boosting ? 0.35 : 0);
    this.elSpeedLines.style.opacity = String(Math.min(0.9, warp));

    // Update minimap car markers
    if (this.mapTransform) {
      allCars.forEach((car, i) => {
        const dot = this.dotEls[i];
        if (!dot) return;
        const { mx, my } = this.mapTransform(car.x, car.z);
        dot.setAttribute('cx', mx.toFixed(1));
        dot.setAttribute('cy', my.toFixed(1));
        if (car.isPlayer) this.minimapDots.appendChild(dot); // always on top
      });
    }
    void standings;
  }

  showResults(standings, player, raceTime, circuitName = 'Autodromo Verde') {
    const pos = standings.indexOf(player) + 1;
    const titles = ['Victory!', 'Runner-Up!', 'Podium Finish!'];
    this.elResTitle.textContent = pos <= 3 ? titles[pos - 1] : `Finished P${pos}`;
    this.elResSubtitle.textContent = `Total Time: ${formatTime(raceTime)} • ${circuitName}`;
    this.elResPos.textContent = `P${pos}`;
    this.elResBest.textContent = formatTime(player.bestLapTime);
    this.elResTop.textContent = `${Math.round(player.topSpeedKmh)} km/h`;

    this.elResultsTable.innerHTML = standings
      .map((car, i) => {
        const col = '#' + car.colorHex.toString(16).padStart(6, '0');
        const timeStr = car.finished
          ? formatTime(car.finishTime)
          : `+${((player.totalProgress - car.totalProgress) * 32).toFixed(1)}s`;
        return `
          <div class="result-row ${car.isPlayer ? 'player' : ''}">
            <div class="result-pos">P${i + 1}</div>
            <div class="result-dot" style="background:${col}"></div>
            <div>${car.name}${car.isPlayer ? ' (You)' : ''}</div>
            <div class="result-time">${i === 0 && car.finished ? formatTime(car.finishTime) : timeStr}</div>
          </div>
        `;
      })
      .join('');
    this.setMode('finished');
  }
}
