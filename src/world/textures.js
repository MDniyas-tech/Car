import * as THREE from 'three';
import { fbm2D, mulberry32 } from '../utils/math.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function configureTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates high-detail asphalt albedo, normal, and roughness maps.
 * UV convention: u = across road (0 left edge, 1 right edge), v = along road.
 */
export function createAsphaltTextures() {
  const w = 512;
  const h = 512;
  const albedoC = makeCanvas(w, h);
  const roughC = makeCanvas(w, h);
  const bumpC = makeCanvas(w, h);

  const aCtx = albedoC.getContext('2d');
  const rCtx = roughC.getContext('2d');
  const bCtx = bumpC.getContext('2d');

  const aImg = aCtx.createImageData(w, h);
  const rImg = rCtx.createImageData(w, h);
  const bImg = bCtx.createImageData(w, h);

  const rand = mulberry32(4217);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const u = x / w;

      // Multi-scale mineral aggregate grain (seamlessly wrapped vertically)
      const ny = Math.sin((y / h) * Math.PI * 2) * 2.5 + 10;
      const nx = Math.cos((y / h) * Math.PI * 2) * 2.5 + 10;
      const macro = fbm2D(u * 6 + nx * 0.4, ny * 0.4, 3);
      const grain = rand();
      const fine = (grain - 0.5) * 24;

      // Subtle rubberized racing groove along center-ish lanes
      const groove =
        Math.exp(-Math.pow((u - 0.34) / 0.14, 2)) * 0.45 +
        Math.exp(-Math.pow((u - 0.66) / 0.14, 2)) * 0.45 +
        Math.exp(-Math.pow((u - 0.5) / 0.24, 2)) * 0.28;

      // Slight dusty lightening near track edges
      const edgeDist = Math.min(u, 1 - u);
      const edgeDust = Math.max(0, 1 - edgeDist / 0.11) * 18;

      let base = 46 + macro * 18 + fine * 0.65 - groove * 13 + edgeDust;
      // Subtle specular quartz sparkles
      if (grain > 0.965) base += 28;
      if (grain < 0.03) base -= 16;

      base = Math.max(18, Math.min(125, base));

      aImg.data[idx] = base * 0.99;
      aImg.data[idx + 1] = base * 1.0;
      aImg.data[idx + 2] = base * 1.03;
      aImg.data[idx + 3] = 255;

      // Roughness: rubber groove is noticeably glossier than dusty aggregate
      const rough = Math.max(
        85,
        Math.min(245, 208 - groove * 66 + (macro - 0.5) * 32 + fine * 0.9 + edgeDust * 1.4)
      );
      rImg.data[idx] = rough;
      rImg.data[idx + 1] = rough;
      rImg.data[idx + 2] = rough;
      rImg.data[idx + 3] = 255;

      // Bump height
      const bump = Math.max(0, Math.min(255, 128 + fine * 3.1 + (macro - 0.5) * 40));
      bImg.data[idx] = bump;
      bImg.data[idx + 1] = bump;
      bImg.data[idx + 2] = bump;
      bImg.data[idx + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // Crisp weathered white FIA edge lines
  aCtx.fillStyle = 'rgba(232, 234, 236, 0.92)';
  aCtx.fillRect(10, 0, 12, h);
  aCtx.fillRect(w - 22, 0, 12, h);

  // Subtle dashed faint centerline guide for speed sensation
  aCtx.fillStyle = 'rgba(225, 228, 232, 0.14)';
  for (let y = 0; y < h; y += 128) {
    aCtx.fillRect(w / 2 - 2, y + 12, 4, 52);
  }

  // Slight tire scuffs across white lines
  aCtx.fillStyle = 'rgba(30, 30, 34, 0.28)';
  for (let i = 0; i < 40; i++) {
    const side = rand() > 0.5 ? 10 : w - 22;
    aCtx.fillRect(side, rand() * h, 12, 4 + rand() * 14);
  }

  return {
    map: configureTexture(albedoC, 1, 1, true),
    roughnessMap: configureTexture(roughC, 1, 1, false),
    bumpMap: configureTexture(bumpC, 1, 1, false),
  };
}

/**
 * Generates red/white ribbed FIA rumble curb texture.
 */
export function createCurbTexture() {
  const w = 128;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rand = mulberry32(991);

  const stripes = 4;
  const sh = h / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d82026' : '#f1f2f4';
    ctx.fillRect(0, i * sh, w, sh);
  }

  // Concrete grain + tire rubber scuff streaks
  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(x, y, 2 + rand() * 3, 2);
  }
  ctx.fillStyle = 'rgba(20, 20, 22, 0.34)';
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(rand() * w * 0.65, rand() * h, 6 + rand() * 18, 12 + rand() * 32);
  }

  return configureTexture(c, 1, 1, true);
}

/**
 * Generates lush grass / alpine meadow terrain texture with subtle variation.
 */
export function createGrassTextures() {
  const w = 512;
  const h = 512;
  const aC = makeCanvas(w, h);
  const bC = makeCanvas(w, h);
  const aCtx = aC.getContext('2d');
  const bCtx = bC.getContext('2d');
  const aImg = aCtx.createImageData(w, h);
  const bImg = bCtx.createImageData(w, h);
  const rand = mulberry32(7331);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const n1 = fbm2D((x / w) * 8, (y / h) * 8, 4);
      const n2 = fbm2D((x / w) * 24 + 5, (y / h) * 24 + 9, 3);
      const r = rand();

      // Subtle mowing stripes mixed with organic patches
      const stripe = Math.sin((x / w) * Math.PI * 10) * 0.5 + 0.5;
      const dry = Math.max(0, n1 - 0.56) * 2.1;

      const red = 52 + n1 * 34 + dry * 48 + stripe * 8 + (r - 0.5) * 14;
      const green = 78 + n1 * 48 + n2 * 18 + stripe * 12 + (r - 0.5) * 18;
      const blue = 34 + n1 * 20 + dry * 12 + (r - 0.5) * 10;

      aImg.data[idx] = Math.max(0, Math.min(255, red));
      aImg.data[idx + 1] = Math.max(0, Math.min(255, green));
      aImg.data[idx + 2] = Math.max(0, Math.min(255, blue));
      aImg.data[idx + 3] = 255;

      const bh = Math.max(0, Math.min(255, 110 + n2 * 90 + (r - 0.5) * 60));
      bImg.data[idx] = bh;
      bImg.data[idx + 1] = bh;
      bImg.data[idx + 2] = bh;
      bImg.data[idx + 3] = 255;
    }
  }
  aCtx.putImageData(aImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(aC, 28, 28, true),
    bumpMap: configureTexture(bC, 28, 28, false),
  };
}

/**
 * Generates woven carbon fiber texture for aero parts, wing, splitter, diffuser.
 */
export function createCarbonTexture() {
  const s = 64;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#14171c';
  ctx.fillRect(0, 0, s, s);
  const step = 8;
  for (let y = 0; y < s; y += step) {
    for (let x = 0; x < s; x += step) {
      const parity = ((x + y) / step) % 2 === 0;
      const grad = ctx.createLinearGradient(x, y, x + step, y + step);
      if (parity) {
        grad.addColorStop(0, '#12151a');
        grad.addColorStop(0.5, '#333b48');
        grad.addColorStop(1, '#12151a');
      } else {
        grad.addColorStop(0, '#2a303b');
        grad.addColorStop(0.5, '#111419');
        grad.addColorStop(1, '#2a303b');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, step, step);
    }
  }
  return configureTexture(c, 5, 5, true);
}

/**
 * Generates metallic corrugated Armco guardrail texture.
 */
export function createGuardrailTexture() {
  const w = 256;
  const h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#cfd6de');
  g.addColorStop(0.18, '#77828f');
  g.addColorStop(0.35, '#e8edf2');
  g.addColorStop(0.5, '#59636e');
  g.addColorStop(0.68, '#dfe6ec');
  g.addColorStop(0.86, '#717b88');
  g.addColorStop(1, '#b8c1cc');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle bolts & grime
  const rand = mulberry32(204);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = 'rgba(30, 34, 38, 0.08)';
    ctx.fillRect(rand() * w, rand() * h, 4 + rand() * 8, 2);
  }
  ctx.fillStyle = '#3d4550';
  for (let x = 32; x < w; x += 64) {
    ctx.beginPath();
    ctx.arc(x, h * 0.5, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Subtle red/white chevron stripe along very bottom for visibility
  return configureTexture(c, 1, 1, true);
}

/**
 * Generates checkered start/finish line + grid box texture.
 */
export function createCheckeredTexture() {
  const w = 512;
  const h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const cols = 16;
  const rows = 4;
  const cw = w / cols;
  const ch = h / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? '#f0f2f4' : '#15181e';
      ctx.fillRect(col * cw, r * ch, cw, ch);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates high-contrast motorsport sponsor gantry banner texture.
 */
export function createBannerTexture(title = 'APEX GT', subtitle = 'GRAND PRIX CIRCUIT', bg = '#0f131a', accent = '#ff4a2e') {
  const w = 1024;
  const h = 192;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Diagonal racing accent stripes
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, w, 14);
  ctx.fillRect(0, h - 14, w, 14);
  for (let i = -2; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(82 + i * 38, 14);
    ctx.lineTo(108 + i * 38, 14);
    ctx.lineTo(66 + i * 38, h - 14);
    ctx.lineTo(40 + i * 38, h - 14);
    ctx.closePath();
    ctx.globalAlpha = i === 0 ? 0.95 : 0.35;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 700 84px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, w / 2, h / 2 - 12);

  ctx.fillStyle = '#d1d5db';
  ctx.font = '600 26px "Chakra Petch", sans-serif';
  ctx.fillText(subtitle, w / 2, h / 2 + 46);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates perforated ventilated brake rotor texture.
 */
export function createBrakeDiscTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const cx = s / 2;
  const cy = s / 2;

  const grad = ctx.createRadialGradient(cx, cy, 24, cx, cy, 120);
  grad.addColorStop(0, '#33373d');
  grad.addColorStop(0.38, '#555b63');
  grad.addColorStop(0.42, '#9ea5ae');
  grad.addColorStop(0.76, '#7f8791');
  grad.addColorStop(0.95, '#596069');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, s, s);

  // Subtle radial brushed rings
  for (let r = 56; r < 116; r += 3) {
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Drilled cooling holes
  ctx.fillStyle = '#181a1f';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    for (let j = 0; j < 3; j++) {
      const r = 68 + j * 18;
      const aa = a + j * 0.08;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(aa) * r, cy + Math.sin(aa) * r, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates realistic turbulent fBm billowing smoke puff texture with
 * subtle top-lit / bottom-shadowed volumetric self-shading.
 */
export function createSmokeTextureVariant(seed = 101) {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(s, s);
  const ox = (seed * 3.17) % 50;
  const oy = (seed * 5.43) % 50;

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = (y * s + x) * 4;
      const nx = (x / s) * 2 - 1;
      const ny = (y / s) * 2 - 1;
      const r = Math.hypot(nx, ny);

      if (r >= 1.0) {
        img.data[idx + 3] = 0;
        continue;
      }

      // Multi-octave billow turbulence + warped radial edge
      const n1 = fbm2D(nx * 2.1 + ox, ny * 2.1 + oy, 4);
      const n2 = fbm2D(nx * 4.6 + ox + 11.3, ny * 4.6 + oy + 7.1, 3);
      const billow = n1 * 0.65 + n2 * 0.35;

      // Soft radial falloff sculpted by fBm cloud edge
      const radial = Math.max(0, 1 - Math.pow(r / (0.62 + billow * 0.42), 1.9));
      const alpha = Math.max(0, Math.min(1, radial * (0.45 + billow * 0.85)));

      // Pseudo-3D directional self-shading (sunlit upper lobes, cool shadowed underside)
      const lightSample = fbm2D(nx * 2.1 + ox, (ny - 0.16) * 2.1 + oy, 3);
      const relief = (billow - lightSample) * 1.4;
      const topBias = (1 - (ny * 0.5 + 0.5)) * 0.28;
      const shade = Math.max(0.56, Math.min(1.0, 0.72 + topBias + relief * 0.24));

      img.data[idx] = Math.round(Math.min(255, shade * 255));
      img.data[idx + 1] = Math.round(Math.min(255, (shade * 0.995) * 255));
      img.data[idx + 2] = Math.round(Math.min(255, (shade * 1.015) * 255));
      img.data[idx + 3] = Math.round(Math.pow(alpha, 1.35) * 225);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates radial soft turbulent billowing smoke/dust particle sprite.
 */
export function createSmokeTexture() {
  return createSmokeTextureVariant(101);
}

/**
 * Generates warm radial glow texture for headlights/floodlights/sun flares.
 */
export function createGlowTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,245,220,0.65)');
  g.addColorStop(0.6, 'rgba(255,210,160,0.16)');
  g.addColorStop(1, 'rgba(255,200,150,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

/**
 * Generates gravel runoff texture.
 */
export function createGravelTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(5512);
  ctx.fillStyle = '#a39988';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 4500; i++) {
    const v = 120 + Math.floor(rand() * 82);
    ctx.fillStyle = `rgb(${v}, ${Math.floor(v * 0.94)}, ${Math.floor(v * 0.84)})`;
    ctx.fillRect(rand() * s, rand() * s, 2 + rand() * 3, 2 + rand() * 2);
  }
  // Raked grooves
  ctx.fillStyle = 'rgba(70,62,50,0.15)';
  for (let x = 0; x < s; x += 12) {
    ctx.fillRect(x, 0, 4, s);
  }
  return configureTexture(c, 1, 1, true);
}

/**
 * Generates braking distance board texture (150, 100, 50).
 */
export function createBrakeBoardTexture(distanceText) {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, 128, 18);
  ctx.fillRect(0, 110, 128, 18);
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 58px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(distanceText, 64, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates high-frequency metallic flake normal map for authentic automotive
 * multi-layer clear coat paint sparkle under direct sun and neon floodlights.
 */
export function createMetallicFlakeNormalMap() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(s, s);
  const rand = mulberry32(99173);

  for (let i = 0; i < s * s; i++) {
    const idx = i * 4;
    // Tiny crystalline micro-flake tilt around +Z normal (128, 128, 255)
    const isFlake = rand() > 0.72;
    const nx = isFlake ? (rand() - 0.5) * 46 : (rand() - 0.5) * 8;
    const ny = isFlake ? (rand() - 0.5) * 46 : (rand() - 0.5) * 8;
    img.data[idx] = Math.max(0, Math.min(255, Math.round(128 + nx)));
    img.data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + ny)));
    img.data[idx + 2] = 248;
    img.data[idx + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return configureTexture(c, 8, 8, false);
}

/**
 * Generates organic damp/puddle roughness mask for wet planar asphalt reflections.
 */
export function createWetMaskTexture() {
  const w = 256;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const u = x / w;
      const v = y / h;
      const n1 = fbm2D(u * 3.8 + 2.1, v * 7.2 + 1.3, 4);
      const n2 = fbm2D(u * 9.0 + 7.4, v * 15.0 + 5.1, 3);
      // Tire racing lines stay sleekly damp; organic puddles pool softly
      const groove =
        Math.exp(-Math.pow((u - 0.32) / 0.16, 2)) * 0.35 +
        Math.exp(-Math.pow((u - 0.68) / 0.16, 2)) * 0.35;
      const edgeFade = Math.min(1, Math.min(u, 1 - u) * 9.0);
      const val = Math.max(0, Math.min(1, (n1 * 0.7 + n2 * 0.3 + groove - 0.12) * edgeFade));
      const b = Math.round(val * 255);
      img.data[idx] = b;
      img.data[idx + 1] = b;
      img.data[idx + 2] = b;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

/**
 * Generates high-detail architectural skyscraper curtain-wall facade textures
 * (albedo, roughnessMap, emissiveMap) so city buildings have crisp mullions,
 * varied lit office interiors, spandrel panels & realistic glass specular response.
 */
export function createBuildingFacadeTextures(style = 'glass', seed = 101) {
  const w = 512;
  const h = 512;
  const aC = makeCanvas(w, h);
  const rC = makeCanvas(w, h);
  const eC = makeCanvas(w, h);
  const aCtx = aC.getContext('2d');
  const rCtx = rC.getContext('2d');
  const eCtx = eC.getContext('2d');
  const rand = mulberry32(seed);

  const styles = {
    glass: { frame: '#2a3441', spandrel: '#1b2634', glassBase: [38, 62, 86], litRate: 0.36, cols: 8, rows: 12 },
    warm: { frame: '#7d7265', spandrel: '#695d51', glassBase: [44, 58, 72], litRate: 0.42, cols: 6, rows: 10 },
    concrete: { frame: '#5b626c', spandrel: '#4b515a', glassBase: [32, 46, 62], litRate: 0.30, cols: 8, rows: 10 },
    dark: { frame: '#161b24', spandrel: '#0f141c', glassBase: [24, 38, 56], litRate: 0.45, cols: 10, rows: 14 },
  };
  const cfg = styles[style] || styles.glass;

  aCtx.fillStyle = cfg.frame;
  aCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#d4d4d4'; // rough mullions & concrete
  rCtx.fillRect(0, 0, w, h);
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, w, h);

  const cw = w / cfg.cols;
  const rh = h / cfg.rows;
  const warmTints = ['#ffdfa0', '#ffd089', '#fff1d0', '#cde8ff', '#a8dbff'];

  for (let row = 0; row < cfg.rows; row++) {
    // Structural spandrel slab band
    aCtx.fillStyle = cfg.spandrel;
    aCtx.fillRect(0, row * rh, w, rh * 0.24);
    rCtx.fillStyle = '#a8a8a8';
    rCtx.fillRect(0, row * rh, w, rh * 0.24);

    // Subtle weather streak per floor
    if (rand() > 0.65) {
      aCtx.fillStyle = 'rgba(10,14,18,0.12)';
      aCtx.fillRect(0, row * rh + rh * 0.24, w, 4);
    }

    // Lit cluster chance per office floor
    const floorLitBoost = rand() > 0.45 ? 0.18 : -0.1;

    for (let col = 0; col < cfg.cols; col++) {
      const px = col * cw + cw * 0.1;
      const py = row * rh + rh * 0.26;
      const pw = cw * 0.8;
      const ph = rh * 0.66;

      // Subtle tint variation in each window pane
      const v = (rand() - 0.5) * 18;
      const gCol = `rgb(${Math.max(10, cfg.glassBase[0] + v)},${Math.max(14, cfg.glassBase[1] + v)},${Math.max(20, cfg.glassBase[2] + v)})`;
      aCtx.fillStyle = gCol;
      aCtx.fillRect(px, py, pw, ph);

      // Glossy glass pane roughness (very smooth!)
      rCtx.fillStyle = '#1f1f1f';
      rCtx.fillRect(px, py, pw, ph);

      // Subtle interior blinds
      if (rand() > 0.68) {
        aCtx.fillStyle = 'rgba(195,205,218,0.18)';
        aCtx.fillRect(px, py, pw, ph * (0.25 + rand() * 0.35));
      }

      // Emissive lit office / apartment interiors
      if (rand() < cfg.litRate + floorLitBoost) {
        const tint = warmTints[Math.floor(rand() * warmTints.length)];
        eCtx.globalAlpha = 0.55 + rand() * 0.45;
        eCtx.fillStyle = tint;
        eCtx.fillRect(px + 2, py + 2, pw - 4, ph - 4);
        // Subtle ceiling bar shadow inside window
        eCtx.fillStyle = 'rgba(0,0,0,0.28)';
        eCtx.fillRect(px + 2, py + ph * 0.58, pw - 4, ph * 0.4);
        eCtx.globalAlpha = 1;
      }

      // Thin diagonal glass reflection sheen inside pane
      aCtx.fillStyle = 'rgba(255,255,255,0.06)';
      aCtx.fillRect(px, py, pw * 0.32, ph);
    }
  }

  return {
    map: configureTexture(aC, 1, 1, true),
    roughnessMap: configureTexture(rC, 1, 1, false),
    emissiveMap: configureTexture(eC, 1, 1, true),
  };
}

/**
 * Generates realistic bevelled concrete sidewalk paving tiles texture.
 */
export function createSidewalkTextures() {
  const s = 512;
  const aC = makeCanvas(s, s);
  const bC = makeCanvas(s, s);
  const aCtx = aC.getContext('2d');
  const bCtx = bC.getContext('2d');
  const rand = mulberry32(4429);

  aCtx.fillStyle = '#9aa0a8';
  aCtx.fillRect(0, 0, s, s);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, s, s);

  const tiles = 4;
  const ts = s / tiles;
  for (let r = 0; r < tiles; r++) {
    for (let c = 0; c < tiles; c++) {
      const shade = 132 + Math.floor((rand() - 0.5) * 24);
      aCtx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
      aCtx.fillRect(c * ts + 3, r * ts + 3, ts - 6, ts - 6);
      bCtx.fillStyle = '#c8c8c8';
      bCtx.fillRect(c * ts + 3, r * ts + 3, ts - 6, ts - 6);

      // Grout seam
      aCtx.strokeStyle = '#5c626b';
      aCtx.lineWidth = 4;
      aCtx.strokeRect(c * ts + 1, r * ts + 1, ts - 2, ts - 2);
      bCtx.strokeStyle = '#202020';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(c * ts + 1, r * ts + 1, ts - 2, ts - 2);
    }
  }

  // Fine stone aggregate speckle
  for (let i = 0; i < 6500; i++) {
    const x = rand() * s;
    const y = rand() * s;
    aCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
    aCtx.fillRect(x, y, 2, 2);
  }

  return {
    map: configureTexture(aC, 1, 1, true),
    bumpMap: configureTexture(bC, 1, 1, false),
  };
}

/**
 * Generates architectural ribbed concrete panels for paddock complex & grandstands.
 */
export function createArchConcreteTexture() {
  const s = 512;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(7712);

  ctx.fillStyle = '#bfc5cd';
  ctx.fillRect(0, 0, s, s);

  for (let y = 0; y < s; y += 64) {
    const sh = 176 + Math.floor((rand() - 0.5) * 18);
    ctx.fillStyle = `rgb(${sh},${sh + 3},${sh + 7})`;
    ctx.fillRect(0, y + 2, s, 60);
    ctx.fillStyle = 'rgba(40,46,54,0.34)';
    ctx.fillRect(0, y, s, 3);
  }
  for (let x = 0; x < s; x += 128) {
    ctx.fillStyle = 'rgba(40,46,54,0.28)';
    ctx.fillRect(x, 0, 3, s);
    // Form-tie bolt holes
    ctx.fillStyle = 'rgba(30,34,40,0.45)';
    for (let y = 32; y < s; y += 64) {
      ctx.beginPath();
      ctx.arc(x + 18, y, 2.5, 0, Math.PI * 2);
      ctx.arc(x + 110, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rand() * s, rand() * s, 2, 2);
  }
  return configureTexture(c, 3, 2, true);
}

/**
 * Generates crisp LED digital sponsor / race tower texture.
 */
export function createDigitalBoardTexture(lines = ['APEX GT', 'ROUND 07', 'LIVE 342 KM/H'], accent = '#38bdf8') {
  const w = 512;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#070b12';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'italic 700 62px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lines[0], w / 2, 92);
  ctx.fillStyle = accent;
  ctx.font = '700 34px "Chakra Petch", sans-serif';
  ctx.fillText(lines[1], w / 2, 148);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 28px "Chakra Petch", sans-serif';
  ctx.fillText(lines[2], w / 2, 200);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates procedural glowing fracture/scorch crack mask for fictional
 * damaged energy relay pylons and heated tarmac transitions.
 */
export function createScorchCrackTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(61907);

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, s, s);

  // Branching organic luminous energy fissure lines
  const drawBranch = (x, y, angle, len, depth) => {
    if (depth <= 0 || len < 6) return;
    const nx = x + Math.cos(angle) * len;
    const ny = y + Math.sin(angle) * len;
    ctx.strokeStyle = depth > 2 ? '#ffd166' : '#ff6b2b';
    ctx.lineWidth = depth * 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(nx, ny);
    ctx.stroke();

    drawBranch(nx, ny, angle + (rand() - 0.5) * 0.9, len * (0.68 + rand() * 0.22), depth - 1);
    if (rand() > 0.45) {
      drawBranch(nx, ny, angle + (rand() > 0.5 ? 0.6 : -0.6), len * 0.55, depth - 1);
    }
  };

  for (let i = 0; i < 6; i++) {
    drawBranch(rand() * s, rand() * s, rand() * Math.PI * 2, 28 + rand() * 22, 4);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates crisp illuminated neon shopfront signage texture for night-time city immersion.
 */
export function createNeonShopSignTexture(text = 'RAMEN 24H', accent = '#ff4a6e') {
  const w = 256;
  const h = 64;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090b10';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, w - 8, h - 8);
  ctx.fillStyle = accent;
  ctx.font = 'italic 700 32px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.fillText(text, w / 2, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates realistic warm inverse-square falloff light pool projected beneath streetlights.
 */
export function createLightPoolTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255, 224, 168, 0.92)');
  g.addColorStop(0.28, 'rgba(255, 204, 132, 0.44)');
  g.addColorStop(0.62, 'rgba(255, 180, 100, 0.12)');
  g.addColorStop(1, 'rgba(255, 170, 90, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates crisp black hexagonal honeycomb mesh texture for supercar rear grilles.
 */
export function createHexMeshTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#07080a';
  ctx.fillRect(0, 0, s, s);
  ctx.strokeStyle = '#252930';
  ctx.lineWidth = 2.6;
  const r = 8;
  const h = Math.sqrt(3) * r;
  for (let row = -1; row < s / h + 2; row++) {
    for (let col = -1; col < s / (r * 1.5) + 2; col++) {
      const cx = col * r * 1.5;
      const cy = row * h + (col % 2 === 0 ? 0 : h / 2);
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
  return configureTexture(c, 5, 2, true);
}

/**
 * Generates crisp California-style rear supercar license plate texture.
 */
export function createLicensePlateTexture(text = '42YOJ805') {
  const w = 256;
  const h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#eef2f6';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, w - 8, h - 8);
  // Subtle red cursive-style state header bar
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'italic 700 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Apex Valley', w / 2, 32);
  // Plate code
  ctx.fillStyle = '#1e3a8a';
  ctx.font = '700 46px "Chakra Petch", monospace';
  ctx.fillText(text, w / 2, 86);
  // Tiny corner registration stickers
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(16, 16, 20, 14);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(w - 36, 16, 20, 14);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates vertical furrowed realistic pine/oak bark PBR textures.
 */
export function createBarkTextures() {
  const s = 256;
  const aC = makeCanvas(s, s);
  const bC = makeCanvas(s, s);
  const aCtx = aC.getContext('2d');
  const bCtx = bC.getContext('2d');
  const aImg = aCtx.createImageData(s, s);
  const bImg = bCtx.createImageData(s, s);
  const rand = mulberry32(41911);

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = (y * s + x) * 4;
      const ridge = fbm2D((x / s) * 18.0 + 1.2, (y / s) * 3.8 + 4.1, 4);
      const fine = (rand() - 0.5) * 0.14;
      const h = Math.max(0, Math.min(1, ridge + fine));
      const base = 38 + h * 54;

      aImg.data[idx] = Math.round(base * 1.18);
      aImg.data[idx + 1] = Math.round(base * 0.88);
      aImg.data[idx + 2] = Math.round(base * 0.64);
      aImg.data[idx + 3] = 255;

      const bh = Math.round(h * 255);
      bImg.data[idx] = bh;
      bImg.data[idx + 1] = bh;
      bImg.data[idx + 2] = bh;
      bImg.data[idx + 3] = 255;
    }
  }
  aCtx.putImageData(aImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  return {
    map: configureTexture(aC, 1, 3, true),
    bumpMap: configureTexture(bC, 1, 3, false),
  };
}

/**
 * Generates radial alpha-cutout conifer pine needle branch spray texture
 * (feathery dark-to-sunlit needle fronds with natural sky-filtering gaps).
 */
export function createPineFoliageTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(8423);
  const cx = s / 2;
  const cy = s / 2;

  ctx.clearRect(0, 0, s, s);

  const boughs = 20;
  for (let b = 0; b < boughs; b++) {
    const baseAngle = (b / boughs) * Math.PI * 2 + (rand() - 0.5) * 0.22;
    const len = 92 + rand() * 32;

    // Woody inner twig stem
    ctx.strokeStyle = '#332418';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(baseAngle) * len * 0.72, cy + Math.sin(baseAngle) * len * 0.72);
    ctx.stroke();

    // Lush feathery radiating pine needle fronds along each bough
    const steps = 26;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const px = cx + Math.cos(baseAngle) * len * t;
      const py = cy + Math.sin(baseAngle) * len * t;
      const spread = (1 - t * 0.42) * 32;

      [-1, 1].forEach((side) => {
        const na = baseAngle + side * (0.58 + (rand() - 0.5) * 0.34);
        const nl = spread * (0.68 + rand() * 0.46);
        // Deep shadowed conifer interior -> warm sunlit olive-emerald outer needle tips
        const gCol = Math.round(44 + t * 62 + rand() * 26);
        const rCol = Math.round(20 + t * 34 + rand() * 14);
        const bCol = Math.round(18 + t * 18 + rand() * 12);
        ctx.strokeStyle = `rgb(${rCol},${gCol},${bCol})`;
        ctx.lineWidth = 5.0 + (1 - t) * 2.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(na) * nl, py + Math.sin(na) * nl);
        ctx.stroke();
      });
    }
  }

  // Full dense shaded interior crown core so trunks never look bare or sparse
  for (let i = 0; i < 84; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * 44;
    ctx.fillStyle = rand() > 0.4 ? '#1d3f22' : '#29542d';
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 13, 8, a, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates lush overlapping alpha-cutout broadleaf foliage cluster texture
 * for realistic urban boulevard trees.
 */
export function createLeafClusterTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(31921);
  const cx = s / 2;
  const cy = s / 2;

  ctx.clearRect(0, 0, s, s);
  const leafPalette = ['#1f4a28', '#2a5e32', '#357038', '#437e3c', '#25532c', '#538942'];

  for (let i = 0; i < 165; i++) {
    const a = rand() * Math.PI * 2;
    const dist = Math.pow(rand(), 0.72) * 96;
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist;
    const lw = 11 + rand() * 14;
    const lh = 7 + rand() * 9;
    const col = leafPalette[Math.floor(rand() * leafPalette.length)];

    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x, y, lw, lh, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates radial racing tire tread & subtle sidewall sheen texture.
 */
export function createTireTreadTexture() {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181a1e';
  ctx.fillRect(0, 0, w, h);

  // Circumferential rain grooves
  ctx.fillStyle = '#090a0d';
  [54, 108, 148, 202].forEach((x) => {
    ctx.fillRect(x, 0, 12, h);
  });

  // Angled shoulder sipes
  ctx.strokeStyle = '#0c0d10';
  ctx.lineWidth = 4;
  for (let y = 0; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(48, y + 12);
    ctx.moveTo(w, y);
    ctx.lineTo(w - 48, y + 12);
    ctx.stroke();
  }
  return configureTexture(c, 1, 3, true);
}

/**
 * Generates realistic wet rutted mud rally track PBR textures:
 * - Deep dark chocolate clay & ochre soil
 * - Longitudinal carved tire rut channels
 * - Glossy wet mud puddles (low roughness) mixed with dry dusty edges
 */
export function createMudTextures() {
  const w = 512;
  const h = 512;
  const aC = makeCanvas(w, h);
  const rC = makeCanvas(w, h);
  const bC = makeCanvas(w, h);

  const aCtx = aC.getContext('2d');
  const rCtx = rC.getContext('2d');
  const bCtx = bC.getContext('2d');

  const aImg = aCtx.createImageData(w, h);
  const rImg = rCtx.createImageData(w, h);
  const bImg = bCtx.createImageData(w, h);
  const rand = mulberry32(90821);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const u = x / w;

      // Seamless vertical noise coords
      const sy = Math.sin((y / h) * Math.PI * 2) * 2.2 + 8;
      const cy = Math.cos((y / h) * Math.PI * 2) * 2.2 + 8;
      const macro = fbm2D(u * 5.5 + cy * 0.45, sy * 0.45, 4);
      const grain = rand();

      // Carved longitudinal rally tire ruts along both wheel tracks
      const rutL = Math.exp(-Math.pow((u - 0.30) / 0.085, 2));
      const rutR = Math.exp(-Math.pow((u - 0.70) / 0.085, 2));
      const rutC = Math.exp(-Math.pow((u - 0.50) / 0.12, 2)) * 0.42;
      const rut = Math.min(1.0, rutL + rutR + rutC);

      // Wet puddle patches collected inside low ruts
      const puddle = Math.max(0, Math.min(1, (rut * 0.75 + macro * 0.65 - 0.52) * 2.4));

      // Edge dirt dries lighter & dustier ochre-brown
      const edgeDist = Math.min(u, 1 - u);
      const dryEdge = Math.max(0, 1 - edgeDist / 0.16);

      // Rich organic dark mud clay -> lighter dry dirt earth -> dark wet puddles
      let r = 82 + macro * 36 + dryEdge * 38 - rut * 26 - puddle * 28 + (grain - 0.5) * 22;
      let g = 58 + macro * 26 + dryEdge * 28 - rut * 19 - puddle * 22 + (grain - 0.5) * 18;
      let b = 36 + macro * 16 + dryEdge * 18 - rut * 12 - puddle * 14 + (grain - 0.5) * 12;

      // Occasional tiny pale pebbles
      if (grain > 0.985) {
        r += 48; g += 44; b += 38;
      }

      aImg.data[idx] = Math.max(18, Math.min(190, Math.round(r)));
      aImg.data[idx + 1] = Math.max(14, Math.min(160, Math.round(g)));
      aImg.data[idx + 2] = Math.max(10, Math.min(130, Math.round(b)));
      aImg.data[idx + 3] = 255;

      // Roughness: puddles & slick clay ruts are mirror-glossy (~28–60); dry edges matte (~225)
      const rough = Math.max(24, Math.min(245, 198 + dryEdge * 42 - rut * 62 - puddle * 128 + (grain - 0.5) * 26));
      rImg.data[idx] = rough;
      rImg.data[idx + 1] = rough;
      rImg.data[idx + 2] = rough;
      rImg.data[idx + 3] = 255;

      // Deep bump relief for carved tire ruts & churned mud clods
      const bump = Math.max(0, Math.min(255, Math.round(148 - rut * 86 + (macro - 0.5) * 58 + (grain - 0.5) * 44)));
      bImg.data[idx] = bump;
      bImg.data[idx + 1] = bump;
      bImg.data[idx + 2] = bump;
      bImg.data[idx + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(aC, 1, 1, true),
    roughnessMap: configureTexture(rC, 1, 1, false),
    bumpMap: configureTexture(bC, 1, 1, false),
  };
}

/**
 * Generates weathered muddy timber/clay rally edge berm texture.
 */
export function createMudBermTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(3197);
  ctx.fillStyle = '#5a422b';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#6b4f34' : '#4a3522';
    ctx.fillRect(0, i * (s / 6), s, s / 6 - 2);
  }
  for (let i = 0; i < 1200; i++) {
    const shade = 45 + Math.floor(rand() * 55);
    ctx.fillStyle = `rgba(${shade}, ${Math.floor(shade * 0.72)}, ${Math.floor(shade * 0.45)}, 0.4)`;
    ctx.fillRect(rand() * s, rand() * s, 3, 2);
  }
  return configureTexture(c, 1, 1, true);
}

/**
 * Generates realistic dark recessed pit garage bay interior / roll-up door texture.
 */
export function createGarageBayTexture() {
  const w = 256;
  const h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  // Deep interior shadow gradient
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#101620');
  g.addColorStop(0.28, '#1a2230');
  g.addColorStop(0.75, '#121822');
  g.addColorStop(1, '#262d38');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle recessed tool wall panels
  ctx.fillStyle = '#232c3b';
  for (let x = 22; x < w - 22; x += 54) {
    ctx.fillRect(x, 42, 42, 54);
    ctx.fillStyle = '#ff4a2e';
    ctx.fillRect(x, 42, 42, 4);
    ctx.fillStyle = '#232c3b';
  }
  // Overhead warm pit ceiling light strips
  ctx.fillStyle = '#ffe2b0';
  ctx.fillRect(28, 12, 84, 7);
  ctx.fillRect(144, 12, 84, 7);
  // Subtle red/white floor edge safety curb
  for (let x = 0; x < w; x += 32) {
    ctx.fillStyle = (x / 32) % 2 === 0 ? '#9ca3af' : '#1f2937';
    ctx.fillRect(x, h - 10, 32, 10);
  }
  // Shutter frame border
  ctx.strokeStyle = '#090d14';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates wind-rippled Sahara desert sand dune PBR textures (albedo + bump).
 */
export function createDesertSandTextures() {
  const s = 512;
  const aC = makeCanvas(s, s);
  const bC = makeCanvas(s, s);
  const rC = makeCanvas(s, s);
  const aCtx = aC.getContext('2d');
  const bCtx = bC.getContext('2d');
  const rCtx = rC.getContext('2d');
  const aImg = aCtx.createImageData(s, s);
  const bImg = bCtx.createImageData(s, s);
  const rImg = rCtx.createImageData(s, s);
  const rand = mulberry32(49201);

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = (y * s + x) * 4;
      const u = x / s;
      const v = y / s;
      // Aeolian wind ripples warped gently by fBm noise
      const warp = fbm2D(u * 4.5 + 1.2, v * 4.5 + 2.8, 3);
      const ripple = Math.sin((u * 26.0 + v * 11.0 + warp * 2.8) * Math.PI * 2) * 0.5 + 0.5;
      const macro = fbm2D(u * 3.0 + 5.1, v * 3.0 + 1.4, 4);
      const grain = (rand() - 0.5) * 0.08;
      const h = Math.max(0, Math.min(1, ripple * 0.42 + macro * 0.58 + grain));

      // Rich sun-baked golden-ochre to warm terracotta sand tones
      aImg.data[idx] = Math.round(176 + h * 54);
      aImg.data[idx + 1] = Math.round(132 + h * 46);
      aImg.data[idx + 2] = Math.round(80 + h * 34);
      aImg.data[idx + 3] = 255;

      const bh = Math.round(h * 255);
      bImg.data[idx] = bh;
      bImg.data[idx + 1] = bh;
      bImg.data[idx + 2] = bh;
      bImg.data[idx + 3] = 255;

      // Subtle quartz sparkle roughness: wind-swept crests smoother (0.72), troughs velvety matte (0.96)
      const sparkle = rand() > 0.985 ? -48 : 0;
      const rv = Math.round(Math.max(115, Math.min(248, 244 - h * 58 + sparkle)));
      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }
  aCtx.putImageData(aImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  return {
    map: configureTexture(aC, 22, 22, true),
    bumpMap: configureTexture(bC, 22, 22, false),
    roughnessMap: configureTexture(rC, 22, 22, false),
  };
}

/**
 * Generates authentic Desert Mud / Wet Wadi Red-Clay track PBR textures
 * (sun-cracked ochre shoulders blending into slick wet terracotta tire ruts & puddles!).
 */
export function createDesertMudTextures() {
  const s = 512;
  const aC = makeCanvas(s, s);
  const rC = makeCanvas(s, s);
  const bC = makeCanvas(s, s);
  const aCtx = aC.getContext('2d');
  const rCtx = rC.getContext('2d');
  const bCtx = bC.getContext('2d');
  const aImg = aCtx.createImageData(s, s);
  const rImg = rCtx.createImageData(s, s);
  const bImg = bCtx.createImageData(s, s);
  const rand = mulberry32(91377);

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = (y * s + x) * 4;
      const u = x / s;
      const v = y / s;
      const edge = Math.abs(u - 0.5) * 2.0; // 0 = center, 1 = shoulder

      // Twin compacted wet mud tire ruts down racing groove
      const rutL = Math.exp(-Math.pow((u - 0.30) / 0.10, 2));
      const rutR = Math.exp(-Math.pow((u - 0.70) / 0.10, 2));
      const rut = Math.min(1, rutL + rutR);
      const puddleNoise = fbm2D(u * 5.0 + 3.1, v * 8.0 + 2.2, 4);
      const wetness = Math.max(0, Math.min(1, rut * 0.72 + (puddleNoise - 0.42) * 1.15 - edge * 0.35));

      const clods = fbm2D(u * 20.0, v * 28.0, 3);
      const fine = (rand() - 0.5) * 0.10;
      const dryClay = Math.max(0, Math.min(1, clods * 0.78 + edge * 0.28 + fine));

      // Wet dark terracotta-brown mud in center ruts vs warm baked desert clay on shoulders
      const rCol = (158 + dryClay * 42) * (1 - wetness * 0.52);
      const gCol = (108 + dryClay * 32) * (1 - wetness * 0.58);
      const bCol = (66 + dryClay * 20) * (1 - wetness * 0.62);

      aImg.data[idx] = Math.round(rCol);
      aImg.data[idx + 1] = Math.round(gCol);
      aImg.data[idx + 2] = Math.round(bCol);
      aImg.data[idx + 3] = 255;

      // Glossy low-roughness puddles inside mud ruts, matte powdery clay outside
      const rough = Math.round(Math.max(40, Math.min(245, 228 - wetness * 172 + fine * 35)));
      rImg.data[idx] = rough;
      rImg.data[idx + 1] = rough;
      rImg.data[idx + 2] = rough;
      rImg.data[idx + 3] = 255;

      const bump = Math.round(Math.max(0, Math.min(255, (0.55 - rut * 0.38 + (clods - 0.5) * 0.45 + edge * 0.25) * 255)));
      bImg.data[idx] = bump;
      bImg.data[idx + 1] = bump;
      bImg.data[idx + 2] = bump;
      bImg.data[idx + 3] = 255;
    }
  }
  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  return {
    map: configureTexture(aC, 1, 1, true),
    roughnessMap: configureTexture(rC, 1, 1, false),
    bumpMap: configureTexture(bC, 1, 1, false),
  };
}

/**
 * Generates stratified red-sandstone & dusty ochre desert rally berm texture.
 */
export function createDesertBermTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(60412);
  ctx.fillStyle = '#a86e42';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#bd8150' : '#8d5631';
    ctx.fillRect(0, i * (s / 8), s, s / 8 - 1);
  }
  for (let i = 0; i < 1400; i++) {
    const shade = 115 + Math.floor(rand() * 75);
    ctx.fillStyle = `rgba(${shade}, ${Math.floor(shade * 0.68)}, ${Math.floor(shade * 0.42)}, 0.42)`;
    ctx.fillRect(rand() * s, rand() * s, 3, 2);
  }
  return configureTexture(c, 1, 1, true);
}

/**
 * Generates procedural 2x2 diagonal twill carbon-fiber roughness map
 * (glossy epoxy resin troughs vs satin woven fiber crests).
 */
export function createCarbonRoughnessMap() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(s, s);
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = (y * s + x) * 4;
      const cellX = Math.floor(x / 8);
      const cellY = Math.floor(y / 8);
      const weave = ((cellX + cellY) % 4) < 2;
      const sub = weave ? (x % 8) / 8 : (y % 8) / 8;
      const curve = Math.sin(sub * Math.PI);
      const rv = Math.round(weave ? 58 + curve * 52 : 128 + (1 - curve) * 65);
      img.data[idx] = rv;
      img.data[idx + 1] = rv;
      img.data[idx + 2] = rv;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return configureTexture(c, 6, 6, false);
}

/**
 * Generates rubber tire roughness map (ultra-matte tread grooves vs satin scrubbed blocks).
 */
export function createTireRoughnessMap() {
  const s = 128;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rand = mulberry32(73109);
  ctx.fillStyle = 'rgb(206,206,206)';
  ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = 'rgb(246,246,246)';
  for (let x = 18; x < s - 12; x += 26) ctx.fillRect(x, 0, 6, s);
  for (let i = 0; i < 600; i++) {
    const v = 182 + Math.floor(rand() * 58);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * s, rand() * s, 2, 2);
  }
  return configureTexture(c, 2, 4, false);
}

