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
    this.racingLineOn = false;
    this.muted = false;
    this.toastTimer = 0;
    this.steerMode = 'buttons';
    this.tiltSensitivity = 1.0;
    this.wheelAngle = 0;
    this.wheelValue = 0;
    this.wheelDragging = false;
    this.tiltValue = 0;
    this.tiltZero = 0;
    this.lastTiltRaw = 0;
    this.tiltActive = false;
    this.tiltStatus = '';
    this._wheelRaf = 0;
    this._onDeviceOrient = (e) => this._handleDeviceOrientation(e);

    try {
      const savedMode = localStorage.getItem('apexgt_steer_mode');
      if (savedMode === 'buttons' || savedMode === 'wheel' || savedMode === 'tilt') {
        this.steerMode = savedMode;
      }
      const savedSens = parseFloat(localStorage.getItem('apexgt_tilt_sens'));
      if (Number.isFinite(savedSens) && savedSens >= 0.5 && savedSens <= 2.0) {
        this.tiltSensitivity = savedSens;
      }
    } catch { /* ignore storage restrictions */ }

    this._renderShell();
    this._cacheRefs();
    this._bindEvents();
    this.setSteerMode(this.steerMode, { silent: true, fromInit: true });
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

    // Build authentic NFS Most Wanted (2005) curved tachometer ticks & 0-9 numerals
    const mwTicks = [];
    const mwLabels = [];
    const cx = 110;
    const cy = 110;
    const startDeg = -225; // bottom-left (0 RPM)
    const sweepDeg = 270;  // sweeps clockwise to bottom-right (9000 RPM)
    const majorCount = 9;
    const minorTotal = 36;
    for (let i = 0; i <= minorTotal; i++) {
      const frac = i / minorTotal;
      const deg = startDeg + frac * sweepDeg;
      const rad = (deg * Math.PI) / 180;
      const isMajor = i % 4 === 0;
      const isRed = i >= 28; // 7k–9k redline zone!
      const rOut = 92;
      const rIn = isMajor ? 79 : 85;
      const x1 = (cx + Math.cos(rad) * rIn).toFixed(1);
      const y1 = (cy + Math.sin(rad) * rIn).toFixed(1);
      const x2 = (cx + Math.cos(rad) * rOut).toFixed(1);
      const y2 = (cy + Math.sin(rad) * rOut).toFixed(1);
      const col = isRed ? (isMajor ? '#ff3b1f' : '#ff6b35') : (isMajor ? '#fff7ed' : 'rgba(255,237,213,0.62)');
      mwTicks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${isMajor ? 2.8 : 1.5}" stroke-linecap="round"/>`);
      if (isMajor) {
        const num = i / 4;
        const rTxt = 66;
        const tx = (cx + Math.cos(rad) * rTxt).toFixed(1);
        const ty = (cy + Math.sin(rad) * rTxt + 4).toFixed(1);
        mwLabels.push(`<text x="${tx}" y="${ty}" text-anchor="middle" fill="${isRed ? '#ff5733' : '#fde68a'}" font-size="${num === 0 || num === majorCount ? 12 : 13}" font-weight="800" font-style="italic" font-family="Rajdhani, sans-serif">${num}</text>`);
      }
    }
    const mwTicksSvg = mwTicks.join('');
    const mwLabelsSvg = mwLabels.join('');

    // Build crisp 180° Semi-Circle tachometer ticks & 0-9 numerals for mobile phones!
    const smTicks = [];
    const smLabels = [];
    const scx = 120;
    const scy = 114;
    for (let i = 0; i <= 36; i++) {
      const frac = i / 36;
      const deg = -180 + frac * 180; // left (0) over top to right (9)
      const rad = (deg * Math.PI) / 180;
      const isMajor = i % 4 === 0;
      const isRed = i >= 28;
      const rOut = 98;
      const rIn = isMajor ? 82 : 89;
      const x1 = (scx + Math.cos(rad) * rIn).toFixed(1);
      const y1 = (scy + Math.sin(rad) * rIn).toFixed(1);
      const x2 = (scx + Math.cos(rad) * rOut).toFixed(1);
      const y2 = (scy + Math.sin(rad) * rOut).toFixed(1);
      const col = isRed ? (isMajor ? '#ff3b1f' : '#ff6b35') : (isMajor ? '#fff7ed' : 'rgba(255,237,213,0.65)');
      smTicks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${isMajor ? 3.2 : 1.7}" stroke-linecap="round"/>`);
      if (isMajor) {
        const num = i / 4;
        const rTxt = 68;
        const tx = (scx + Math.cos(rad) * rTxt).toFixed(1);
        const ty = (scy + Math.sin(rad) * rTxt + 4).toFixed(1);
        smLabels.push(`<text x="${tx}" y="${ty}" text-anchor="middle" fill="${isRed ? '#ff5733' : '#fde68a'}" font-size="13" font-weight="800" font-style="italic" font-family="Rajdhani, sans-serif">${num}</text>`);
      }
    }
    const smTicksSvg = smTicks.join('');
    const smLabelsSvg = smLabels.join('');

    this.root.innerHTML = `
      <!-- Studio Monkey Racing Logo Intro / Loading Overlay -->
      <div class="loading-overlay" id="loading-overlay">
        <div class="logo-stage">
          <div class="logo-emblem-wrap">
            <img class="logo-monkey-img" src="/logo-monkey-v2.jpg" alt="APEX GT Monkey Racing Logo" />
            <div class="logo-sheen" aria-hidden="true"></div>
          </div>
          <div class="loading-eyebrow">Monkey Motorsport</div>
          <div class="loading-brand">APEX GT</div>
          <div class="loading-bar-wrap"><div class="loading-bar"></div></div>
          <div class="loading-text">Starting Engines &amp; Shaders</div>
          <div class="logo-sound-hint" id="logo-sound-hint">Tap anywhere for intro sound</div>
        </div>
      </div>

      <!-- Garage / Start Menu -->
      <div class="menu-screen" id="menu-screen">
        <div class="menu-top">
          <div class="brand-lockup">
            <div class="brand-lockup-row">
              <img class="brand-monkey-badge" src="/logo-monkey-v2.jpg" alt="Monkey Racing Emblem" />
              <div>
                <div class="brand-eyebrow">Monkey Motorsport</div>
                <div class="brand-title">APEX <span>GT</span></div>
              </div>
            </div>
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
              <div class="control-label"><span>Steering Mode</span><strong id="menu-steer-lbl">Buttons</strong></div>
              <div class="segmented" id="menu-steer-seg">
                <button class="seg-btn active" data-steer-mode="buttons">Buttons</button>
                <button class="seg-btn" data-steer-mode="wheel">Wheel</button>
                <button class="seg-btn" data-steer-mode="tilt">Tilt</button>
              </div>
            </div>

            <div class="menu-cta-sticky">
              <button class="race-cta" id="btn-start-race">Start Race</button>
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
              <span class="pos-value" id="hud-pos">7</span>
              <span class="pos-total" id="hud-pos-total">/ 12</span>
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
            <button class="icon-btn" id="btn-line" title="Toggle Racing Line (L)">Line</button>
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

        <div class="pos-corner" id="pos-corner" aria-label="Race Position">
          <span class="pc-p">P</span><span class="pc-num" id="pc-num">7</span><span class="pc-tot" id="pc-tot">/ 12</span>
        </div>

        <!-- Always-visible live Lap Counter pill tucked cleanly beneath the circular minimap -->
        <div class="lap-corner" id="lap-corner" aria-label="Current Lap">
          <span class="lc-lbl">LAP</span>
          <span class="lc-cur" id="lc-cur">1</span>
          <span class="lc-sep">/</span>
          <span class="lc-tot" id="lc-tot">3</span>
        </div>

        <!-- Always-visible Right-Side Nitrous Oxide (N2O) Bottle Gauge -->
        <div class="nitro-meter nitro-bottle" id="nitro-meter" aria-label="Nitrous Bottle Gauge">
          <div class="nb-valve">
            <span class="nb-knob"></span>
            <span class="nb-neck"></span>
            <span class="nb-gauge"></span>
          </div>
          <div class="nb-tank">
            <div class="nm-track nb-window">
              <div class="nm-fill nb-liquid" id="nm-fill"></div>
              <div class="nb-ticks" aria-hidden="true"></div>
            </div>
            <div class="nb-label">N<sub>2</sub>O</div>
            <div class="nb-shine" aria-hidden="true"></div>
          </div>
          <div class="nm-meta nb-meta">
            <span class="nm-pct" id="nm-pct">100</span><span class="nb-unit">%</span>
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

        <div class="speed-cluster mw-speedo" id="mw-speedo" aria-label="Speedometer and Tachometer">
          <svg class="mw-svg" viewBox="0 0 220 220" aria-hidden="true">
            <defs>
              <linearGradient id="mwRpmGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#f59e0b" />
                <stop offset="55%" stop-color="#ff8c1a" />
                <stop offset="82%" stop-color="#ff3b1f" />
                <stop offset="100%" stop-color="#ff1a1a" />
              </linearGradient>
              <linearGradient id="mwNeedleGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stop-color="#ff3b1f" />
                <stop offset="70%" stop-color="#ff7a1a" />
                <stop offset="100%" stop-color="#ffffff" />
              </linearGradient>
              <filter id="mwGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <!-- Outer Most Wanted brushed dark bezel ring -->
            <circle cx="110" cy="110" r="103" fill="rgba(12, 10, 8, 0.78)" stroke="rgba(251, 191, 36, 0.42)" stroke-width="2.5" />
            <circle cx="110" cy="110" r="97" fill="none" stroke="rgba(255, 255, 255, 0.14)" stroke-width="1" />
            <!-- Background 270° swept track -->
            <path d="M 44.2 175.8 A 93 93 0 1 1 175.8 175.8" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="10" stroke-linecap="round" />
            <!-- Redline sector (7k - 9k) -->
            <path d="M 192.2 67.1 A 93 93 0 0 1 175.8 175.8" fill="none" stroke="rgba(255, 45, 25, 0.42)" stroke-width="10" stroke-linecap="round" />
            <!-- Dynamic RPM glowing sweep arc (total arc length ~ 438) -->
            <path id="mw-rpm-arc" d="M 44.2 175.8 A 93 93 0 1 1 175.8 175.8" fill="none" stroke="url(#mwRpmGrad)" stroke-width="8" stroke-linecap="round" stroke-dasharray="438" stroke-dashoffset="438" filter="url(#mwGlow)" />
            <!-- Inner electric-cyan mini NOS arc along bottom rim -->
            <path d="M 68 181 A 82 82 0 0 0 152 181" fill="none" stroke="rgba(56,189,248,0.18)" stroke-width="4.5" stroke-linecap="round" />
            <path id="mw-nos-arc" d="M 68 181 A 82 82 0 0 0 152 181" fill="none" stroke="#00e5ff" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="90" stroke-dashoffset="0" />
            <!-- Radial ticks & numerals 0..9 -->
            ${mwTicksSvg}
            ${mwLabelsSvg}
            <!-- RPM x1000 subtle tag -->
            <text x="110" y="54" text-anchor="middle" fill="rgba(253,230,138,0.68)" font-size="8" font-weight="700" letter-spacing="1.2" font-family="Rajdhani, sans-serif">x1000 RPM</text>
            <!-- Sweeping analog tachometer needle -->
            <g id="mw-needle" transform="rotate(-135 110 110)">
              <polygon points="107.2,116 112.8,116 110.9,24 109.1,24" fill="url(#mwNeedleGrad)" filter="url(#mwGlow)" />
            </g>
            <!-- Center metallic hub cap -->
            <circle cx="110" cy="110" r="10.5" fill="#171412" stroke="#f59e0b" stroke-width="2" />
            <circle cx="110" cy="110" r="4" fill="#ff5722" />
          </svg>
          <!-- Mobile 180° Semi-Circle NFS Most Wanted Tachometer (shown on phone bottom-center!) -->
          <svg class="mw-semi-svg" viewBox="0 0 240 128" aria-hidden="true">
            <defs>
              <linearGradient id="smRpmGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#f59e0b" />
                <stop offset="55%" stop-color="#ff8c1a" />
                <stop offset="82%" stop-color="#ff3b1f" />
                <stop offset="100%" stop-color="#ff1a1a" />
              </linearGradient>
              <linearGradient id="smNeedleGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stop-color="#ff3b1f" />
                <stop offset="68%" stop-color="#ff7a1a" />
                <stop offset="100%" stop-color="#ffffff" />
              </linearGradient>
            </defs>
            <!-- Half-moon dark brushed housing -->
            <path d="M 10 116 A 110 110 0 0 1 230 116 L 230 124 L 10 124 Z" fill="rgba(12, 10, 8, 0.80)" stroke="rgba(251, 191, 36, 0.45)" stroke-width="2.5" />
            <!-- Background 180° track -->
            <path d="M 22 114 A 98 98 0 0 1 218 114" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="11" stroke-linecap="round" />
            <!-- Redline sector (7k - 9k) -->
            <path d="M 189 45 A 98 98 0 0 1 218 114" fill="none" stroke="rgba(255,45,25,0.48)" stroke-width="11" stroke-linecap="round" />
            <!-- Dynamic swept RPM fill arc (length ~ 308) -->
            <path id="mw-semi-rpm-arc" d="M 22 114 A 98 98 0 0 1 218 114" fill="none" stroke="url(#smRpmGrad)" stroke-width="9" stroke-linecap="round" stroke-dasharray="308" stroke-dashoffset="308" />
            <!-- Bottom straight electric-cyan mini NOS bar -->
            <line x1="42" y1="119" x2="198" y2="119" stroke="rgba(56,189,248,0.22)" stroke-width="4" stroke-linecap="round" />
            <line id="mw-semi-nos-line" x1="42" y1="119" x2="198" y2="119" stroke="#00e5ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="156" stroke-dashoffset="0" />
            ${smTicksSvg}
            ${smLabelsSvg}
            <!-- Sweeping needle (-90° left to +90° right) -->
            <g id="mw-semi-needle" transform="rotate(-90 120 114)">
              <polygon points="116.5,118 123.5,118 121.2,24 118.8,24" fill="url(#smNeedleGrad)" />
            </g>
            <circle cx="120" cy="114" r="9" fill="#171412" stroke="#f59e0b" stroke-width="2" />
          </svg>
          <!-- Digital Speed & Gear overlay positioned in classic Most Wanted lower center -->
          <div class="mw-readout">
            <div class="speed-num mw-speed-num" id="hud-speed">0</div>
            <div class="mw-bottom-meta">
              <span class="mw-unit">KM/H</span>
              <span class="mw-gear-box" id="hud-gear">1</span>
            </div>
          </div>
          <!-- Hidden legacy refs kept in sync without extra queries -->
          <div style="display:none;" aria-hidden="true">
            <div id="rpm-bar">${rpmSegs}</div>
            <div id="hud-boost"></div>
            <div id="hud-thr"></div>
            <div id="hud-brk"></div>
          </div>
        </div>

        <!-- Multi-Touch Mobile Racing Buttons (auto-shown on phones/tablets, toggleable via Touch button) -->
        <div class="touch-controls" id="touch-controls" data-steer-mode="buttons" aria-label="Touch driving controls">
          <div class="touch-left">
            <div class="steer-buttons-group" data-steer-ui="buttons">
              <button class="touch-btn steer-btn" data-key="KeyA" aria-label="Steer Left">&#9664;</button>
              <button class="touch-btn steer-btn" data-key="KeyD" aria-label="Steer Right">&#9654;</button>
            </div>
            <div class="steer-wheel-wrap" data-steer-ui="wheel">
              <div class="steer-wheel" id="touch-wheel" role="slider" aria-label="Steering Wheel" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">
                <svg viewBox="0 0 200 200" class="steer-wheel-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="swRimGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#3a4250" />
                      <stop offset="50%" stop-color="#171b22" />
                      <stop offset="100%" stop-color="#2c3340" />
                    </linearGradient>
                    <linearGradient id="swSpokeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#94a3b8" />
                      <stop offset="45%" stop-color="#475569" />
                      <stop offset="100%" stop-color="#1e293b" />
                    </linearGradient>
                  </defs>
                  <!-- Outer carbon/alcantara rim -->
                  <circle cx="100" cy="100" r="82" fill="none" stroke="url(#swRimGrad)" stroke-width="24" />
                  <circle cx="100" cy="100" r="82" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="3" />
                  <!-- Thickened sculpted thumb grips at 9 & 3 o'clock -->
                  <path d="M22,74 A82,82 0 0,0 22,126" fill="none" stroke="#11161f" stroke-width="28" stroke-linecap="round" />
                  <path d="M178,74 A82,82 0 0,1 178,126" fill="none" stroke="#11161f" stroke-width="28" stroke-linecap="round" />
                  <path d="M22,78 A82,82 0 0,0 22,122" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="3" stroke-linecap="round" />
                  <path d="M178,78 A82,82 0 0,1 178,122" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="3" stroke-linecap="round" />
                  <!-- Red 12 o'clock motorsport centering stripe -->
                  <path d="M92,16 L108,16 L108,32 L92,32 Z" fill="#ff4a2e" />
                  <path d="M97,16 L103,16 L103,32 L97,32 Z" fill="#fff1ed" opacity="0.45" />
                  <!-- Brushed aluminum GT3 spokes -->
                  <path d="M27,92 L78,94 L78,110 L27,108 Z" fill="url(#swSpokeGrad)" />
                  <path d="M173,92 L122,94 L122,110 L173,108 Z" fill="url(#swSpokeGrad)" />
                  <path d="M88,120 L112,120 L118,175 L82,175 Z" fill="url(#swSpokeGrad)" />
                  <rect x="92" y="138" width="16" height="18" rx="4" fill="#0f172a" opacity="0.65" />
                  <!-- Center hub -->
                  <circle cx="100" cy="100" r="28" fill="#11161f" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
                  <circle cx="100" cy="100" r="21" fill="none" stroke="#ff4a2e" stroke-width="2" opacity="0.85" />
                  <text x="100" y="98" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="700" letter-spacing="1.4" font-family="Rajdhani, sans-serif">APEX</text>
                  <text x="100" y="110" text-anchor="middle" fill="#ff4a2e" font-size="9" font-weight="700" letter-spacing="1.6" font-family="Rajdhani, sans-serif">GT</text>
                </svg>
              </div>
            </div>
            <div class="tilt-gauge" data-steer-ui="tilt" id="tilt-gauge">
              <span class="tilt-end">L</span>
              <div class="tilt-track">
                <div class="tilt-center-mark"></div>
                <div class="tilt-dot" id="tilt-dot"></div>
              </div>
              <span class="tilt-end">R</span>
              <button type="button" class="tilt-cal-btn" id="btn-tilt-cal" title="Recalibrate center">CAL</button>
            </div>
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
                <button class="fx-chip" data-cg="cinema">Cinema</button>
                <button class="fx-chip" data-cg="vivid">Vivid</button>
                <button class="fx-chip active" data-cg="desert">Warm</button>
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
            <div class="micro-label">Steering Controls</div>
            <div class="setting-row">
              <span>Steer Mode</span>
              <div class="fx-chip-row" style="width:210px;grid-template-columns:repeat(3,1fr);" id="opt-steer-mode">
                <button class="fx-chip active" data-steer-mode="buttons">Buttons</button>
                <button class="fx-chip" data-steer-mode="wheel">Wheel</button>
                <button class="fx-chip" data-steer-mode="tilt">Tilt</button>
              </div>
            </div>
            <div class="setting-row" id="opt-tilt-sens-row" style="display:none;">
              <span>Tilt Sensitivity (<b id="opt-tilt-sens-val">100%</b>)</span>
              <input type="range" id="opt-tilt-sens" min="50" max="180" value="100" />
            </div>
            <div class="setting-row" id="opt-tilt-cal-row" style="display:none;">
              <span id="opt-tilt-status" class="tilt-status-txt">Tilt phone left / right to steer</span>
              <button class="fx-chip" id="btn-tilt-recal" style="width:96px;">Recalibrate</button>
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
    this.elPosTotal = q('hud-pos-total');
    this.elPcNum = q('pc-num');
    this.elPcTot = q('pc-tot');
    this.elLcCur = q('lc-cur');
    this.elLcTot = q('lc-tot');
    this.elNitroMeter = q('nitro-meter');
    this.elNmFill = q('nm-fill');
    this.elNmPct = q('nm-pct');
    this.elMwSpeedo = q('mw-speedo');
    this.elMwNeedle = q('mw-needle');
    this.elMwRpmArc = q('mw-rpm-arc');
    this.elMwNosArc = q('mw-nos-arc');
    this.elMwSemiNeedle = q('mw-semi-needle');
    this.elMwSemiRpmArc = q('mw-semi-rpm-arc');
    this.elMwSemiNosLine = q('mw-semi-nos-line');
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
    this.elWheel = q('touch-wheel');
    this.elTiltDot = q('tilt-dot');
    this.elTiltStatus = q('opt-tilt-status');
    this.elTiltSensRow = q('opt-tilt-sens-row');
    this.elTiltCalRow = q('opt-tilt-cal-row');
    this.elTiltSens = q('opt-tilt-sens');
    this.elTiltSensVal = q('opt-tilt-sens-val');
    this.elMenuSteerLbl = q('menu-steer-lbl');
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

    this.root.querySelectorAll('.fx-chip[data-fx]').forEach((chip) => {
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

    // Steering mode chips (synced between Start Menu and Pause Settings)
    this.root.querySelectorAll('[data-steer-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setSteerMode(btn.dataset.steerMode);
      });
    });

    // Precision multi-touch GT3 steering wheel rotary controller (fixed unrotated center,
    // hub-flip protection, true 1:1 cumulative angle & progressive motorsport curve!)
    if (this.elWheel) {
      const wheelWrap = this.elWheel.parentElement || this.elWheel;
      let activePid = null;
      let centerX = 0;
      let centerY = 0;
      let wheelRadius = 80;
      let prevPointerRad = 0;
      let rawCumulativeDeg = 0;
      let hubMode = false;

      const MAX_LOCK_DEG = 115;
      const DEADZONE_DEG = 2.5;

      const applyWheelAngle = (deg) => {
        this.wheelAngle = Math.max(-MAX_LOCK_DEG, Math.min(MAX_LOCK_DEG, deg));
        const absDeg = Math.abs(this.wheelAngle);
        let linear = 0;
        if (absDeg > DEADZONE_DEG) {
          linear = (absDeg - DEADZONE_DEG) / (MAX_LOCK_DEG - DEADZONE_DEG);
        }
        // Subtle progressive curve for laser-accurate straight-line control + full cornering authority
        const curved = Math.pow(Math.max(0, Math.min(1, linear)), 1.22);
        // CCW (negative CSS rotation) = Left (+1), CW (positive) = Right (-1)
        this.wheelValue = this.wheelAngle === 0 ? 0 : -Math.sign(this.wheelAngle) * curved;
        this._renderWheelTransform();
        this.cb.onAnalogSteer?.(this.wheelValue);
      };

      const startDrag = (e) => {
        e.preventDefault();
        if (activePid !== null) return;
        activePid = e.pointerId;
        this.wheelDragging = true;
        if (this._wheelRaf) {
          cancelAnimationFrame(this._wheelRaf);
          this._wheelRaf = 0;
        }
        this.elWheel.classList.add('active');
        wheelWrap.setPointerCapture?.(e.pointerId);

        // Read FIXED unrotated center ONCE from wrapper (never from rotating SVG!)
        const rect = wheelWrap.getBoundingClientRect();
        centerX = rect.left + rect.width * 0.5;
        centerY = rect.top + rect.height * 0.5;
        wheelRadius = Math.max(48, Math.min(rect.width, rect.height) * 0.5);

        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        hubMode = Math.hypot(dx, dy) < 22;
        prevPointerRad = Math.atan2(dy, dx);
        rawCumulativeDeg = this.wheelAngle;
      };

      const moveDrag = (e) => {
        if (e.pointerId !== activePid || !this.wheelDragging) return;
        e.preventDefault();
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.hypot(dx, dy);

        if (dist < 22) {
          // Near center hub: blend safely to horizontal drag so atan2 can NEVER snap 180°!
          hubMode = true;
          const horizDeg = (dx / wheelRadius) * MAX_LOCK_DEG;
          rawCumulativeDeg = Math.max(-MAX_LOCK_DEG - 25, Math.min(MAX_LOCK_DEG + 25, horizDeg));
          applyWheelAngle(rawCumulativeDeg);
          prevPointerRad = Math.atan2(dy, dx);
          return;
        }

        const curRad = Math.atan2(dy, dx);
        if (hubMode) {
          // Leaving center hub cleanly without a jump
          hubMode = false;
          prevPointerRad = curRad;
          return;
        }

        let deltaRad = curRad - prevPointerRad;
        // Shortest wrapped delta across ±π boundary
        deltaRad = Math.atan2(Math.sin(deltaRad), Math.cos(deltaRad));
        prevPointerRad = curRad;

        // Track cumulative angle with modest soft over-travel buffer so unwinding feels 1:1
        rawCumulativeDeg = Math.max(-MAX_LOCK_DEG - 18, Math.min(MAX_LOCK_DEG + 18, rawCumulativeDeg + (deltaRad * 180) / Math.PI));
        applyWheelAngle(rawCumulativeDeg);
      };

      const releaseWheel = (e) => {
        if (e.pointerId !== activePid) return;
        activePid = null;
        this.wheelDragging = false;
        this.elWheel.classList.remove('active');
        this._startWheelSpringReturn();
      };

      wheelWrap.addEventListener('pointerdown', startDrag);
      wheelWrap.addEventListener('pointermove', moveDrag);
      wheelWrap.addEventListener('pointerup', releaseWheel);
      wheelWrap.addEventListener('pointercancel', releaseWheel);
      wheelWrap.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    // Tilt sensitivity & recalibration
    if (this.elTiltSens) {
      this.elTiltSens.value = String(Math.round(this.tiltSensitivity * 100));
      if (this.elTiltSensVal) this.elTiltSensVal.textContent = `${this.elTiltSens.value}%`;
      this.elTiltSens.addEventListener('input', () => {
        const pct = parseFloat(this.elTiltSens.value);
        this.tiltSensitivity = pct / 100;
        if (this.elTiltSensVal) this.elTiltSensVal.textContent = `${Math.round(pct)}%`;
        try { localStorage.setItem('apexgt_tilt_sens', String(this.tiltSensitivity)); } catch { /* ignore */ }
      });
    }
    const calHandler = (e) => {
      e.preventDefault();
      this.tiltZero = this.lastTiltRaw;
      this.tiltValue = 0;
      this.cb.onAnalogSteer?.(0);
      this._renderTiltDot();
      this.showToast('Tilt Centered');
    };
    this.root.querySelector('#btn-tilt-cal')?.addEventListener('click', calHandler);
    this.root.querySelector('#btn-tilt-recal')?.addEventListener('click', calHandler);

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

  hideSoundHint() {
    const h = this.root.querySelector('#logo-sound-hint');
    if (h) h.classList.add('muted-hide');
  }

  playLogoIntroAndHide() {
    if (!this.elLoading) return;
    this.elLoading.classList.remove('hidden');
    // Force reflow so fade-in -> sheen -> fade-out animation starts cleanly every load
    void this.elLoading.offsetWidth;
    this.elLoading.classList.add('intro-play');
    setTimeout(() => {
      this.elLoading.classList.add('hidden');
    }, 2650);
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
      this.elSpeedLines.classList.remove('nitro-active');
      this.wheelDragging = false;
      this.wheelAngle = 0;
      this.wheelValue = 0;
      this._renderWheelTransform();
      if (this.steerMode !== 'tilt') this.cb.onAnalogSteer?.(0);
    }
  }

  _renderWheelTransform() {
    if (!this.elWheel) return;
    this.elWheel.style.transform = `rotate(${this.wheelAngle.toFixed(1)}deg)`;
    this.elWheel.setAttribute('aria-valuenow', String(Math.round(-this.wheelValue * 100)));
  }

  _startWheelSpringReturn() {
    if (this._wheelRaf) cancelAnimationFrame(this._wheelRaf);
    let last = performance.now();
    const tick = (now) => {
      if (this.wheelDragging || this.steerMode !== 'wheel') {
        this._wheelRaf = 0;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.wheelAngle *= Math.exp(-13 * dt);
      if (Math.abs(this.wheelAngle) < 0.4) {
        this.wheelAngle = 0;
        this.wheelValue = 0;
        this._renderWheelTransform();
        this.cb.onAnalogSteer?.(0);
        this._wheelRaf = 0;
        return;
      }
      const absDeg = Math.abs(this.wheelAngle);
      const lin = absDeg > 2.5 ? (absDeg - 2.5) / 112.5 : 0;
      const curved = Math.pow(Math.max(0, Math.min(1, lin)), 1.22);
      this.wheelValue = -Math.sign(this.wheelAngle) * curved;
      this._renderWheelTransform();
      this.cb.onAnalogSteer?.(this.wheelValue);
      this._wheelRaf = requestAnimationFrame(tick);
    };
    this._wheelRaf = requestAnimationFrame(tick);
  }

  _renderTiltDot() {
    if (!this.elTiltDot) return;
    // tiltValue: +1 left -> 12%, 0 -> 50%, -1 right -> 88%
    const pct = 50 - this.tiltValue * 38;
    this.elTiltDot.style.left = `${pct.toFixed(1)}%`;
  }

  _handleDeviceOrientation(e) {
    if (this.steerMode !== 'tilt') return;
    const angle = (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number')
      ? window.screen.orientation.angle
      : (typeof window.orientation === 'number' ? window.orientation : 0);

    let raw = 0;
    let sign = -1;
    if (angle === 90) {
      // Landscape-left (top of phone on left): tilting left gives negative beta -> +1 steer
      raw = e.beta ?? 0;
      sign = -1;
    } else if (angle === -90 || angle === 270) {
      // Landscape-right (top of phone on right): tilting left gives positive beta -> +1 steer
      raw = e.beta ?? 0;
      sign = 1;
    } else if (angle === 180) {
      raw = e.gamma ?? 0;
      sign = 1;
    } else {
      raw = e.gamma ?? 0;
      sign = -1;
    }

    this.lastTiltRaw = raw;
    const diff = raw - this.tiltZero;
    const dead = 2.2;
    const maxTilt = 26 / Math.max(0.5, this.tiltSensitivity);
    let target = 0;
    if (Math.abs(diff) > dead) {
      const mag = (Math.abs(diff) - dead) / Math.max(6, maxTilt - dead);
      target = Math.max(-1, Math.min(1, sign * Math.sign(diff) * mag));
    }
    // Smooth low-pass filter so hand tremor doesn't jitter the car
    this.tiltValue += (target - this.tiltValue) * 0.36;
    this._renderTiltDot();
    this.cb.onAnalogSteer?.(this.tiltValue);
  }

  async _enableTiltListener(fromInit = false) {
    if (typeof window.DeviceOrientationEvent === 'undefined') {
      this._setTiltStatus('No motion sensor detected — use Wheel/Buttons');
      return;
    }
    try {
      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        if (fromInit) {
          this._setTiltStatus('Tap Tilt again to allow motion access');
          return;
        }
        const res = await window.DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') {
          this._setTiltStatus('Motion permission denied — allow in browser');
          return;
        }
      }
      if (!this.tiltActive) {
        window.addEventListener('deviceorientation', this._onDeviceOrient, true);
        this.tiltActive = true;
      }
      this._setTiltStatus('Tilt phone left / right to steer');
    } catch {
      this._setTiltStatus('Motion sensor unavailable on this device');
    }
  }

  _disableTiltListener() {
    if (this.tiltActive) {
      window.removeEventListener('deviceorientation', this._onDeviceOrient, true);
      this.tiltActive = false;
    }
    this.tiltValue = 0;
    this._renderTiltDot();
  }

  _setTiltStatus(msg) {
    this.tiltStatus = msg;
    if (this.elTiltStatus) this.elTiltStatus.textContent = msg;
  }

  setSteerMode(mode, opts = {}) {
    if (!['buttons', 'wheel', 'tilt'].includes(mode)) mode = 'buttons';
    this.steerMode = mode;
    try { localStorage.setItem('apexgt_steer_mode', mode); } catch { /* ignore */ }

    const label = mode === 'wheel' ? 'Wheel' : mode === 'tilt' ? 'Tilt' : 'Buttons';
    if (this.elMenuSteerLbl) this.elMenuSteerLbl.textContent = label;
    if (this.elTouchControls) this.elTouchControls.dataset.steerMode = mode;

    this.root.querySelectorAll('[data-steer-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.steerMode === mode);
    });

    const isTilt = mode === 'tilt';
    if (this.elTiltSensRow) this.elTiltSensRow.style.display = isTilt ? 'flex' : 'none';
    if (this.elTiltCalRow) this.elTiltCalRow.style.display = isTilt ? 'flex' : 'none';

    // Reset steering output cleanly when switching modes
    this.wheelDragging = false;
    this.wheelAngle = 0;
    this.wheelValue = 0;
    this._renderWheelTransform();
    this.cb.onSteerModeChange?.(mode);
    this.cb.onAnalogSteer?.(0);

    if (isTilt) {
      this._enableTiltListener(!!opts.fromInit);
    } else {
      this._disableTiltListener();
    }
    if (!opts.silent) this.showToast(`Steering: ${label}`);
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

    const totalCars = allCars.length || 12;
    this.elPos.textContent = String(position);
    if (this.elPosTotal) this.elPosTotal.textContent = `/ ${totalCars}`;
    if (this.elPcNum) this.elPcNum.textContent = String(position);
    if (this.elPcTot) this.elPcTot.textContent = `/ ${totalCars}`;
    const lapCurStr = String(Math.max(1, Math.min(totalLaps, player.lap || 1)));
    const lapTotStr = String(totalLaps);
    this.elLap.textContent = lapCurStr;
    this.elLapsTotal.textContent = lapTotStr;
    if (this.elLcCur) this.elLcCur.textContent = lapCurStr;
    if (this.elLcTot) this.elLcTot.textContent = lapTotStr;
    this.elTime.textContent = formatTime(player.currentLapTime);
    this.elBest.textContent = formatTime(player.bestLapTime);

    this.elSpeed.textContent = String(Math.round(player.speedKmh));
    this.elGear.textContent = player.gear === 0 ? 'R' : String(player.gear);
    const fuel = Math.max(0, Math.min(1, player.boostFuel));
    this.elBoost.style.transform = `scaleX(${fuel})`;
    if (this.elNitroMeter && this.elNmFill) {
      const pct = Math.round(fuel * 100);
      this.elNmFill.style.setProperty('--fuel', String(fuel));
      if (this.elNmPct) this.elNmPct.textContent = String(pct);
      this.elNitroMeter.classList.toggle('boosting', !!player.boosting);
      this.elNitroMeter.classList.toggle('low', fuel < 0.18 && !player.boosting);
    }
    this.elThr.style.width = `${Math.round(player.throttle * 100)}%`;
    this.elBrk.style.width = `${Math.round(player.braking * 100)}%`;

    const rpm = Math.max(0, Math.min(1, player.rpmNorm || 0));
    if (this.elMwNeedle) {
      // Sweep -135° (0 RPM) clockwise to +135° (9000 RPM)
      const deg = -135 + rpm * 270;
      this.elMwNeedle.setAttribute('transform', `rotate(${deg.toFixed(1)} 110 110)`);
    }
    if (this.elMwRpmArc) {
      this.elMwRpmArc.setAttribute('stroke-dashoffset', String((438 * (1 - rpm)).toFixed(1)));
    }
    if (this.elMwNosArc) {
      this.elMwNosArc.setAttribute('stroke-dashoffset', String((90 * (1 - fuel)).toFixed(1)));
    }
    if (this.elMwSemiNeedle) {
      const sdeg = -90 + rpm * 180;
      this.elMwSemiNeedle.setAttribute('transform', `rotate(${sdeg.toFixed(1)} 120 114)`);
    }
    if (this.elMwSemiRpmArc) {
      this.elMwSemiRpmArc.setAttribute('stroke-dashoffset', String((308 * (1 - rpm)).toFixed(1)));
    }
    if (this.elMwSemiNosLine) {
      this.elMwSemiNosLine.setAttribute('stroke-dashoffset', String((156 * (1 - fuel)).toFixed(1)));
    }
    if (this.elMwSpeedo) {
      this.elMwSpeedo.classList.toggle('redline', rpm > 0.82);
      this.elMwSpeedo.classList.toggle('boosting', !!player.boosting);
    }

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

    // Electric-cyan NFS Heat / Crew 2 tunnel glow during Nitrous boost or extreme speed
    const warp = Math.max(0, (player.speedKmh - 210) / 130) + (player.boosting ? 0.55 : 0);
    this.elSpeedLines.style.opacity = String(Math.min(0.95, warp));
    this.elSpeedLines.classList.toggle('nitro-active', !!player.boosting);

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
