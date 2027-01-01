import * as THREE from 'three';
import {
  createBrakeDiscTexture,
  createCarbonTexture,
  createGlowTexture,
  createHexMeshTexture,
  createLicensePlateTexture,
  createMetallicFlakeNormalMap,
  createTireTreadTexture,
} from '../world/textures.js';

let sharedCarbonTex = null;
let sharedBrakeTex = null;
let sharedGlowTex = null;
let sharedFlakeNormal = null;
let sharedHexTex = null;
let sharedPlateTex = null;
let sharedTireTex = null;
let sharedShadowTex = null;

function ensureSharedTextures() {
  if (!sharedCarbonTex) sharedCarbonTex = createCarbonTexture();
  if (!sharedBrakeTex) sharedBrakeTex = createBrakeDiscTexture();
  if (!sharedGlowTex) sharedGlowTex = createGlowTexture();
  if (!sharedFlakeNormal) sharedFlakeNormal = createMetallicFlakeNormalMap();
  if (!sharedHexTex) sharedHexTex = createHexMeshTexture();
  if (!sharedPlateTex) sharedPlateTex = createLicensePlateTexture('42YOJ805');
  if (!sharedTireTex) sharedTireTex = createTireTreadTexture();
  if (!sharedShadowTex) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 128, 18, 64, 128, 96);
    g.addColorStop(0, 'rgba(0,0,0,0.86)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.5)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 256);
    sharedShadowTex = new THREE.CanvasTexture(c);
  }
}

/**
 * Builds a precision hard-surface GT3 hypercar (facing +Z) with:
 * - Multi-part sculpted bodywork, panel shutlines, NACA hood vents, fender louvers
 * - Multi-layer metallic-flake Clear Coat material with iridescence & sharp speculars
 * - Glass rear engine deck revealing V10 intake plenum & metallic X-brace
 * - Swan-neck multi-element active DRS wing, dual dive canards, 6-fin diffuser
 * - Forged Y-spoke center-lock rims, glowing carbon-ceramic discs & Brembo calipers
 * - HDR neon LED light blades, full-width rear bar & subtle ground-effect underglow
 */
export function createCarModel(options = {}) {
  ensureSharedTextures();

  const {
    paintHex = 0xc9181c,
    accentHex = 0xffffff,
    caliperHex = 0xffc400,
    metalness = 0.82,
    roughness = 0.14,
    isPlayer = false,
  } = options;

  const root = new THREE.Group();
  const bodyTilt = new THREE.Group();
  root.add(bodyTilt);

  // Soft ambient occlusion contact shadow plane beneath chassis
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.72, 5.55),
    new THREE.MeshBasicMaterial({
      map: sharedShadowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.038;
  root.add(contactShadow);

  // === LIQUID-GLASS AUTOMOTIVE CLEAR COAT & HARD-SURFACE MATERIALS ===
  const paintMat = new THREE.MeshPhysicalMaterial({
    color: paintHex,
    metalness,
    roughness: Math.max(0.11, roughness),
    clearcoat: 1.0,
    clearcoatRoughness: 0.032,
    reflectivity: 1.0,
    iridescence: 0.36,
    iridescenceIOR: 1.48,
    iridescenceThicknessRange: [140, 440],
    normalMap: sharedFlakeNormal,
    normalScale: new THREE.Vector2(0.045, 0.045),
    clearcoatNormalScale: new THREE.Vector2(0.01, 0.01),
    envMapIntensity: 1.65,
  });

  const carbonMat = new THREE.MeshPhysicalMaterial({
    map: sharedCarbonTex,
    color: 0xffffff,
    metalness: 0.38,
    roughness: 0.32,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.25,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x070d16,
    metalness: 0.18,
    roughness: 0.04,
    transparent: true,
    opacity: 0.82,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 1.0,
    envMapIntensity: 1.55,
  });

  const engineGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a0e14,
    metalness: 0.25,
    roughness: 0.06,
    transparent: true,
    opacity: 0.48,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  });

  const accentMat = new THREE.MeshPhysicalMaterial({
    color: accentHex,
    metalness: 0.55,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });

  const billetAlumMat = new THREE.MeshStandardMaterial({
    color: 0xbec7d4,
    metalness: 0.96,
    roughness: 0.18,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0d1015,
    metalness: 0.34,
    roughness: 0.62,
  });

  const seamMat = new THREE.MeshStandardMaterial({
    color: 0x050608,
    metalness: 0.2,
    roughness: 0.85,
  });

  const tireMat = new THREE.MeshStandardMaterial({
    map: sharedTireTex,
    color: 0xffffff,
    roughness: 0.84,
    metalness: 0.08,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x2a313d,
    metalness: 0.94,
    roughness: 0.2,
  });

  const caliperMat = new THREE.MeshStandardMaterial({
    color: caliperHex,
    metalness: 0.42,
    roughness: 0.24,
  });

  const brakeDiscMat = new THREE.MeshStandardMaterial({
    map: sharedBrakeTex,
    metalness: 0.85,
    roughness: 0.32,
    emissive: 0xff3b00,
    emissiveIntensity: 0.0,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xcff4ff,
    emissiveIntensity: 2.6,
    roughness: 0.08,
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0x6b0000,
    emissive: 0xff1608,
    emissiveIntensity: 1.65,
    roughness: 0.12,
  });

  const neonAccentMat = new THREE.MeshStandardMaterial({
    color: isPlayer ? 0x38bdf8 : accentHex,
    emissive: isPlayer ? 0x0ea5e9 : accentHex,
    emissiveIntensity: 1.25,
    roughness: 0.15,
  });

  const exhaustMat = new THREE.MeshStandardMaterial({
    color: 0x8b95a5,
    metalness: 0.98,
    roughness: 0.15,
  });

  const engineRedMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    metalness: 0.72,
    roughness: 0.28,
    emissive: 0x450a0a,
    emissiveIntensity: 0.45,
  });

  // === HARD-SURFACE MAIN CHASSIS (Chiseled multi-crease silhouette facing +Z) ===
  const sideShape = new THREE.Shape();
  sideShape.moveTo(-2.26, 0.21); // rear diffuser lower edge
  sideShape.lineTo(2.26, 0.17);  // razor-low front nose chin
  sideShape.lineTo(2.40, 0.29);  // sharp angled prow
  sideShape.lineTo(2.24, 0.48);  // creased front bumper plane
  sideShape.lineTo(1.72, 0.62);  // sunken hood nose
  sideShape.lineTo(0.88, 0.71);  // cowl line
  sideShape.lineTo(0.32, 1.12);  // sharp raked windshield A-pillar crease
  sideShape.lineTo(-0.38, 1.15); // crisp flat aero roof plane
  sideShape.lineTo(-1.12, 1.04); // sculpted engine bay deck crest
  sideShape.lineTo(-1.82, 0.85); // longtail GT3 slope
  sideShape.lineTo(-2.30, 0.81); // sharp Kamm-tail rear lip
  sideShape.lineTo(-2.33, 0.34); // vertical aero transom
  sideShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(sideShape, {
    depth: 1.68,
    bevelEnabled: true,
    bevelThickness: 0.13,
    bevelSize: 0.075,
    bevelSegments: 5, // smooth automotive studio-grade body curvature!
    curveSegments: 18,
  });
  bodyGeo.translate(0, 0, -0.84);
  bodyGeo.rotateY(-Math.PI / 2);
  const mainBody = new THREE.Mesh(bodyGeo, paintMat);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyTilt.add(mainBody);

  // Sharp chamfered hood center spine & recessed twin extractor vents
  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.56), darkTrimMat);
  hoodVent.position.set(0, 0.68, 1.56);
  hoodVent.rotation.x = 0.14;
  bodyTilt.add(hoodVent);
  for (let i = -2; i <= 2; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.018, 0.045), carbonMat);
    slat.position.set(0, 0.715 - i * 0.012, 1.56 + i * 0.095);
    slat.rotation.x = 0.38;
    bodyTilt.add(slat);
  }

  // Crisp twin hood racing stripes + panel shutlines
  [-0.14, 0.14].forEach((sx) => {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 1.38), accentMat);
    st.position.set(sx, 0.715, 1.54);
    st.rotation.x = 0.11;
    bodyTilt.add(st);
  });

  // Door & hood hard-surface panel shutlines
  [-0.90, 0.90].forEach((sx) => {
    const doorCutFront = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.42, 0.016), seamMat);
    doorCutFront.position.set(sx, 0.54, 0.76);
    doorCutFront.rotation.x = -0.22;
    bodyTilt.add(doorCutFront);
    const doorCutRear = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.46, 0.016), seamMat);
    doorCutRear.position.set(sx, 0.56, -0.58);
    doorCutRear.rotation.x = 0.18;
    bodyTilt.add(doorCutRear);
    const skirtCrease = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 1.65), seamMat);
    skirtCrease.position.set(sx * 1.02, 0.48, 0.10);
    bodyTilt.add(skirtCrease);
  });

  // === SCULPTED CHISELED FENDER HAUNCHES + CARBON LOUVER VENTS ===
  const makeHardFender = (x, z, len, h, w) => {
    const fShape = new THREE.Shape();
    fShape.moveTo(-len / 2, 0);
    fShape.lineTo(-len * 0.42, h * 0.88);
    fShape.lineTo(-len * 0.18, h * 1.04);
    fShape.lineTo(len * 0.22, h * 1.02);
    fShape.lineTo(len * 0.44, h * 0.82);
    fShape.lineTo(len / 2, 0);
    fShape.closePath();
    const g = new THREE.ExtrudeGeometry(fShape, {
      depth: w,
      bevelEnabled: true,
      bevelThickness: 0.085,
      bevelSize: 0.055,
      bevelSegments: 4,
      curveSegments: 14,
    });
    g.translate(0, 0, -w / 2);
    g.rotateY(-Math.PI / 2);
    const m = new THREE.Mesh(g, paintMat);
    m.position.set(x, 0.24, z);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  bodyTilt.add(makeHardFender(-0.92, 1.38, 1.36, 0.45, 0.25));
  bodyTilt.add(makeHardFender(0.92, 1.38, 1.36, 0.45, 0.25));
  bodyTilt.add(makeHardFender(-0.97, -1.32, 1.48, 0.51, 0.29));
  bodyTilt.add(makeHardFender(0.97, -1.32, 1.48, 0.51, 0.29));

  // Crisp GT3 wheel-arch pressure-relief louvers atop front fenders
  [-0.90, 0.90].forEach((fx) => {
    for (let i = 0; i < 4; i++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.018, 0.045), darkTrimMat);
      louver.position.set(fx, 0.74, 1.24 + i * 0.095);
      louver.rotation.x = 0.28;
      bodyTilt.add(louver);
    }
  });

  // Recessed black wheel arch wells
  const archGeo = new THREE.CylinderGeometry(0.415, 0.415, 0.48, 18);
  archGeo.rotateZ(Math.PI / 2);
  [
    [-0.86, 1.38], [0.86, 1.38],
    [-0.89, -1.32], [0.89, -1.32],
  ].forEach(([ax, az]) => {
    const well = new THREE.Mesh(archGeo, darkTrimMat);
    well.position.set(ax, 0.36, az);
    bodyTilt.add(well);
  });

  // === PRECISION COCKPIT CANOPY + STRUCTURAL PILLARS + ROOF SCOOP ===
  const canopyShape = new THREE.Shape();
  canopyShape.moveTo(-1.05, 0.80);
  canopyShape.lineTo(0.86, 0.73);
  canopyShape.lineTo(0.32, 1.15);
  canopyShape.lineTo(-0.36, 1.18);
  canopyShape.lineTo(-0.88, 1.09);
  canopyShape.closePath();
  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
    depth: 1.38,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.035,
    bevelSegments: 2,
  });
  canopyGeo.translate(0, 0, -0.69);
  canopyGeo.rotateY(-Math.PI / 2);
  bodyTilt.add(new THREE.Mesh(canopyGeo, glassMat));

  // Crisp carbon roof panel + overhead GT3 air scoop snorkel
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.06, 0.80), carbonMat);
  roofCap.position.set(0, 1.195, -0.22);
  roofCap.castShadow = true;
  bodyTilt.add(roofCap);

  const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.72), carbonMat);
  roofScoop.position.set(0, 1.265, -0.34);
  roofScoop.castShadow = true;
  bodyTilt.add(roofScoop);
  const scoopIntake = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.04), darkTrimMat);
  scoopIntake.position.set(0, 1.27, 0.03);
  bodyTilt.add(scoopIntake);

  // Interior racing cockpit silhouettes
  [-0.32, 0.32].forEach((sx) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.14), darkTrimMat);
    seat.position.set(sx, 0.82, -0.25);
    seat.rotation.x = -0.24;
    bodyTilt.add(seat);
  });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.16, 0.32), darkTrimMat);
  dash.position.set(0, 0.79, 0.46);
  bodyTilt.add(dash);

  // === HURACAN PERFORMANTE STYLE LOUVERED V10 ENGINE DECK & FLYING BUTTRESSES ===
  const bayFloor = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.1, 1.05), darkTrimMat);
  bayFloor.position.set(0, 0.86, -1.28);
  bodyTilt.add(bayFloor);

  // Subtle metallic V10 engine bay ribs beneath louvers
  [-0.2, 0.2].forEach((ex) => {
    const valveCover = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.78), engineRedMat);
    valveCover.position.set(ex, 0.92, -1.26);
    bodyTilt.add(valveCover);
  });

  // 4 signature angled black slats across the center rear engine louver cover
  for (let li = 0; li < 4; li++) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.042, 0.14), carbonMat);
    louver.position.set(0, 1.06 - li * 0.048, -0.96 - li * 0.21);
    louver.rotation.x = 0.28;
    bodyTilt.add(louver);
  }
  const engWindow = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.96), engineGlassMat);
  engWindow.rotation.x = -Math.PI / 2 + 0.18;
  engWindow.position.set(0, 1.04, -1.26);
  bodyTilt.add(engWindow);

  // Sculpted painted twin Flying Buttresses framing the louvered V10 cover
  [-0.56, 0.56].forEach((bx) => {
    const bShape = new THREE.Shape();
    bShape.moveTo(-1.92, 0.82);
    bShape.lineTo(-0.56, 1.13);
    bShape.lineTo(-0.78, 0.94);
    bShape.lineTo(-1.92, 0.76);
    bShape.closePath();
    const bGeo = new THREE.ExtrudeGeometry(bShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    bGeo.translate(0, 0, -0.08);
    bGeo.rotateY(-Math.PI / 2);
    const buttress = new THREE.Mesh(bGeo, paintMat);
    buttress.position.x = bx;
    buttress.castShadow = true;
    bodyTilt.add(buttress);
  });

  // Sculpted side air intake blades & carbon side skirts
  [-1.0, 1.0].forEach((sx) => {
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.36, 0.78), darkTrimMat);
    intake.position.set(sx * 0.98, 0.56, -0.58);
    bodyTilt.add(intake);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.08), paintMat);
    blade.position.set(sx * 1.02, 0.56, -0.26);
    blade.rotation.y = sx > 0 ? -0.35 : 0.35;
    bodyTilt.add(blade);

    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 1.98), carbonMat);
    skirt.position.set(sx * 1.03, 0.155, 0.04);
    skirt.castShadow = true;
    bodyTilt.add(skirt);

    // Subtle ground-effect neon underglow strip along carbon skirt
    const underglow = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 1.88), neonAccentMat);
    underglow.position.set(sx * 0.96, 0.115, 0.04);
    bodyTilt.add(underglow);

    // Stacked twin front dive-plane canards
    [0.31, 0.43].forEach((cy, ci) => {
      const canard = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.34 - ci * 0.06), carbonMat);
      canard.position.set(sx * 0.99, cy, 2.04 - ci * 0.05);
      canard.rotation.x = 0.24;
      canard.rotation.z = sx > 0 ? -0.18 : 0.18;
      bodyTilt.add(canard);
    });

    // Hard-surface wing mirrors on dual carbon stalks
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.07), carbonMat);
    stalk.position.set(sx * 0.88, 0.86, 0.56);
    bodyTilt.add(stalk);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.17), paintMat);
    housing.position.set(sx * 1.04, 0.89, 0.53);
    bodyTilt.add(housing);
  });

  // === AGGRESSIVE MULTI-PLANE FRONT SPLITTER & INTAKE ===
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.05, 0.62), carbonMat);
  splitter.position.set(0, 0.15, 2.26);
  splitter.castShadow = true;
  bodyTilt.add(splitter);

  [-1.06, 1.06].forEach((ex) => {
    const spEnd = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.42), carbonMat);
    spEnd.position.set(ex, 0.23, 2.24);
    bodyTilt.add(spEnd);
  });

  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.25, 0.08), darkTrimMat);
  grille.position.set(0, 0.30, 2.40);
  bodyTilt.add(grille);
  for (let i = -2; i <= 2; i++) {
    const vane = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.22, 0.12), carbonMat);
    vane.position.set(i * 0.26, 0.30, 2.41);
    bodyTilt.add(vane);
  }

  // === HURACAN PERFORMANTE REAR FASCIA: HEX MESH, HIGH TWIN EXHAUST, INVERTED-V DIFFUSER & PLATE ===
  const hexMat = new THREE.MeshStandardMaterial({
    map: sharedHexTex,
    roughness: 0.76,
    metalness: 0.42,
  });
  const rearMeshBand = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.36, 0.08), hexMat);
  rearMeshBand.position.set(0, 0.64, -2.35);
  bodyTilt.add(rearMeshBand);

  // Signature Forged-Carbon Lower Rear Diffuser & Trapezoidal Outer Vents
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.24, 0.34), carbonMat);
  diffuser.position.set(0, 0.22, -2.29);
  bodyTilt.add(diffuser);
  for (let i = -3; i <= 3; i++) {
    const strake = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.38), carbonMat);
    strake.position.set(i * 0.28, 0.22, -2.34);
    bodyTilt.add(strake);
  }

  // Iconic Inverted-V matte forged-carbon buttress framing the license plate pocket
  [-0.56, 0.56].forEach((vx) => {
    const vStrut = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.46, 0.14), carbonMat);
    vStrut.position.set(vx, 0.38, -2.38);
    vStrut.rotation.z = vx > 0 ? 0.38 : -0.38;
    bodyTilt.add(vStrut);
  });

  // Crisp California-style rear license plate clearly framed above diffuser bar
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.23),
    new THREE.MeshStandardMaterial({ map: sharedPlateTex, roughness: 0.45, metalness: 0.1 })
  );
  plate.rotation.y = Math.PI;
  plate.position.set(0, 0.39, -2.465);
  bodyTilt.add(plate);

  // Subtle metallic chrome script bar emblem above rear hexagonal grille
  const badgeBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.024, 0.03), billetAlumMat);
  badgeBar.position.set(0, 0.85, -2.37);
  bodyTilt.add(badgeBar);

  // Tiny warm LED license-plate downlights illuminating the plate at night
  [-0.12, 0.12].forEach((lx) => {
    const pLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.015, 0.02),
      new THREE.MeshBasicMaterial({ color: 0xe6f2ff })
    );
    pLed.position.set(lx, 0.525, -2.43);
    bodyTilt.add(pLed);
  });

  // Interior racing roll-cage crossbars visible subtly through rear glass
  const cageMat = new THREE.MeshStandardMaterial({ color: 0x2a303a, metalness: 0.78, roughness: 0.35 });
  [-0.24, 0.24].forEach((cx) => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 8), cageMat);
    bar.position.set(cx, 0.98, -0.78);
    bar.rotation.x = 0.72;
    bodyTilt.add(bar);
  });

  // High-mounted signature twin central round titanium exhaust pipes (inside upper hex mesh!)
  [-0.22, 0.22].forEach((ex) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.076, 0.24, 18), exhaustMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.62, -2.41);
    bodyTilt.add(pipe);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.25, 14), darkTrimMat);
    inner.rotation.x = Math.PI / 2;
    inner.position.set(ex, 0.62, -2.415);
    bodyTilt.add(inner);
  });

  // Exhaust backfire flames (aligned to high-mounted twin exhausts!)
  const flameGroup = new THREE.Group();
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flameGeo = new THREE.ConeGeometry(0.088, 0.68, 8);
  flameGeo.rotateX(-Math.PI / 2);
  [-0.22, 0.22].forEach((fx) => {
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(fx, 0.62, -2.78);
    flameGroup.add(flame);
  });
  flameGroup.visible = false;
  bodyTilt.add(flameGroup);

  // === SLIM FORGED-CARBON ALA ACTIVE REAR WING (Huracan Performante gooseneck style) ===
  [-0.44, 0.44].forEach((wx) => {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.26), carbonMat);
    pylon.position.set(wx, 1.00, -1.98);
    pylon.rotation.x = 0.22;
    pylon.castShadow = true;
    bodyTilt.add(pylon);
  });

  const wingPivot = new THREE.Group();
  wingPivot.position.set(0, 1.22, -2.08);
  bodyTilt.add(wingPivot);

  const mainWing = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.044, 0.30), carbonMat);
  mainWing.castShadow = true;
  wingPivot.add(mainWing);

  const upperFlap = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.022, 0.08), accentMat);
  upperFlap.position.set(0, 0.032, -0.14);
  upperFlap.rotation.x = 0.22;
  wingPivot.add(upperFlap);

  [-0.99, 0.99].forEach((ex) => {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.22, 0.44), carbonMat);
    endplate.position.set(ex, -0.02, -0.02);
    endplate.castShadow = true;
    wingPivot.add(endplate);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.028, 0.36), neonAccentMat);
    tip.position.set(ex, 0.06, -0.02);
    wingPivot.add(tip);
  });

  // === HDR LED LIGHTS ===
  const headlightSprites = [];
  [-0.72, 0.72].forEach((hx) => {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.065, 0.14), headlightMat);
    blade.position.set(hx, 0.55, 2.27);
    blade.rotation.y = hx > 0 ? -0.34 : 0.34;
    blade.rotation.z = hx > 0 ? 0.14 : -0.14;
    bodyTilt.add(blade);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: sharedGlowTex,
        color: 0xd0f0ff,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    glow.position.set(hx, 0.55, 2.38);
    glow.scale.set(1.3, 0.72, 1);
    bodyTilt.add(glow);
    headlightSprites.push(glow);
  });

  const spotLights = [];
  if (isPlayer) {
    [-0.68, 0.68].forEach((hx) => {
      const spot = new THREE.SpotLight(0xeef8ff, 0, 105, Math.PI / 5.0, 0.58, 1.25);
      spot.position.set(hx, 0.62, 2.34);
      spot.target.position.set(hx * 0.4, -0.25, 30);
      bodyTilt.add(spot);
      bodyTilt.add(spot.target);
      spotLights.push(spot);
    });
  }

  // Subtle ground-effect neon bounce light for player car
  const underLight = isPlayer ? new THREE.PointLight(0x38bdf8, 0.0, 7.5, 1.8) : null;
  if (underLight) {
    underLight.position.set(0, 0.25, 0);
    bodyTilt.add(underLight);
  }

  // Iconic Lamborghini Y-shaped glowing LED Taillights inside dark recessed housings!
  [-1, 1].forEach((side) => {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.19, 0.08), darkTrimMat);
    housing.position.set(side * 0.64, 0.72, -2.37);
    bodyTilt.add(housing);

    // Horizontal outer LED bar
    const mainBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.05), taillightMat);
    mainBar.position.set(side * 0.62, 0.72, -2.41);
    bodyTilt.add(mainBar);

    // Upper & lower Y-branch angled segments toward outer fender edge
    const upperY = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.038, 0.05), taillightMat);
    upperY.position.set(side * 0.80, 0.76, -2.41);
    upperY.rotation.z = side * 0.52;
    bodyTilt.add(upperY);

    const lowerY = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.038, 0.05), taillightMat);
    lowerY.position.set(side * 0.80, 0.68, -2.41);
    lowerY.rotation.z = -side * 0.52;
    bodyTilt.add(lowerY);

    // Smoked acrylic outer lens glass cover over Y-taillights for realistic refraction
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.19), glassMat);
    lens.rotation.y = Math.PI;
    lens.position.set(side * 0.64, 0.72, -2.445);
    bodyTilt.add(lens);
  });

  // Subtle slim glowing rear emblem trim + center rain light
  const rainLight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.05), taillightMat);
  rainLight.position.set(0, 0.18, -2.43);
  bodyTilt.add(rainLight);

  // === PRECISION FORGED Y-SPOKE WHEELS WITH GLOWING CERAMIC ROTORS ===
  const wheels = [];
  const frontSteerPivots = [];
  const wheelDefs = [
    { x: -0.96, y: 0.35, z: 1.38, front: true, width: 0.30, radius: 0.35 },
    { x: 0.96, y: 0.35, z: 1.38, front: true, width: 0.30, radius: 0.35 },
    { x: -0.99, y: 0.37, z: -1.32, front: false, width: 0.36, radius: 0.37 },
    { x: 0.99, y: 0.37, z: -1.32, front: false, width: 0.36, radius: 0.37 },
  ];

  wheelDefs.forEach((wd) => {
    const steerPivot = new THREE.Group();
    steerPivot.position.set(wd.x, wd.y, wd.z);
    root.add(steerPivot);
    if (wd.front) frontSteerPivots.push(steerPivot);

    const sideSign = wd.x > 0 ? 1 : -1;
    // Sleek 6-piston Brembo caliper mounted on steering knuckle
    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.16, 0.105), caliperMat);
    caliper.position.set(sideSign * -0.02, 0.04, wd.front ? -0.18 : 0.18);
    steerPivot.add(caliper);

    const spinGroup = new THREE.Group();
    steerPivot.add(spinGroup);

    const tireGeo = new THREE.CylinderGeometry(wd.radius, wd.radius, wd.width, 32);
    tireGeo.rotateZ(Math.PI / 2);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    tire.receiveShadow = true;
    spinGroup.add(tire);

    // Rounded molded rubber tire shoulder rings (eliminates flat-cylinder look!)
    const shoulderGeo = new THREE.TorusGeometry(wd.radius * 0.90, 0.038, 10, 32);
    shoulderGeo.rotateY(Math.PI / 2);
    [-1, 1].forEach((shSign) => {
      const sh = new THREE.Mesh(shoulderGeo, tireMat);
      sh.position.x = shSign * (wd.width * 0.43);
      spinGroup.add(sh);
    });

    // Sidewall machined outer lip ring (mounted cleanly outside tire face!)
    const lipGeo = new THREE.TorusGeometry(wd.radius * 0.72, 0.018, 10, 28);
    lipGeo.rotateY(Math.PI / 2);
    const lip = new THREE.Mesh(lipGeo, billetAlumMat);
    lip.position.x = sideSign * (wd.width * 0.505);
    spinGroup.add(lip);

    // Dark recessed wheel well disc sitting flush with tire outer edge so spokes pop in depth
    const recessGeo = new THREE.CircleGeometry(wd.radius * 0.71, 24);
    recessGeo.rotateY(sideSign > 0 ? Math.PI / 2 : -Math.PI / 2);
    const recess = new THREE.Mesh(recessGeo, darkTrimMat);
    recess.position.x = sideSign * (wd.width * 0.502);
    spinGroup.add(recess);

    // Perforated glowing brake rotor clearly visible behind the forged Y-spokes!
    const discGeo = new THREE.CircleGeometry(wd.radius * 0.56, 22);
    discGeo.rotateY(sideSign > 0 ? Math.PI / 2 : -Math.PI / 2);
    const disc = new THREE.Mesh(discGeo, brakeDiscMat);
    disc.position.x = sideSign * (wd.width * 0.508);
    spinGroup.add(disc);

    // 5 pairs of Y-spoke forged alloy blades clearly visible on wheel face!
    for (let s = 0; s < 5; s++) {
      const baseA = (s / 5) * Math.PI * 2;
      [-0.17, 0.17].forEach((da) => {
        const a = baseA + da;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.028, wd.radius * 0.68, 0.032), billetAlumMat);
        spoke.position.set(
          sideSign * (wd.width * 0.522),
          Math.cos(a) * wd.radius * 0.35,
          Math.sin(a) * wd.radius * 0.35
        );
        spoke.rotation.x = baseA + da * 1.4;
        spinGroup.add(spoke);
      });
    }

    // Center-lock anodized racing nut on wheel face
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.055, 8), caliperMat);
    nut.rotation.z = Math.PI / 2;
    nut.position.x = sideSign * (wd.width * 0.542);
    spinGroup.add(nut);

    // Reposition caliper cleanly outside rotor edge so it's visible through Y-spokes!
    caliper.position.x = sideSign * (wd.width * 0.514);

    wheels.push({ spinGroup, radius: wd.radius, front: wd.front, x: wd.x, z: wd.z });
  });

  function setPaint(preset) {
    paintMat.color.setHex(preset.hex);
    paintMat.metalness = preset.metalness ?? 0.82;
    paintMat.roughness = preset.roughness ?? 0.14;
    accentMat.color.setHex(preset.accent ?? 0xffffff);
    caliperMat.color.setHex(preset.caliper ?? 0xffc400);
    if (isPlayer) {
      const neonCol = preset.id === 'rosso' ? 0xff4a2e : preset.id === 'verde' ? 0x34d399 : preset.id === 'papaya' ? 0xfb923c : 0x38bdf8;
      neonAccentMat.color.setHex(neonCol);
      neonAccentMat.emissive.setHex(neonCol);
      if (underLight) underLight.color.setHex(neonCol);
    }
  }

  function setNightMode(isNight) {
    headlightMat.emissiveIntensity = isNight ? 4.8 : 2.2;
    neonAccentMat.emissiveIntensity = isNight ? 2.9 : 0.75;
    headlightSprites.forEach((s) => {
      s.material.opacity = isNight ? 0.92 : 0.25;
      s.scale.set(isNight ? 2.7 : 1.15, isNight ? 1.55 : 0.68, 1);
    });
    spotLights.forEach((sp) => {
      sp.intensity = isNight ? 72 : 0;
    });
    if (underLight) {
      underLight.intensity = isNight ? 3.8 : 0.55;
    }
  }

  function updateVisuals(dt, state) {
    const v = state.forwardSpeed || 0;
    wheels.forEach((w) => {
      w.spinGroup.rotation.x += (v / w.radius) * dt;
    });

    const steerAngle = state.visualSteer || 0;
    frontSteerPivots.forEach((p) => {
      p.rotation.y = steerAngle;
    });

    bodyTilt.rotation.x = state.pitch || 0;
    bodyTilt.rotation.z = state.roll || 0;
    bodyTilt.position.y = state.bounce || 0;

    const targetWing = state.braking > 0.35 ? 0.40 : state.boosting ? -0.16 : 0.08;
    wingPivot.rotation.x += (targetWing - wingPivot.rotation.x) * Math.min(1, dt * 10);

    const isBraking = state.braking > 0.12;
    taillightMat.emissiveIntensity = isBraking ? 5.6 : 1.45;
    brakeDiscMat.emissiveIntensity = (state.brakeHeat || 0) * 3.4;

    const flameOn = state.flameTimer > 0 || state.boosting;
    flameGroup.visible = flameOn;
    if (flameOn) {
      const flick = 0.75 + Math.random() * 0.75;
      flameGroup.scale.set(1, 1, state.boosting ? 1.75 * flick : flick);
      flameMat.color.setHex(state.boosting ? 0x38bdf8 : 0xff7b29);
    }
  }

  return {
    root,
    bodyTilt,
    wheels,
    setPaint,
    setNightMode,
    updateVisuals,
    dispose() {
      root.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
    },
  };
}
