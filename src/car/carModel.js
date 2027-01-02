import * as THREE from 'three';
import {
  createBrakeDiscTexture,
  createCarbonRoughnessMap,
  createCarbonTexture,
  createGlowTexture,
  createHexMeshTexture,
  createLicensePlateTexture,
  createMetallicFlakeNormalMap,
  createTireRoughnessMap,
  createTireTreadTexture,
} from '../world/textures.js';

let sharedCarbonTex = null;
let sharedCarbonRough = null;
let sharedBrakeTex = null;
let sharedGlowTex = null;
let sharedFlakeNormal = null;
let sharedHexTex = null;
let sharedPlateTex = null;
let sharedTireTex = null;
let sharedTireRough = null;
let sharedShadowTex = null;
let sharedNitroOuterGeo = null;
let sharedNitroCoreGeo = null;
let sharedNitroOuterMat = null;
let sharedNitroCoreMat = null;
let sharedNitroUniformTime = { value: 0 };
let sharedNitroUniformIgnite = { value: 0 };

function ensureSharedNitroAssets() {
  if (sharedNitroOuterGeo) return;

  const makePlumeGeo = (pts, radialSegs = 16) => {
    const profile = pts.map(([r, len]) => new THREE.Vector2(r, len));
    const g = new THREE.LatheGeometry(profile, radialSegs);
    g.rotateX(-Math.PI / 2);
    return g;
  };

  sharedNitroOuterGeo = makePlumeGeo([
    [0.072, 0.0],
    [0.128, 0.16],
    [0.168, 0.44],
    [0.155, 0.96],
    [0.112, 1.65],
    [0.058, 2.38],
    [0.008, 3.05],
  ], 18);

  sharedNitroCoreGeo = makePlumeGeo([
    [0.054, 0.0],
    [0.088, 0.16],
    [0.092, 0.48],
    [0.068, 1.08],
    [0.032, 1.72],
    [0.004, 2.22],
  ], 14);

  const nitroVert = /* glsl */ `
    uniform float uTime;
    uniform float uIgnite;
    varying vec2 vUv;
    varying vec3 vNrm;
    varying vec3 vView;
    void main() {
      vUv = uv;
      vec3 pos = position;
      float tail = clamp(uv.y, 0.0, 1.0);
      float flutter = sin(tail * 16.0 - uTime * 32.0 + uv.x * 6.2831) * 0.022 * tail * (1.0 + uIgnite * 0.35);
      pos.x *= (1.0 + flutter * 3.8);
      pos.y *= (1.0 + flutter * 3.8);
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      vNrm = normalize(normalMatrix * normal);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `;

  // Lightweight 2-tap noise + baked Mach shock diamonds + soft Fresnel (zero DoubleSide overdraw!)
  const nitroFrag = /* glsl */ `
    uniform float uTime;
    uniform float uIgnite;
    uniform float uIsCore;
    uniform float uAlpha;
    varying vec2 vUv;
    varying vec3 vNrm;
    varying vec3 vView;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    void main() {
      float t = clamp(vUv.y, 0.0, 1.0);
      // Volumetric floor keeps the jet bright and roaring even straight down the exhaust axis in chase cam!
      float ndv = abs(dot(normalize(vNrm), normalize(vView)));
      float edge = smoothstep(0.0, 0.45, ndv) * 0.68 + 0.32;

      float n1 = vnoise(vec2(vUv.x * 7.0, t * 4.5 - uTime * 10.5));
      float n2 = vnoise(vec2(vUv.x * 11.0 + 1.7, t * 7.5 - uTime * 16.0));
      float streak = n1 * 0.62 + n2 * 0.38;

      float tipFade = 1.0 - smoothstep(mix(0.36, 0.28, uIsCore), 0.99, t + (streak - 0.5) * 0.28);
      float mouthFade = smoothstep(0.0, 0.04, t);

      float machWave = 0.5 + 0.5 * cos(t * 22.0 - uTime * 24.0);
      float mach = pow(machWave, 2.8) * (1.0 - smoothstep(0.06, 0.82, t)) * smoothstep(0.02, 0.12, t);

      vec3 cWhite = vec3(0.96, 1.0, 1.0);
      vec3 cCyan = vec3(0.02, 0.88, 1.0);
      vec3 cCobalt = vec3(0.10, 0.38, 1.0);
      vec3 cViolet = vec3(0.48, 0.18, 0.98);

      vec3 col;
      if (uIsCore > 0.5) {
        col = mix(cWhite, cCyan, smoothstep(0.22, 0.82, t));
        col = mix(col, cWhite, mach * 0.78);
      } else {
        vec3 baseCol = mix(cCyan, cCobalt, smoothstep(0.18, 0.66, t));
        baseCol = mix(baseCol, cViolet, smoothstep(0.60, 0.98, t));
        col = mix(baseCol, cCyan, mach * 0.62);
        col = mix(vec3(0.54, 0.30, 1.0), col, smoothstep(0.0, 0.10, t));
      }

      // Single alpha multiply (no squaring!) + HDR power so UnrealBloomPass wraps jets in electric blue halo
      float bodyAlpha = mouthFade * tipFade * edge * uAlpha;
      float power = mix(1.42, 2.45, uIsCore) * (0.88 + streak * 0.34 + mach * 0.62) * (1.0 + uIgnite * 0.85);
      gl_FragColor = vec4(col * power * bodyAlpha, clamp(bodyAlpha, 0.0, 1.0));
    }
  `;

  sharedNitroOuterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: sharedNitroUniformTime,
      uIgnite: sharedNitroUniformIgnite,
      uIsCore: { value: 0.0 },
      uAlpha: { value: 0.88 },
    },
    vertexShader: nitroVert,
    fragmentShader: nitroFrag,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });

  sharedNitroCoreMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: sharedNitroUniformTime,
      uIgnite: sharedNitroUniformIgnite,
      uIsCore: { value: 1.0 },
      uAlpha: { value: 1.0 },
    },
    vertexShader: nitroVert,
    fragmentShader: nitroFrag,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

function ensureSharedTextures() {
  if (!sharedCarbonTex) sharedCarbonTex = createCarbonTexture();
  if (!sharedCarbonRough) sharedCarbonRough = createCarbonRoughnessMap();
  if (!sharedBrakeTex) sharedBrakeTex = createBrakeDiscTexture();
  if (!sharedGlowTex) sharedGlowTex = createGlowTexture();
  if (!sharedFlakeNormal) sharedFlakeNormal = createMetallicFlakeNormalMap();
  if (!sharedHexTex) sharedHexTex = createHexMeshTexture();
  if (!sharedPlateTex) sharedPlateTex = createLicensePlateTexture('42YOJ805');
  if (!sharedTireTex) sharedTireTex = createTireTreadTexture();
  if (!sharedTireRough) sharedTireRough = createTireRoughnessMap();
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

  // Deep soft ambient occlusion contact shadow plane beneath chassis
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.68, 5.45),
    new THREE.MeshBasicMaterial({
      map: sharedShadowTex,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.038;
  root.add(contactShadow);

  // Tight grounded tire-patch ambient occlusion ovals right under each wheel!
  const tireAoGeo = new THREE.PlaneGeometry(0.68, 0.98);
  tireAoGeo.rotateX(-Math.PI / 2);
  const tireAoMat = new THREE.MeshBasicMaterial({
    map: sharedShadowTex,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -5,
  });
  [
    [-0.96, 1.38], [0.96, 1.38],
    [-0.99, -1.32], [0.99, -1.32],
  ].forEach(([tx, tz]) => {
    const patch = new THREE.Mesh(tireAoGeo, tireAoMat);
    patch.position.set(tx, 0.044, tz);
    root.add(patch);
  });

  // === LIQUID-GLASS AUTOMOTIVE CLEAR COAT & HARD-SURFACE MATERIALS ===
  // Player gets full iridescent/sheen candy-pearl clearcoat; AI uses fast clearcoat paint + Standard trims!
  const paintMat = isPlayer
    ? new THREE.MeshPhysicalMaterial({
        color: paintHex,
        metalness,
        roughness: Math.max(0.19, roughness),
        clearcoat: 0.92,
        clearcoatRoughness: 0.095,
        sheen: 0.38,
        sheenRoughness: 0.44,
        sheenColor: new THREE.Color(paintHex).lerp(new THREE.Color(0xffffff), 0.35),
        reflectivity: 0.88,
        iridescence: 0.18,
        iridescenceIOR: 1.48,
        iridescenceThicknessRange: [140, 440],
        normalMap: sharedFlakeNormal,
        normalScale: new THREE.Vector2(0.04, 0.04),
        clearcoatNormalScale: new THREE.Vector2(0.01, 0.01),
        envMapIntensity: 0.95,
      })
    : new THREE.MeshPhysicalMaterial({
        color: paintHex,
        metalness,
        roughness: Math.max(0.2, roughness),
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: 0.9,
      });

  const carbonMat = isPlayer
    ? new THREE.MeshPhysicalMaterial({
        map: sharedCarbonTex,
        roughnessMap: sharedCarbonRough,
        color: 0xffffff,
        metalness: 0.38,
        roughness: 0.85,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.25,
      })
    : new THREE.MeshStandardMaterial({
        map: sharedCarbonTex,
        color: 0xffffff,
        metalness: 0.42,
        roughness: 0.45,
      });

  const glassMat = isPlayer
    ? new THREE.MeshPhysicalMaterial({
        color: 0x05080f,
        metalness: 0.12,
        roughness: 0.07,
        transparent: true,
        opacity: 0.72,
        clearcoat: 0.9,
        clearcoatRoughness: 0.05,
        reflectivity: 0.9,
        envMapIntensity: 1.15,
      })
    : new THREE.MeshStandardMaterial({
        color: 0x060a12,
        metalness: 0.35,
        roughness: 0.12,
        transparent: true,
        opacity: 0.78,
      });

  const engineGlassMat = isPlayer
    ? new THREE.MeshPhysicalMaterial({
        color: 0x0a0e14,
        metalness: 0.25,
        roughness: 0.06,
        transparent: true,
        opacity: 0.48,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
      })
    : new THREE.MeshStandardMaterial({
        color: 0x0a0e14,
        metalness: 0.35,
        roughness: 0.12,
        transparent: true,
        opacity: 0.52,
      });

  const accentMat = isPlayer
    ? new THREE.MeshPhysicalMaterial({
        color: accentHex,
        metalness: 0.55,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      })
    : new THREE.MeshStandardMaterial({
        color: accentHex,
        metalness: 0.55,
        roughness: 0.22,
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
    roughnessMap: sharedTireRough,
    color: 0xffffff,
    roughness: 0.98,
    metalness: 0.06,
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
    emissiveIntensity: 1.15,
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

  // === HARD-SURFACE LOWER CHASSIS TUB (Beltline height so glass canopy & buttresses show cleanly!) ===
  // Notice: sideShape coordinates have X = +Z forward, Y = +Y up, with wheel arch cutouts around z = -1.32 & +1.38!
  const sideShape = new THREE.Shape();
  sideShape.moveTo(-2.26, 0.21); // rear diffuser lower edge
  sideShape.lineTo(-1.74, 0.21);
  // Rear wheel arch cutout (center z=-1.32, y=0.37, r=0.425)
  sideShape.absarc(-1.32, 0.37, 0.425, Math.PI, 0, true);
  sideShape.lineTo(0.97, 0.19);
  // Front wheel arch cutout (center z=+1.38, y=0.35, r=0.41)
  sideShape.absarc(1.38, 0.35, 0.41, Math.PI, 0, true);
  sideShape.lineTo(2.26, 0.17);  // razor-low front nose chin
  sideShape.lineTo(2.40, 0.29);  // sharp angled prow
  sideShape.lineTo(2.24, 0.48);  // creased front bumper plane
  sideShape.lineTo(1.72, 0.63);  // sunken hood nose
  sideShape.lineTo(0.86, 0.72);  // cowl line right at windshield base
  sideShape.lineTo(-0.92, 0.80); // sleek beltline below canopy glass!
  sideShape.lineTo(-1.82, 0.82); // rear haunch crest framing engine bay
  sideShape.lineTo(-2.30, 0.80); // sharp Kamm-tail rear lip
  sideShape.lineTo(-2.33, 0.34); // vertical aero transom
  sideShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(sideShape, {
    depth: 1.56,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.045,
    bevelSegments: 4, // smooth automotive studio-grade body curvature!
    curveSegments: 20,
  });
  bodyGeo.translate(0, 0, -0.78);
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

  // === SCULPTED CHISELED FENDER HAUNCHES WITH TRUE WHEEL-ARCH CUTOUTS (Zero clipping!) ===
  const makeHardFender = (x, z, len, h, w, archCenterY, archRadius) => {
    const fShape = new THREE.Shape();
    const bottomY = 0.21;
    fShape.moveTo(-len / 2, bottomY);
    fShape.lineTo(-archRadius, bottomY);
    // Semicircular wheel-arch opening centered over the axle!
    fShape.absarc(0, archCenterY, archRadius, Math.PI, 0, true);
    fShape.lineTo(len / 2, bottomY);
    fShape.lineTo(len * 0.44, h * 0.90);
    fShape.lineTo(len * 0.20, h * 1.06);
    fShape.lineTo(-len * 0.20, h * 1.08);
    fShape.lineTo(-len * 0.42, h * 0.94);
    fShape.closePath();
    const g = new THREE.ExtrudeGeometry(fShape, {
      depth: w,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.032,
      bevelSegments: 3,
      curveSegments: 20,
    });
    g.translate(0, 0, -w / 2);
    g.rotateY(-Math.PI / 2);
    const m = new THREE.Mesh(g, paintMat);
    m.position.set(x, 0, z);
    m.castShadow = isPlayer;
    m.receiveShadow = isPlayer;
    return m;
  };
  // Positioned cleanly outboard of body tub, arched OVER wheels with ~0.07m clearance!
  bodyTilt.add(makeHardFender(-0.90, 1.38, 1.32, 0.72, 0.24, 0.35, 0.415));
  bodyTilt.add(makeHardFender(0.90, 1.38, 1.32, 0.72, 0.24, 0.35, 0.415));
  bodyTilt.add(makeHardFender(-0.93, -1.32, 1.44, 0.80, 0.26, 0.37, 0.435));
  bodyTilt.add(makeHardFender(0.93, -1.32, 1.44, 0.80, 0.26, 0.37, 0.435));

  // Crisp GT3 wheel-arch pressure-relief louvers atop front fenders
  [-0.90, 0.90].forEach((fx) => {
    for (let i = 0; i < 4; i++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.018, 0.045), darkTrimMat);
      louver.position.set(fx, 0.74, 1.24 + i * 0.095);
      louver.rotation.x = 0.28;
      bodyTilt.add(louver);
    }
  });

  // Recessed dark wheel-well inner liners (tucked inboard of tire face!)
  const archGeo = new THREE.CylinderGeometry(0.41, 0.41, 0.22, 18, 1, false, 0, Math.PI);
  archGeo.rotateZ(Math.PI / 2);
  archGeo.rotateX(-Math.PI / 2);
  [
    [-0.78, 1.38, 0.35], [0.78, 1.38, 0.35],
    [-0.80, -1.32, 0.37], [0.80, -1.32, 0.37],
  ].forEach(([ax, az, ay]) => {
    const well = new THREE.Mesh(archGeo, darkTrimMat);
    well.position.set(ax, ay, az);
    bodyTilt.add(well);
  });

  // === PRECISION COCKPIT CANOPY + STRUCTURAL PILLARS + ROOF SCOOP ===
  const canopyShape = new THREE.Shape();
  canopyShape.moveTo(-0.98, 0.78);
  canopyShape.lineTo(0.86, 0.70);
  canopyShape.lineTo(0.32, 1.15);
  canopyShape.lineTo(-0.36, 1.18);
  canopyShape.lineTo(-0.84, 1.09);
  canopyShape.closePath();
  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
    depth: 1.42,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  canopyGeo.translate(0, 0, -0.71);
  canopyGeo.rotateY(-Math.PI / 2);
  bodyTilt.add(new THREE.Mesh(canopyGeo, glassMat));

  // Painted structural A-pillars framing the glossy smoked windshield!
  [-0.71, 0.71].forEach((px) => {
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.68, 0.08), paintMat);
    aPillar.position.set(px, 0.94, 0.58);
    aPillar.rotation.x = -0.82;
    aPillar.rotation.z = px > 0 ? 0.14 : -0.14;
    aPillar.castShadow = isPlayer;
    bodyTilt.add(aPillar);
  });

  // Crisp carbon roof panel + overhead GT3 air scoop snorkel
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.06, 0.80), carbonMat);
  roofCap.position.set(0, 1.195, -0.22);
  roofCap.castShadow = isPlayer;
  bodyTilt.add(roofCap);

  const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.72), carbonMat);
  roofScoop.position.set(0, 1.265, -0.34);
  roofScoop.castShadow = isPlayer;
  bodyTilt.add(roofScoop);
  const scoopIntake = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.04), darkTrimMat);
  scoopIntake.position.set(0, 1.27, 0.03);
  bodyTilt.add(scoopIntake);

  // Flexible roof telemetry antenna whip (secondary motion reacting to G-force!)
  const antennaPivot = new THREE.Group();
  antennaPivot.position.set(0, 1.32, -0.68);
  const antennaWhip = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.015, 0.42, 6), carbonMat);
  antennaWhip.position.y = 0.21;
  antennaPivot.add(antennaWhip);
  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), neonAccentMat);
  antennaTip.position.y = 0.42;
  antennaPivot.add(antennaTip);
  bodyTilt.add(antennaPivot);

  // Subtle shimmering heat-haze wisps behind high-mounted twin titanium exhaust pipes
  const heatSprites = [];
  [-0.22, 0.22].forEach((hx) => {
    const hMat = new THREE.SpriteMaterial({
      map: sharedGlowTex,
      color: 0xffd2a6,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const hs = new THREE.Sprite(hMat);
    hs.position.set(hx, 0.66, -2.58);
    hs.scale.set(0.55, 0.55, 1);
    bodyTilt.add(hs);
    heatSprites.push(hs);
  });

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
    buttress.castShadow = isPlayer;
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
    skirt.castShadow = isPlayer;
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
  splitter.castShadow = isPlayer;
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

  // === SHARED AAA SHADER-DRIVEN NITROUS AFTERBURNER PLUMES (ZERO SPARKLES, 1x COMPILED SHADER) ===
  ensureSharedNitroAssets();
  const flameGroup = new THREE.Group();
  bodyTilt.add(flameGroup);

  const nitroGroup = new THREE.Group();
  nitroGroup.visible = false;
  flameGroup.add(nitroGroup);

  const nitroPipeJets = [];
  const nitroFlares = [];
  [-0.22, 0.22].forEach((fx) => {
    const jet = new THREE.Group();
    jet.position.set(fx, 0.62, -2.47);
    jet.add(new THREE.Mesh(sharedNitroOuterGeo, sharedNitroOuterMat));
    if (isPlayer) {
      jet.add(new THREE.Mesh(sharedNitroCoreGeo, sharedNitroCoreMat));
    }
    nitroGroup.add(jet);
    nitroPipeJets.push(jet);

    if (isPlayer) {
      const flare = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sharedGlowTex,
          color: 0x38e8ff,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      flare.position.set(fx, 0.62, -2.52);
      flare.scale.set(1.25, 1.02, 1);
      nitroGroup.add(flare);
      nitroFlares.push(flare);
    }
  });

  // Wide rear diffuser cyan bloom halo & clean supersonic shock ring on ignition (player car, zero sparkles!)
  let nitroWash = null;
  let nitroShockRing = null;
  let nitroShockMat = null;
  let nitroShockT = 1.0;
  if (isPlayer) {
    nitroWash = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: sharedGlowTex,
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    nitroWash.position.set(0, 0.56, -2.62);
    nitroWash.scale.set(2.4, 1.18, 1);
    nitroGroup.add(nitroWash);

    nitroShockMat = new THREE.MeshBasicMaterial({
      color: 0x7ce8ff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    nitroShockRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 8, 28), nitroShockMat);
    nitroShockRing.position.set(0, 0.62, -2.58);
    nitroShockRing.visible = false;
    bodyTilt.add(nitroShockRing);
  }

  // Smooth electric-blue rear diffuser & wet-road bounce light while Nitrous fires (player car)
  const nitroLight = isPlayer ? new THREE.PointLight(0x0ea5e9, 0.0, 18.0, 1.45) : null;
  if (nitroLight) {
    nitroLight.position.set(0, 0.58, -3.15);
    bodyTilt.add(nitroLight);
  }
  let smoothNitroLight = 0;

  // Separate group for crisp warm orange-amber gear-shift backfire pops
  const backfireGroup = new THREE.Group();
  const backfireOuterMat = new THREE.MeshBasicMaterial({
    color: 0xff6a1a,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const backfireCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff3c4,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const bfOuterGeo = new THREE.ConeGeometry(0.082, 0.62, 8);
  bfOuterGeo.translate(0, 0.31, 0);
  bfOuterGeo.rotateX(-Math.PI / 2);
  const bfCoreGeo = new THREE.ConeGeometry(0.04, 0.36, 8);
  bfCoreGeo.translate(0, 0.18, 0);
  bfCoreGeo.rotateX(-Math.PI / 2);
  [-0.22, 0.22].forEach((fx) => {
    const bf = new THREE.Group();
    bf.position.set(fx, 0.62, -2.47);
    bf.add(new THREE.Mesh(bfOuterGeo, backfireOuterMat));
    bf.add(new THREE.Mesh(bfCoreGeo, backfireCoreMat));
    backfireGroup.add(bf);
  });
  backfireGroup.visible = false;
  flameGroup.add(backfireGroup);

  let wasBoosting = false;
  let nitroIgnitePulse = 0;

  // === SLIM FORGED-CARBON ALA ACTIVE REAR WING (Huracan Performante gooseneck style) ===
  [-0.44, 0.44].forEach((wx) => {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.26), carbonMat);
    pylon.position.set(wx, 1.00, -1.98);
    pylon.rotation.x = 0.22;
    pylon.castShadow = isPlayer;
    bodyTilt.add(pylon);
  });

  const wingPivot = new THREE.Group();
  wingPivot.position.set(0, 1.22, -2.08);
  bodyTilt.add(wingPivot);

  const mainWing = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.044, 0.30), carbonMat);
  mainWing.castShadow = isPlayer;
  wingPivot.add(mainWing);

  const upperFlap = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.022, 0.08), accentMat);
  upperFlap.position.set(0, 0.032, -0.14);
  upperFlap.rotation.x = 0.22;
  wingPivot.add(upperFlap);

  [-0.99, 0.99].forEach((ex) => {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.22, 0.44), carbonMat);
    endplate.position.set(ex, -0.02, -0.02);
    endplate.castShadow = isPlayer;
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
  const volBeamMats = [];
  if (isPlayer) {
    // Soft Fresnel- & axial-faded volumetric headlight cones slicing through night mist & fog
    const beamVert = /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNrm;
      varying vec3 vView;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNrm = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `;
    const beamFrag = /* glsl */ `
      uniform float uOpacity;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNrm;
      varying vec3 vView;
      void main() {
        float axial = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.08, vUv.y);
        float edge = pow(abs(dot(normalize(vNrm), normalize(vView))), 1.85);
        float a = axial * edge * uOpacity;
        gl_FragColor = vec4(uColor * a, a);
      }
    `;
    const beamGeo = new THREE.ConeGeometry(2.15, 13.5, 18, 1, true);
    beamGeo.translate(0, -6.75, 0);
    beamGeo.rotateX(-Math.PI / 2);

    [-0.68, 0.68].forEach((hx) => {
      const spot = new THREE.SpotLight(0xeef8ff, 0, 105, Math.PI / 5.0, 0.58, 1.25);
      spot.position.set(hx, 0.62, 2.34);
      spot.target.position.set(hx * 0.4, -0.25, 30);
      bodyTilt.add(spot);
      bodyTilt.add(spot.target);
      spotLights.push(spot);

      const bMat = new THREE.ShaderMaterial({
        uniforms: {
          uOpacity: { value: 0.0 },
          uColor: { value: new THREE.Color(0xcde8ff) },
        },
        vertexShader: beamVert,
        fragmentShader: beamFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const beam = new THREE.Mesh(beamGeo, bMat);
      beam.position.set(hx, 0.55, 2.36);
      beam.rotation.x = 0.055;
      beam.visible = false;
      bodyTilt.add(beam);
      volBeamMats.push({ mat: bMat, mesh: beam });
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
    tire.castShadow = isPlayer;
    tire.receiveShadow = isPlayer;
    spinGroup.add(tire);

    // Rounded molded rubber tire shoulder rings (eliminates flat-cylinder look!)
    const shoulderGeo = new THREE.TorusGeometry(wd.radius * 0.90, 0.038, 10, 32);
    shoulderGeo.rotateY(Math.PI / 2);
    [-1, 1].forEach((shSign) => {
      const sh = new THREE.Mesh(shoulderGeo, tireMat);
      sh.position.x = shSign * (wd.width * 0.43);
      spinGroup.add(sh);
    });

    // Sidewall machined outer lip ring (mounted cleanly flush inside rounded tire edge!)
    const lipGeo = new THREE.TorusGeometry(wd.radius * 0.72, 0.018, 10, 28);
    lipGeo.rotateY(Math.PI / 2);
    const lip = new THREE.Mesh(lipGeo, billetAlumMat);
    lip.position.x = sideSign * (wd.width * 0.495);
    spinGroup.add(lip);

    // Dark recessed wheel barrel disc
    const recessGeo = new THREE.CircleGeometry(wd.radius * 0.71, 24);
    recessGeo.rotateY(sideSign > 0 ? Math.PI / 2 : -Math.PI / 2);
    const recess = new THREE.Mesh(recessGeo, darkTrimMat);
    recess.position.x = sideSign * (wd.width * 0.452);
    spinGroup.add(recess);

    // Perforated glowing brake rotor clearly visible behind the forged Y-spokes!
    const discGeo = new THREE.CircleGeometry(wd.radius * 0.56, 22);
    discGeo.rotateY(sideSign > 0 ? Math.PI / 2 : -Math.PI / 2);
    const disc = new THREE.Mesh(discGeo, brakeDiscMat);
    disc.position.x = sideSign * (wd.width * 0.460);
    spinGroup.add(disc);

    // 5 pairs of Y-spoke forged alloy blades recessed cleanly inside machined lip!
    for (let s = 0; s < 5; s++) {
      const baseA = (s / 5) * Math.PI * 2;
      [-0.17, 0.17].forEach((da) => {
        const a = baseA + da;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.026, wd.radius * 0.68, 0.032), billetAlumMat);
        spoke.position.set(
          sideSign * (wd.width * 0.482),
          Math.cos(a) * wd.radius * 0.35,
          Math.sin(a) * wd.radius * 0.35
        );
        spoke.rotation.x = baseA + da * 1.4;
        spinGroup.add(spoke);
      });
    }

    // Center-lock anodized racing nut flush with hub
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.045, 8), caliperMat);
    nut.rotation.z = Math.PI / 2;
    nut.position.x = sideSign * (wd.width * 0.502);
    spinGroup.add(nut);

    // Reposition caliper cleanly on outer face edge of rotor, recessed inside tire lip!
    caliper.position.x = sideSign * (wd.width * 0.465);

    wheels.push({ spinGroup, radius: wd.radius, front: wd.front, x: wd.x, z: wd.z });
  });

  function setPaint(preset) {
    paintMat.color.setHex(preset.hex);
    paintMat.sheenColor.setHex(preset.hex).lerp(new THREE.Color(0xffffff), 0.35);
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

  let isNightRef = false;
  function setNightMode(isNight) {
    isNightRef = !!isNight;
    headlightMat.emissiveIntensity = isNight ? 3.8 : 1.05;
    neonAccentMat.emissiveIntensity = isNight ? 2.6 : 0.62;
    headlightSprites.forEach((s) => {
      s.material.opacity = isNight ? 0.78 : 0.08;
      s.scale.set(isNight ? 2.4 : 0.9, isNight ? 1.35 : 0.52, 1);
    });
    spotLights.forEach((sp) => {
      sp.intensity = isNight ? 72 : 0;
    });
    volBeamMats.forEach((vb) => {
      vb.mesh.visible = isNight;
      vb.mat.uniforms.uOpacity.value = isNight ? 0.16 : 0.0;
    });
    if (underLight) {
      underLight.intensity = isNight ? 3.8 : 0.45;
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

    // Secondary motion: roof telemetry whip sways back with speed & leans with cornering roll
    const speedBend = Math.min(0.62, Math.abs(v) * 0.0075);
    antennaPivot.rotation.x += (-speedBend - (state.pitch || 0) * 4.0 - antennaPivot.rotation.x) * Math.min(1, dt * 12);
    antennaPivot.rotation.z += (-(state.roll || 0) * 4.2 - antennaPivot.rotation.z) * Math.min(1, dt * 12);

    // Exhaust heat haze shimmer scales subtly with RPM & throttle load
    const heatOp = 0.04 + (state.rpmNorm || 0) * 0.09 + (state.boosting ? 0.06 : 0);
    heatSprites.forEach((hs, hi) => {
      const wob = Math.sin(performance.now() * 0.025 + hi * 2.1);
      hs.material.opacity = heatOp * (0.7 + 0.3 * wob);
      hs.position.y = 0.66 + wob * 0.03;
      const sc = 0.42 + (state.rpmNorm || 0) * 0.35;
      hs.scale.set(sc, sc * 1.15, 1);
    });

    const isBraking = state.braking > 0.12;
    taillightMat.emissiveIntensity = isBraking ? 5.6 : 1.45;
    brakeDiscMat.emissiveIntensity = (state.brakeHeat || 0) * 3.4;

    const boosting = !!state.boosting;
    if (boosting && !wasBoosting) {
      nitroIgnitePulse = 1.0; // Clean explosive ignition surge!
      if (nitroShockRing) {
        nitroShockT = 0.0;
        nitroShockRing.visible = true;
      }
    }
    wasBoosting = boosting;
    if (nitroIgnitePulse > 0) {
      nitroIgnitePulse = Math.max(0, nitroIgnitePulse - dt * 4.2);
    }

    // Supersonic expanding ignition shock ring (zero sparkles, pure clean wave)
    if (nitroShockRing && nitroShockT < 1.0) {
      nitroShockT = Math.min(1.0, nitroShockT + dt * 3.5);
      const ease = 1 - Math.pow(1 - nitroShockT, 2.4);
      const s = 1.0 + ease * 5.2;
      nitroShockRing.scale.set(s * 1.18, s * 0.88, 1);
      nitroShockRing.position.z = -2.58 - ease * 2.1;
      nitroShockMat.opacity = (1 - nitroShockT) * 0.85;
      if (nitroShockT >= 1.0) nitroShockRing.visible = false;
    }

    const backfireOn = !boosting && state.flameTimer > 0;
    nitroGroup.visible = boosting;
    backfireGroup.visible = backfireOn;

    if (boosting) {
      const tNow = performance.now() * 0.001;
      const surgeLen = 1.0 + nitroIgnitePulse * 0.55;
      const surgeW = 1.0 + nitroIgnitePulse * 0.28;
      sharedNitroUniformTime.value = tNow;
      if (isPlayer) {
        sharedNitroUniformIgnite.value = nitroIgnitePulse;
      }
      nitroPipeJets.forEach((jet, ji) => {
        const breathe = 0.96 + Math.sin(tNow * 26 + ji * 1.9) * 0.08;
        jet.scale.set(surgeW, surgeW, breathe * surgeLen);
      });
      nitroFlares.forEach((fl, fi) => {
        const pulse = 1.15 + Math.sin(tNow * 30 + fi * 2.3) * 0.14;
        const fs = pulse + nitroIgnitePulse * 0.85;
        fl.scale.set(fs * 1.18, fs * 0.95, 1);
        fl.material.opacity = Math.min(1, 0.86 + nitroIgnitePulse * 0.14);
      });
      if (nitroWash) {
        const ws = 1.0 + Math.sin(tNow * 20) * 0.06 + nitroIgnitePulse * 0.35;
        nitroWash.scale.set(2.45 * ws, 1.22 * ws, 1);
        nitroWash.material.opacity = Math.min(0.82, 0.55 + nitroIgnitePulse * 0.25);
      }
      if (nitroLight) {
        const targetI = (isNightRef ? 34 : 22) + nitroIgnitePulse * 24 + Math.sin(tNow * 22) * 3.0;
        smoothNitroLight += (targetI - smoothNitroLight) * Math.min(1, dt * 18);
        nitroLight.intensity = smoothNitroLight;
      }
    } else {
      if (nitroLight) {
        smoothNitroLight *= Math.exp(-dt * 12);
        nitroLight.intensity = smoothNitroLight < 0.05 ? 0 : smoothNitroLight;
      }
      if (backfireOn) {
        const flick = 0.75 + Math.random() * 0.75;
        backfireGroup.scale.set(1, 1, flick);
      }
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
        if (o.geometry && o.geometry !== sharedNitroOuterGeo && o.geometry !== sharedNitroCoreGeo) {
          o.geometry.dispose();
        }
        if (o.material) {
          if (Array.isArray(o.material)) {
            o.material.forEach((m) => {
              if (m !== sharedNitroOuterMat && m !== sharedNitroCoreMat) m.dispose();
            });
          } else if (o.material !== sharedNitroOuterMat && o.material !== sharedNitroCoreMat) {
            o.material.dispose();
          }
        }
      });
    },
  };
}
