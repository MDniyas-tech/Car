import * as THREE from 'three';

/**
 * Builds 6 distinct, recognizable, sculpted 3D city vehicle models (facing +Z):
 * - 'sedan': contoured 3-box sedan with sloped windshield, trunk & mirrors
 * - 'suv': tall rugged SUV with roof rails, flared fenders & rear hatch
 * - 'sports': low wide coupe with raked canopy, splitter & rear wing
 * - 'taxi': yellow sedan with checkered stripe & glowing rooftop TAXI sign
 * - 'bus': 10.4m city transit bus with panoramic tinted windows, AC pods & LED header
 * - 'van': stepped cab-over delivery van with angled windshield & cargo box
 *
 * Includes rotating wheels/tires, reflective clearcoat paint, brake lights,
 * left/right amber turn indicators, night headlight road-glow pools & distance LOD!
 */

const SHARED_MATS = {
  initialized: false,
  tire: null,
  rim: null,
  glass: null,
  trim: null,
  headlight: null,
  shadow: null,
  headPool: null,
  taxiSign: null,
};

function makeShadowTex() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 64, 10, 32, 64, 52);
  g.addColorStop(0, 'rgba(0,0,0,0.72)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 128);
  return new THREE.CanvasTexture(c);
}

function makeHeadlightPoolTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 16, 4, 64, 64, 68);
  g.addColorStop(0, 'rgba(255,248,220,0.78)');
  g.addColorStop(0.5, 'rgba(235,244,255,0.28)');
  g.addColorStop(1, 'rgba(220,235,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function makeTaxiSignTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 48;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fde047';
  ctx.fillRect(0, 0, 128, 48);
  ctx.fillStyle = '#111827';
  ctx.font = '700 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAXI', 64, 25);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function ensureShared() {
  if (SHARED_MATS.initialized) return;
  SHARED_MATS.tire = new THREE.MeshStandardMaterial({ color: 0x121417, roughness: 0.9, metalness: 0.04 });
  SHARED_MATS.rim = new THREE.MeshStandardMaterial({ color: 0xbac4d0, roughness: 0.25, metalness: 0.88 });
  SHARED_MATS.glass = new THREE.MeshPhysicalMaterial({
    color: 0x0b1524,
    roughness: 0.08,
    metalness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });
  SHARED_MATS.trim = new THREE.MeshStandardMaterial({ color: 0x181c22, roughness: 0.72, metalness: 0.25 });
  SHARED_MATS.headlight = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe6f6ff,
    emissiveIntensity: 2.1,
    roughness: 0.1,
  });
  SHARED_MATS.shadow = new THREE.MeshBasicMaterial({
    map: makeShadowTex(),
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
  });
  SHARED_MATS.headPool = new THREE.MeshBasicMaterial({
    map: makeHeadlightPoolTex(),
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
  });
  SHARED_MATS.taxiSign = new THREE.MeshStandardMaterial({
    map: makeTaxiSignTex(),
    emissiveMap: makeTaxiSignTex(),
    emissive: 0xfde047,
    emissiveIntensity: 1.1,
  });
  SHARED_MATS.initialized = true;
}

function addWheelSet(root, specs, radius, width) {
  const wheels = [];
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 16);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.025, 10);
  rimGeo.rotateZ(Math.PI / 2);
  const barGeo = new THREE.BoxGeometry(width + 0.045, radius * 0.96, radius * 0.14);

  specs.forEach(([x, z]) => {
    const wg = new THREE.Group();
    wg.rotation.order = 'YXZ';
    wg.position.set(x, radius, z);
    wg.add(new THREE.Mesh(tireGeo, SHARED_MATS.tire));
    const rim = new THREE.Mesh(rimGeo, SHARED_MATS.rim);
    wg.add(rim);
    // Cross spokes so wheel rotation is unmistakably visible!
    const sp1 = new THREE.Mesh(barGeo, SHARED_MATS.rim);
    const sp2 = new THREE.Mesh(barGeo, SHARED_MATS.rim);
    sp2.rotation.x = Math.PI / 2;
    wg.add(sp1, sp2);
    root.add(wg);
    wheels.push({ group: wg, radius });
  });
  return wheels;
}

function buildExtrudedProfile(points, width, bevel = 0.07) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.7,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(-Math.PI / 2); // +X in 2D shape -> +Z forward
  return geo;
}

const VEHICLE_SPECS = {
  sedan: { len: 4.6, width: 1.88, wRadius: 0.33, wWidth: 0.24, baseSpeed: 12.5, headZ: 2.34, tailZ: -2.32, lightY: 0.72, indX: 0.78 },
  suv: { len: 4.85, width: 2.02, wRadius: 0.38, wWidth: 0.27, baseSpeed: 11.8, headZ: 2.44, tailZ: -2.42, lightY: 0.94, indX: 0.85 },
  sports: { len: 4.55, width: 2.0, wRadius: 0.34, wWidth: 0.28, baseSpeed: 16.5, headZ: 2.32, tailZ: -2.28, lightY: 0.56, indX: 0.82 },
  taxi: { len: 4.6, width: 1.88, wRadius: 0.33, wWidth: 0.24, baseSpeed: 12.2, headZ: 2.34, tailZ: -2.32, lightY: 0.72, indX: 0.78 },
  bus: { len: 10.4, width: 2.52, wRadius: 0.50, wWidth: 0.34, baseSpeed: 7.8, headZ: 5.2, tailZ: -5.2, lightY: 0.85, indX: 1.08 },
  van: { len: 5.45, width: 2.08, wRadius: 0.36, wWidth: 0.26, baseSpeed: 9.8, headZ: 2.75, tailZ: -2.72, lightY: 0.78, indX: 0.88 },
};

export function getVehicleLength(type) {
  return (VEHICLE_SPECS[type] || VEHICLE_SPECS.sedan).len;
}

export function createCityVehicle(type = 'sedan', paintHex = 0x3b82f6) {
  ensureShared();
  const spec = VEHICLE_SPECS[type] || VEHICLE_SPECS.sedan;
  const root = new THREE.Group();
  const detailGroup = new THREE.Group(); // hidden beyond LOD distance for perf
  root.add(detailGroup);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: type === 'taxi' ? 0xf5b818 : paintHex,
    metalness: type === 'bus' || type === 'van' ? 0.32 : 0.72,
    roughness: type === 'bus' || type === 'van' ? 0.36 : 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const brakeMat = new THREE.MeshStandardMaterial({
    color: 0x5c0909,
    emissive: 0xff1608,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });

  const leftIndMat = new THREE.MeshBasicMaterial({ color: 0x452800 });
  const rightIndMat = new THREE.MeshBasicMaterial({ color: 0x452800 });

  // Soft ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 1.28, spec.len * 1.15),
    SHARED_MATS.shadow
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  // Night headlight illumination pool on road ahead
  const headPool = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 2.1, 8.8),
    SHARED_MATS.headPool.clone()
  );
  headPool.rotation.x = -Math.PI / 2;
  headPool.position.set(0, 0.04, spec.headZ + 4.3);
  detailGroup.add(headPool);

  let wheels = [];

  if (type === 'sedan' || type === 'taxi') {
    const body = new THREE.Mesh(
      buildExtrudedProfile([
        [-2.24, 0.28], [2.26, 0.26], [2.32, 0.64], [1.92, 0.86], [0.95, 0.94],
        [0.42, 1.44], [-0.88, 1.44], [-1.52, 0.98], [-2.26, 0.90],
      ], 1.72, 0.07),
      paintMat
    );
    body.castShadow = true;
    root.add(body);

    const glass = new THREE.Mesh(
      buildExtrudedProfile([
        [-1.36, 0.96], [0.84, 0.96], [0.38, 1.38], [-0.82, 1.38],
      ], 1.62, 0.03),
      SHARED_MATS.glass
    );
    detailGroup.add(glass);

    // Side mirrors
    [-0.98, 0.98].forEach((mx) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.14), paintMat);
      m.position.set(mx, 0.96, 0.68);
      detailGroup.add(m);
    });

    if (type === 'taxi') {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.24), SHARED_MATS.taxiSign);
      sign.position.set(0, 1.6, -0.15);
      root.add(sign);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 3.6), SHARED_MATS.trim);
      stripe.position.set(0, 0.72, 0);
      detailGroup.add(stripe);
    }

    wheels = addWheelSet(root, [[-0.86, 1.42], [0.86, 1.42], [-0.86, -1.36], [0.86, -1.36]], spec.wRadius, spec.wWidth);
  } else if (type === 'suv') {
    const body = new THREE.Mesh(
      buildExtrudedProfile([
        [-2.36, 0.34], [2.36, 0.34], [2.42, 0.96], [1.96, 1.12], [1.02, 1.18],
        [0.48, 1.82], [-2.12, 1.80], [-2.38, 1.08],
      ], 1.86, 0.08),
      paintMat
    );
    body.castShadow = true;
    root.add(body);

    const glass = new THREE.Mesh(
      buildExtrudedProfile([
        [-2.16, 1.18], [0.92, 1.18], [0.46, 1.74], [-2.02, 1.72],
      ], 1.78, 0.03),
      SHARED_MATS.glass
    );
    detailGroup.add(glass);

    // Roof rails
    [-0.68, 0.68].forEach((rx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 2.2), SHARED_MATS.trim);
      rail.position.set(rx, 1.92, -0.78);
      detailGroup.add(rail);
    });
    wheels = addWheelSet(root, [[-0.94, 1.48], [0.94, 1.48], [-0.94, -1.46], [0.94, -1.46]], spec.wRadius, spec.wWidth);
  } else if (type === 'sports') {
    const body = new THREE.Mesh(
      buildExtrudedProfile([
        [-2.2, 0.2], [2.24, 0.18], [2.32, 0.44], [1.56, 0.66], [0.78, 0.72],
        [0.24, 1.12], [-0.72, 1.12], [-1.62, 0.84], [-2.22, 0.78],
      ], 1.84, 0.08),
      paintMat
    );
    body.castShadow = true;
    root.add(body);

    const canopy = new THREE.Mesh(
      buildExtrudedProfile([
        [-1.08, 0.78], [0.74, 0.74], [0.22, 1.1], [-0.66, 1.09],
      ], 1.48, 0.04),
      SHARED_MATS.glass
    );
    detailGroup.add(canopy);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.07, 0.3), SHARED_MATS.trim);
    wing.position.set(0, 1.04, -2.06);
    detailGroup.add(wing);
    wheels = addWheelSet(root, [[-0.92, 1.38], [0.92, 1.38], [-0.94, -1.32], [0.94, -1.32]], spec.wRadius, spec.wWidth);
  } else if (type === 'bus') {
    const body = new THREE.Mesh(
      buildExtrudedProfile([
        [-5.1, 0.42], [5.1, 0.42], [5.18, 1.8], [4.95, 3.05], [-5.0, 3.05], [-5.15, 1.2],
      ], 2.38, 0.08),
      paintMat
    );
    body.castShadow = true;
    root.add(body);

    // Panoramic tinted window band
    const winBand = new THREE.Mesh(new THREE.BoxGeometry(2.58, 1.08, 9.65), SHARED_MATS.glass);
    winBand.position.set(0, 2.02, 0.15);
    detailGroup.add(winBand);

    // Rooftop AC pods
    [-2.4, 1.6].forEach((az) => {
      const ac = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 1.8), SHARED_MATS.trim);
      ac.position.set(0, 3.28, az);
      detailGroup.add(ac);
    });

    // LED route header
    const header = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.28, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    header.position.set(0, 2.74, 5.14);
    detailGroup.add(header);

    wheels = addWheelSet(
      root,
      [[-1.16, 3.2], [1.16, 3.2], [-1.16, -2.55], [1.16, -2.55], [-1.16, -3.72], [1.16, -3.72]],
      spec.wRadius,
      spec.wWidth
    );
  } else {
    // Delivery Van
    const body = new THREE.Mesh(
      buildExtrudedProfile([
        [-2.68, 0.34], [2.62, 0.34], [2.72, 1.08], [2.25, 1.48], [1.72, 2.28], [-2.68, 2.28],
      ], 1.94, 0.07),
      paintMat
    );
    body.castShadow = true;
    root.add(body);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.72, 0.65), SHARED_MATS.glass);
    windshield.position.set(0, 1.62, 2.1);
    windshield.rotation.x = 0.48;
    detailGroup.add(windshield);

    const cargoStripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.12, 0.24, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 })
    );
    cargoStripe.position.set(0, 1.42, -0.82);
    detailGroup.add(cargoStripe);

    wheels = addWheelSet(root, [[-0.96, 1.62], [0.96, 1.62], [-0.96, -1.58], [0.96, -1.58]], spec.wRadius, spec.wWidth);
  }

  // Headlights, Taillights/Brake Lights & Left/Right Amber Turn Indicators
  const hlGeo = new THREE.BoxGeometry(0.38, 0.16, 0.1);
  [-spec.indX * 0.85, spec.indX * 0.85].forEach((hx) => {
    const hl = new THREE.Mesh(hlGeo, SHARED_MATS.headlight);
    hl.position.set(hx, spec.lightY, spec.headZ);
    root.add(hl);
  });

  const tlGeo = new THREE.BoxGeometry(0.46, 0.15, 0.1);
  [-spec.indX * 0.8, spec.indX * 0.8].forEach((tx) => {
    const tl = new THREE.Mesh(tlGeo, brakeMat);
    tl.position.set(tx, spec.lightY + 0.06, spec.tailZ);
    root.add(tl);
  });

  // Left (+X) & Right (-X) amber turn indicators (front & rear)
  const indGeo = new THREE.BoxGeometry(0.16, 0.12, 0.12);
  [-1, 1].forEach((side) => {
    const mat = side > 0 ? leftIndMat : rightIndMat;
    const fInd = new THREE.Mesh(indGeo, mat);
    fInd.position.set(side * spec.indX, spec.lightY - 0.02, spec.headZ - 0.02);
    const rInd = new THREE.Mesh(indGeo, mat);
    rInd.position.set(side * spec.indX, spec.lightY + 0.04, spec.tailZ + 0.02);
    detailGroup.add(fInd, rInd);
  });

  return {
    root,
    detailGroup,
    headPool,
    wheels,
    brakeMat,
    leftIndMat,
    rightIndMat,
    spec,
    setLOD(isNear) {
      detailGroup.visible = isNear;
    },
    setNightMode(isNight) {
      headPool.material.opacity = isNight ? 0.58 : 0.0;
    },
    updateLights(braking, turnDir, blinkOn) {
      brakeMat.emissiveIntensity = braking ? 3.8 : 0.55;
      leftIndMat.color.setHex(turnDir === 1 && blinkOn ? 0xffaa00 : 0x3a2400);
      rightIndMat.color.setHex(turnDir === -1 && blinkOn ? 0xffaa00 : 0x3a2400);
    },
    spinWheels(speed, dt) {
      for (let i = 0; i < wheels.length; i++) {
        wheels[i].group.rotation.x += (speed / wheels[i].radius) * dt;
      }
    },
    setSuspension(pitch = 0, roll = 0, steerAngle = 0) {
      root.rotation.x = pitch;
      root.rotation.z = roll;
      // Gently steer front wheel pair visually during intersection turns
      for (let i = 0; i < Math.min(2, wheels.length); i++) {
        wheels[i].group.rotation.y = steerAngle;
      }
    },
  };
}
