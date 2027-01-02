import * as THREE from 'three';

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uGroundColor;
  uniform vec3 uSunDir;
  uniform vec3 uMoonDir;
  uniform vec3 uSunColor;
  uniform float uStarAmount;
  uniform float uCloudCoverage;
  uniform float uCloudDarkness;
  uniform float uLightningFlash;
  uniform float uTime;

  varying vec3 vWorldDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec3(13.1, 7.7, 3.3);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vWorldDir);
    float h = d.y;
    vec3 sd = normalize(uSunDir);
    float sunAmt = max(dot(d, sd), 0.0);

    // Rayleigh atmospheric dome — properly linear-space darkened for both Day Storm & Deep Night Storm!
    float isNight = clamp(uStarAmount, 0.0, 1.0);
    vec3 stormTop = mix(vec3(0.045, 0.058, 0.082), vec3(0.003, 0.006, 0.014), isNight);
    vec3 stormMid = mix(vec3(0.075, 0.095, 0.128), vec3(0.006, 0.011, 0.024), isNight);
    vec3 stormHor = mix(vec3(0.115, 0.138, 0.175), vec3(0.012, 0.018, 0.036), isNight);

    vec3 topC = mix(uTopColor, stormTop, uCloudDarkness * 0.78);
    vec3 midC = mix(uMidColor, stormMid, uCloudDarkness * 0.80);
    vec3 horC = mix(uHorizonColor, stormHor, uCloudDarkness * 0.76);

    vec3 col;
    if (h >= 0.0) {
      // Optical-depth Rayleigh zenith curve + warm Mie horizon scatter (true HDRI dynamic range)
      float airMass = pow(max(h, 0.001), 0.42);
      float t1 = smoothstep(0.0, 0.24, airMass);
      float t2 = smoothstep(0.22, 0.94, airMass);
      col = mix(horC, midC, t1);
      col = mix(col, topC, t2);
      // Warm Rayleigh horizon band & golden sunset scattering toward sun azimuth
      float lowSun = clamp(1.0 - max(sd.y, 0.0) * 1.45, 0.15, 1.0);
      float band = exp(-h * 8.5) * (1.0 - uCloudDarkness * 0.65) * (1.0 - isNight * 0.78);
      col += uSunColor * band * (0.12 + pow(sunAmt, 2.8) * 0.34 * lowSun);
      // Subtle cool violet anti-solar twilight arch opposite low sun
      float antiSun = pow(max(dot(d, -sd), 0.0), 2.5) * exp(-h * 6.5) * lowSun * (1.0 - isNight * 0.8);
      col += vec3(0.18, 0.12, 0.26) * antiSun * (1.0 - uCloudDarkness * 0.6) * 0.24;
    } else {
      col = mix(horC, uGroundColor, smoothstep(0.0, -0.35, h));
    }

    // Physical Mie scattering halo & crisp HDR solar corona
    float sunVis = (1.0 - uCloudDarkness * 0.86) * (1.0 - isNight * 0.62);
    col += uSunColor * pow(sunAmt, 12.0) * 0.20 * sunVis * smoothstep(-0.06, 0.18, h);
    col += uSunColor * pow(sunAmt, 160.0) * 0.52 * sunVis;
    col += uSunColor * smoothstep(0.99935, 0.99982, sunAmt) * 1.45 * sunVis;

    // Luminous silver Moonlight disc & soft atmospheric halo rising opposite the sun
    float moonAmt = max(dot(d, normalize(uMoonDir)), 0.0);
    float moonVis = isNight * (1.0 - uCloudDarkness * 0.65) * smoothstep(-0.04, 0.14, h);
    col += vec3(0.56, 0.72, 0.96) * pow(moonAmt, 18.0) * 0.14 * moonVis;
    col += vec3(0.82, 0.90, 1.0) * pow(moonAmt, 420.0) * 0.55 * moonVis;
    col += vec3(0.94, 0.97, 1.0) * smoothstep(0.9992, 0.9996, moonAmt) * 1.35 * moonVis;

    // Two-layer parallax clouds: puffy sunlit lower cumulus + wispy upper cirrus
    if (h > 0.015) {
      float horizonFade = smoothstep(0.015, 0.22, h);
      float zenithFade = 1.0 - smoothstep(0.86, 0.99, h) * 0.15;

      // Upper high-altitude cirrus wisps
      vec2 cpHi = d.xz / (h + 0.24) * 1.15 + vec2(uTime * 0.0055, uTime * 0.0022);
      float hi = fbm(vec3(cpHi * 2.1, 1.4));
      float hiMask = smoothstep(0.56 - uCloudCoverage * 0.18, 0.86, hi) * horizonFade * 0.42;
      vec3 hiCol = mix(midC * 1.38, uSunColor * 1.25, pow(sunAmt, 3.0) * 0.65 + 0.2);
      if (uStarAmount > 0.4) hiCol *= 0.22;
      col = mix(col, hiCol, hiMask);

      // Lower volumetric-style cumulus deck with sunlit silver lining & shadowed undersides
      vec2 cpLo = d.xz / (h + 0.14) * 1.55 + vec2(uTime * 0.011, uTime * 0.0045);
      float nLo = fbm(vec3(cpLo * 1.45, 0.5));
      float edgeStart = mix(0.68, 0.22, uCloudCoverage);
      float edgeEnd = mix(0.92, 0.58, uCloudCoverage);
      float loMask = smoothstep(edgeStart, edgeEnd, nLo) * horizonFade * zenithFade;

      // Pseudo directional self-shadow sample offset toward sun
      vec2 sunStep = normalize(sd.xz + vec2(0.0001)) * 0.09;
      float nLit = fbm(vec3((cpLo + sunStep) * 1.45, 0.5));
      float lit = clamp(0.55 + (nLo - nLit) * 2.6, 0.15, 1.0);

      vec3 cloudBase = mix(vec3(0.18, 0.21, 0.26), vec3(0.032, 0.042, 0.062), uCloudDarkness);
      vec3 cloudBright = mix(mix(vec3(0.58, 0.58, 0.60), uSunColor * 0.85, 0.38), vec3(0.085, 0.105, 0.135), uCloudDarkness * 0.88);
      if (isNight > 0.2) {
        float nightDim = mix(1.0, 0.09, isNight);
        cloudBase *= nightDim;
        cloudBright *= nightDim;
      }
      // Subtle silver-lining forward scatter when viewing toward sun
      float silver = pow(sunAmt, 8.0) * (1.0 - loMask * 0.5) * (1.0 - uCloudDarkness * 0.65) * (1.0 - isNight * 0.8) * 0.36;
      vec3 loCol = mix(cloudBase, cloudBright, lit) + uSunColor * silver;
      col = mix(col, loCol, loMask * mix(0.68, 0.92, uCloudCoverage));
    }

    // Distant storm sheet-lightning illumination inside clouds
    if (uLightningFlash > 0.01) {
      col += vec3(0.55, 0.72, 1.0) * uLightningFlash * smoothstep(-0.05, 0.55, h) * 0.38;
    }

    // Crisp twinkling night sky stars (dimmed behind heavy clouds)
    if (uStarAmount > 0.01 && h > 0.05) {
      vec3 sp = floor(d * 280.0);
      float s = hash(sp);
      if (s > 0.9962) {
        float twinkle = 0.68 + 0.32 * sin(uTime * 2.2 + s * 400.0);
        float cloudBlock = 1.0 - uCloudCoverage * 0.78;
        col += vec3(0.88, 0.93, 1.0) * ((s - 0.9962) / 0.0038) * uStarAmount * cloudBlock * smoothstep(0.05, 0.32, h) * twinkle * 1.45;
      }
    }

    // Subtle blue-noise-style dither eliminates 8-bit banding across smooth HDRI sky gradients
    float dither = (hash(d * 1024.0 + uTime * 0.01) - 0.5) * 0.004;
    gl_FragColor = vec4(max(col + dither, vec3(0.0)), 1.0);
  }
`;

export class SkyEnvironment {
  constructor(scene, renderer, isMobile = false) {
    this.scene = scene;
    this.renderer = renderer;
    this.isMobile = !!isMobile;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();
    this.envRT = null;

    this.uniforms = {
      uTopColor: { value: new THREE.Color(0x1d4375) },
      uMidColor: { value: new THREE.Color(0x6280a6) },
      uHorizonColor: { value: new THREE.Color(0xf2ad6c) },
      uGroundColor: { value: new THREE.Color(0x282b30) },
      uSunDir: { value: new THREE.Vector3(0.6, 0.28, 0.7).normalize() },
      uMoonDir: { value: new THREE.Vector3(-0.6, 0.35, -0.7).normalize() },
      uSunColor: { value: new THREE.Color(0xffcf94) },
      uStarAmount: { value: 0 },
      uCloudCoverage: { value: 0.28 },
      uCloudDarkness: { value: 0.0 },
      uLightningFlash: { value: 0.0 },
      uTime: { value: 0 },
    };

    const skyGeo = new THREE.SphereGeometry(1400, 48, 28);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    this.skyMesh = new THREE.Mesh(skyGeo, this.skyMat);
    scene.add(this.skyMesh);

    // Primary Sun / Moon key light with tight high-res soft-penumbra PCF shadow map following player
    this.sunLight = new THREE.DirectionalLight(0xffcf94, 3.1);
    this.sunLight.castShadow = true;
    const shadowRes = this.isMobile ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 320;
    const d = this.isMobile ? 64 : 76; // tight frustum around hero & nearby rivals for sharper soft shadows!
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.radius = this.isMobile ? 2.8 : 3.5;
    this.sunLight.shadow.blurSamples = this.isMobile ? 4 : 5;
    this.sunLight.shadow.bias = -0.00028;
    this.sunLight.shadow.normalBias = 0.028;
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    // Cool sky-opposite rim/fill bounce light for richer hard-surface car contour separation!
    this.fillLight = new THREE.DirectionalLight(0x88b4f0, 0.55);
    scene.add(this.fillLight);

    // Soft sky-ground bounce ambient light
    this.hemiLight = new THREE.HemisphereLight(0x9ac0e8, 0x4b4236, 0.85);
    scene.add(this.hemiLight);

    // Atmospheric exponential fog
    this.fog = new THREE.FogExp2(0xd9a980, 0.00145);
    scene.fog = this.fog;

    this.sunDir = new THREE.Vector3(0.6, 0.28, 0.7).normalize();
    this.nightMode = false;

    this.currentPreset = null;
    this._baseSunIntensity = 3.1;
    this._baseHemiIntensity = 0.85;
    this._baseFogDensity = 0.00145;
    this._baseFogColor = new THREE.Color(0xd9a980);
    this._baseExposure = 1.04;
    this._stormFogColor = new THREE.Color(0x3a4352);
  }

  applyPreset(preset, onNightToggle) {
    this.currentPreset = preset;
    this.uniforms.uTopColor.value.setHex(preset.skyTop);
    this.uniforms.uMidColor.value.setHex(preset.skyMid);
    this.uniforms.uHorizonColor.value.setHex(preset.skyHorizon);
    this.uniforms.uSunColor.value.setHex(preset.sunColor);
    this.uniforms.uStarAmount.value = preset.ambientNight ? 1.0 : 0.0;
    this.uniforms.uGroundColor.value.setHex(preset.ambientNight ? 0x0c1018 : 0x3b3832);

    const elev = preset.sunElevation;
    const azim = preset.sunAzimuth;
    this.sunDir.set(
      Math.cos(elev) * Math.sin(azim),
      Math.sin(elev),
      Math.cos(elev) * Math.cos(azim)
    ).normalize();
    this.uniforms.uSunDir.value.copy(this.sunDir);

    this._baseSunIntensity = preset.sunIntensity;
    this._baseHemiIntensity = preset.hemiIntensity;
    this._baseFogDensity = preset.fogDensity;
    this._baseFogColor.setHex(preset.fogColor);
    this._baseExposure = preset.exposure;
    this._stormFogColor.setHex(preset.ambientNight ? 0x03060e : 0x2c3544);

    this.sunLight.color.setHex(preset.sunColor);
    this.sunLight.intensity = preset.sunIntensity;
    this.fillLight.color.setHex(preset.ambientNight ? 0x3b67a8 : 0x8fb8f0);
    this.fillLight.intensity = preset.ambientNight ? 0.38 : 0.58;
    this.hemiLight.color.setHex(preset.hemiSky);
    this.hemiLight.groundColor.setHex(preset.hemiGround);
    this.hemiLight.intensity = preset.hemiIntensity;

    this.fog.color.copy(this._baseFogColor);
    this.fog.density = preset.fogDensity;
    this.renderer.toneMappingExposure = preset.exposure;
    this.nightMode = preset.ambientNight;

    this.bakeEnvMap(preset.envIntensity);
    if (onNightToggle) onNightToggle(preset.ambientNight);
  }

  applyWeatherState(weatherState) {
    // Dynamically blend sky cloud cover, darkness, sunlight, fog, exposure & lightning flash
    this.uniforms.uCloudCoverage.value = weatherState.cloudCoverage;
    this.uniforms.uCloudDarkness.value = weatherState.cloudDarkness;
    this.uniforms.uLightningFlash.value = weatherState.lightningFlash || 0;

    const flashBoost = (weatherState.lightningFlash || 0) * (this.nightMode ? 0.32 : 0.72);
    this.sunLight.intensity = this._baseSunIntensity * weatherState.sunMult + flashBoost;
    this.hemiLight.intensity = this._baseHemiIntensity * weatherState.hemiMult + flashBoost * 0.15;
    this.fog.density = this._baseFogDensity * weatherState.fogMult * (this.nightMode ? 0.58 : 0.88);
    this.fog.color.copy(this._baseFogColor).lerp(this._stormFogColor, weatherState.cloudDarkness * 0.86);
    this.renderer.toneMappingExposure = this._baseExposure + (weatherState.exposureOffset || 0) * (this.nightMode ? 0.1 : 0.6);
  }

  applyClockSample(sample) {
    // Smooth continuous frame-by-frame transition across the 24h day-night cycle
    this.uniforms.uTopColor.value.copy(sample.top);
    this.uniforms.uMidColor.value.copy(sample.mid);
    this.uniforms.uHorizonColor.value.copy(sample.hor);
    this.uniforms.uSunColor.value.copy(sample.sun);
    this.uniforms.uSunDir.value.copy(sample.sunDir);
    this.uniforms.uMoonDir.value.copy(sample.moonDir);
    this.uniforms.uStarAmount.value = sample.nightFactor;
    this.uniforms.uGroundColor.value.setRGB(
      0.04 + (1 - sample.nightFactor) * 0.14,
      0.05 + (1 - sample.nightFactor) * 0.13,
      0.08 + (1 - sample.nightFactor) * 0.09
    );

    this.sunDir.copy(sample.activeKeyDir || sample.sunDir);
    this._baseSunIntensity = sample.sunIntensity;
    this._baseHemiIntensity = sample.hemiIntensity;
    this._baseFogDensity = sample.fogDensity;
    this._baseFogColor.copy(sample.fog);
    this._baseExposure = sample.exposure;
    this._stormFogColor.setHex(sample.nightFactor > 0.55 ? 0x03060e : 0x2c3544);

    this.sunLight.color.copy(sample.sun);
    this.hemiLight.color.copy(sample.hemiSky);
    this.hemiLight.groundColor.copy(sample.hemiGnd);
    this.fillLight.color.setHex(sample.nightFactor > 0.5 ? 0x3b67a8 : 0x8fb8f0);
    this.fillLight.intensity = 0.34 + (1 - sample.nightFactor) * 0.24;
    this.nightMode = sample.nightFactor > 0.55;
    this.scene.environmentIntensity = 0.72 + (1 - sample.nightFactor) * 0.32;
  }

  bakeEnvMap(envIntensity = 1.0) {
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(
      new THREE.SphereGeometry(50, 32, 18),
      this.skyMat.clone()
    );
    envSky.material.uniforms = {
      uTopColor: { value: this.uniforms.uTopColor.value.clone() },
      uMidColor: { value: this.uniforms.uMidColor.value.clone() },
      uHorizonColor: { value: this.uniforms.uHorizonColor.value.clone() },
      uGroundColor: { value: this.uniforms.uGroundColor.value.clone() },
      uSunDir: { value: this.sunDir.clone() },
      uMoonDir: { value: this.uniforms.uMoonDir.value.clone() },
      uSunColor: { value: this.uniforms.uSunColor.value.clone() },
      uStarAmount: { value: this.uniforms.uStarAmount.value },
      uCloudCoverage: { value: this.uniforms.uCloudCoverage.value },
      uCloudDarkness: { value: this.uniforms.uCloudDarkness.value },
      uLightningFlash: { value: 0 },
      uTime: { value: 0 },
    };
    envScene.add(envSky);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(46, 24),
      new THREE.MeshBasicMaterial({
        color: this.nightMode ? 0x0e131e : 0x3b3d40,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -4;
    envScene.add(floor);

    // HDRI softbox bounce strips so curved clearcoat car panels & glass show sleek gradient reflections!
    const bouncePanels = [];
    if (this.nightMode) {
      const stripMat = new THREE.MeshBasicMaterial({ color: 0xe6f0ff });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(18, 3.2), stripMat);
        panel.position.set(Math.cos(a) * 28, 16, Math.sin(a) * 28);
        panel.lookAt(0, 0, 0);
        envScene.add(panel);
        bouncePanels.push(panel);
      }
    } else {
      const warmBand = new THREE.MeshBasicMaterial({ color: this.uniforms.uSunColor.value.clone().multiplyScalar(1.35) });
      const coolBand = new THREE.MeshBasicMaterial({ color: this.uniforms.uMidColor.value.clone().lerp(new THREE.Color(0xdbeafe), 0.45).multiplyScalar(1.15) });
      const keyStrip = new THREE.Mesh(new THREE.PlaneGeometry(34, 8), warmBand);
      keyStrip.position.set(this.sunDir.x * 32, Math.max(10, this.sunDir.y * 32), this.sunDir.z * 32);
      keyStrip.lookAt(0, 0, 0);
      envScene.add(keyStrip);
      bouncePanels.push(keyStrip);
      const fillStrip = new THREE.Mesh(new THREE.PlaneGeometry(38, 10), coolBand);
      fillStrip.position.set(-this.sunDir.x * 32, 18, -this.sunDir.z * 32);
      fillStrip.lookAt(0, 0, 0);
      envScene.add(fillStrip);
      bouncePanels.push(fillStrip);
    }

    const oldRT = this.envRT;
    this.envRT = this.pmrem.fromScene(envScene, 0.012);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = envIntensity;
    if (oldRT) oldRT.dispose();
    envSky.geometry.dispose();
    envSky.material.dispose();
    floor.geometry.dispose();
    floor.material.dispose();
    bouncePanels.forEach((p) => { p.geometry.dispose(); p.material.dispose(); });
  }

  update(dt, focusPos) {
    this.uniforms.uTime.value += dt;
    this.skyMesh.position.copy(focusPos);

    this.sunLight.position.set(
      focusPos.x + this.sunDir.x * 165,
      focusPos.y + this.sunDir.y * 165,
      focusPos.z + this.sunDir.z * 165
    );
    this.sunLight.target.position.copy(focusPos);
    this.sunLight.target.updateMatrixWorld();

    // Cool rim fill positioned opposite the sun to sculpt car fender silhouettes
    this.fillLight.position.set(
      focusPos.x - this.sunDir.x * 80,
      focusPos.y + 42,
      focusPos.z - this.sunDir.z * 80
    );
  }
}
