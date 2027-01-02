import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * Screen-space volumetric Sun God Rays (radial light-scattering march)
 * + Velocity-driven Radial Motion Blur + Subtle High-Speed Chromatic Aberration.
 */
const GodRaysShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSunScreenPos: { value: new THREE.Vector2(0.5, 0.72) },
    uIntensity: { value: 0.24 },
    uSunColor: { value: new THREE.Color(0xffd29d) },
    uExposure: { value: 0.16 },
    uDecay: { value: 0.935 },
    uDensity: { value: 0.68 },
    uWeight: { value: 0.15 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreenPos;
    uniform float uIntensity;
    uniform vec3 uSunColor;
    uniform float uExposure;
    uniform float uDecay;
    uniform float uDensity;
    uniform float uWeight;

    varying vec2 vUv;

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uIntensity < 0.005) {
        gl_FragColor = base;
        return;
      }

      vec2 deltaTex = (vUv - uSunScreenPos) * (uDensity / 16.0);
      vec2 coord = vUv;
      float illumDecay = 1.0;
      vec3 rays = vec3(0.0);

      for (int i = 0; i < 16; i++) {
        coord -= deltaTex;
        vec2 c = clamp(coord, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, c).rgb;
        // Isolate solar/moonlight/HDR light sources so clearcoat reflections stay crisp
        float lum = dot(s, vec3(0.299, 0.587, 0.114));
        float mask = smoothstep(1.18, 2.05, lum);
        rays += s * mask * illumDecay * (uWeight * 1.65);
        illumDecay *= 0.89;
      }

      // Soft radial atmospheric falloff with safety clamp
      float dist = length(vUv - uSunScreenPos);
      float radial = smoothstep(1.05, 0.0, dist);
      vec3 godRayCol = rays * uExposure * uSunColor * uIntensity * (0.28 + radial * 0.72);
      godRayCol = min(godRayCol, vec3(0.26));

      gl_FragColor = vec4(base.rgb + godRayCol, base.a);
    }
  `,
};

const MotionBlurShader = {
  uniforms: {
    tDiffuse: { value: null },
    uCenter: { value: new THREE.Vector2(0.5, 0.44) },
    uStrength: { value: 0.0 },
    uChroma: { value: 0.0 },
    uVignette: { value: 0.28 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uCenter;
    uniform float uStrength;
    uniform float uChroma;
    uniform float uVignette;

    varying vec2 vUv;

    void main() {
      vec2 toEdge = vUv - uCenter;
      float r = length(toEdge);

      // Early exit when stopped/cruising so postFX costs almost zero GPU!
      if (uStrength < 0.002 && uChroma < 0.0004) {
        vec3 base = texture2D(tDiffuse, vUv).rgb;
        float vig = 1.0 - smoothstep(0.45, 1.15, r) * uVignette;
        gl_FragColor = vec4(base * vig, 1.0);
        return;
      }

      // Keep center focal point (car & upcoming apex) razor-sharp!
      float edgeMask = smoothstep(0.16, 0.78, r);
      vec2 dir = toEdge * uStrength * edgeMask;

      vec3 col = vec3(0.0);
      if (uStrength > 0.002) {
        const int SAMPLES = 7;
        for (int i = 0; i < SAMPLES; i++) {
          float t = (float(i) / float(SAMPLES - 1)) - 0.15;
          vec2 uvS = clamp(vUv - dir * t, vec2(0.001), vec2(0.999));
          col += texture2D(tDiffuse, uvS).rgb;
        }
        col /= float(SAMPLES);
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      // Subtle high-speed / boost radial chromatic aberration at outer edges
      float ch = uChroma * edgeMask * edgeMask;
      if (ch > 0.0002) {
        vec2 cOff = toEdge * ch;
        col.r = mix(col.r, texture2D(tDiffuse, clamp(vUv + cOff, 0.001, 0.999)).r, 0.65);
        col.b = mix(col.b, texture2D(tDiffuse, clamp(vUv - cOff, 0.001, 0.999)).b, 0.65);
      }

      // Subtle cinematic edge vignette for grounded motorsport contrast
      float vig = 1.0 - smoothstep(0.45, 1.15, r) * uVignette;
      col *= vig;

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

const ColorGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uShadowTint: { value: new THREE.Color(0x0c1626) },
    uHighlightTint: { value: new THREE.Color(0xffe6cc) },
    uGradeStrength: { value: 0.22 },
    uContrast: { value: 1.07 },
    uSaturation: { value: 1.1 },
    uDofAmount: { value: 0.0 },
    uExposureTrim: { value: 1.0 },
    uAoStrength: { value: 0.34 },
    uTexelSize: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
    uTime: { value: 0.0 },
    uGrainStrength: { value: 0.016 },
    uLift: { value: new THREE.Vector3(0.0, 0.004, 0.010) },
    uGain: { value: new THREE.Vector3(1.03, 1.0, 0.97) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    uniform float uGradeStrength;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uDofAmount;
    uniform float uExposureTrim;
    uniform float uAoStrength;
    uniform vec2 uTexelSize;
    uniform float uTime;
    uniform float uGrainStrength;
    uniform vec3 uLift;
    uniform vec3 uGain;

    varying vec2 vUv;

    float cgHash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;

      // Fast single-pass micro-crevice Ambient Occlusion (zero extra draw calls!)
      // Deepens contact seams, wheel arches, louvers, hex grilles, curbs & building corners naturally.
      if (uAoStrength > 0.01) {
        float cLum = dot(col, vec3(0.299, 0.587, 0.114));
        vec2 r1 = uTexelSize * 2.5;
        vec2 r2 = uTexelSize * 6.0;
        float occ = 0.0;
        float s0 = dot(texture2D(tDiffuse, vUv + vec2( r1.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
        float s1 = dot(texture2D(tDiffuse, vUv + vec2(-r1.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
        float s2 = dot(texture2D(tDiffuse, vUv + vec2( 0.0,  r1.y)).rgb, vec3(0.299, 0.587, 0.114));
        float s3 = dot(texture2D(tDiffuse, vUv + vec2( 0.0, -r1.y)).rgb, vec3(0.299, 0.587, 0.114));
        float s4 = dot(texture2D(tDiffuse, vUv + vec2( r2.x,  r2.y)).rgb, vec3(0.299, 0.587, 0.114));
        float s5 = dot(texture2D(tDiffuse, vUv + vec2(-r2.x,  r2.y)).rgb, vec3(0.299, 0.587, 0.114));
        float s6 = dot(texture2D(tDiffuse, vUv + vec2( r2.x, -r2.y)).rgb, vec3(0.299, 0.587, 0.114));
        float s7 = dot(texture2D(tDiffuse, vUv + vec2(-r2.x, -r2.y)).rgb, vec3(0.299, 0.587, 0.114));
        float avgN = (s0 + s1 + s2 + s3 + s4 + s5 + s6 + s7) * 0.125;
        // Crevice factor: only darken concave/darker pockets next to brighter neighbors (never muddy skies!)
        float cavity = clamp((avgN - cLum) / max(0.08, avgN + 0.12), 0.0, 1.0);
        // Protect bright emissives/sky from darkening
        float skyMask = 1.0 - smoothstep(0.62, 1.15, cLum);
        occ = cavity * skyMask * uAoStrength;
        col *= (1.0 - occ * 0.85);
      }

      // Photo Mode radial aperture depth-of-field soften
      if (uDofAmount > 0.01) {
        float dist = length(vUv - vec2(0.5, 0.5));
        float blurR = smoothstep(0.18, 0.68, dist) * uDofAmount * 0.008;
        if (blurR > 0.0005) {
          vec3 b = vec3(0.0);
          b += texture2D(tDiffuse, vUv + vec2( blurR,  0.0)).rgb;
          b += texture2D(tDiffuse, vUv + vec2(-blurR,  0.0)).rgb;
          b += texture2D(tDiffuse, vUv + vec2( 0.0,  blurR)).rgb;
          b += texture2D(tDiffuse, vUv + vec2( 0.0, -blurR)).rgb;
          b += texture2D(tDiffuse, vUv + vec2( blurR * 0.7,  blurR * 0.7)).rgb;
          b += texture2D(tDiffuse, vUv + vec2(-blurR * 0.7, -blurR * 0.7)).rgb;
          col = mix(col, b / 6.0, smoothstep(0.16, 0.65, dist) * 0.85);
        }
      }

      col *= uExposureTrim;

      // Lift / Gain cinema color balance + smooth S-curve contrast & saturation
      col = max(col * uGain + uLift * (1.0 - smoothstep(0.0, 0.65, dot(col, vec3(0.299, 0.587, 0.114)))), vec3(0.0));
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(lum), col, uSaturation);
      col = (col - 0.18) * uContrast + 0.18;
      // Gentle filmic shoulder roll-off keeps highlights silky and unclipped
      col = max(col, vec3(0.0));
      col = col / (1.0 + col * 0.08);

      // Split-tone cinematic LUT approximation (cool shadows, warm golden/cyan highlights)
      vec3 graded = mix(col * (0.85 + uShadowTint * 1.4), col * (0.86 + uHighlightTint * 0.28), smoothstep(0.12, 0.82, lum));
      col = mix(col, graded, uGradeStrength);

      // Subtle animated 35mm procedural film grain for organic footage texture
      float grain = (cgHash(vUv * 920.0 + fract(uTime * 1.7) * 113.0) - 0.5) * uGrainStrength;
      col = max(col + grain, vec3(0.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export class PostFXPipeline {
  constructor(renderer, scene, camera, isMobile = false) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.isMobile = !!isMobile;
    this.enabled = true;

    this.features = {
      bloom: true,
      godRays: !this.isMobile,
      motionBlur: !this.isMobile,
      reflections: !this.isMobile,
      ao: true,
    };

    try {
      const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
        type: THREE.HalfFloatType,
        samples: 0,
      });
      this.composer = new EffectComposer(renderer, rt);
    } catch {
      this.composer = new EffectComposer(renderer);
    }

    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    // Half-resolution Neon Bloom pass (~4x faster GPU fillrate with softer cinematic falloff!)
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5))),
      0.45,
      0.48,
      0.86
    );
    this.composer.addPass(this.bloomPass);

    // Volumetric Sun God Rays pass (skipped by default on phones for smooth FPS)
    this.godRaysPass = new ShaderPass(GodRaysShader);
    this.godRaysPass.enabled = this.features.godRays;
    this.composer.addPass(this.godRaysPass);

    // Radial Speed Motion Blur + High-Speed Chromatic Aberration pass
    this.motionBlurPass = new ShaderPass(MotionBlurShader);
    this.motionBlurPass.enabled = this.features.motionBlur;
    this.composer.addPass(this.motionBlurPass);

    // Per-scene Cinematic Color Grade & Photo Mode DOF pass
    this.gradePass = new ShaderPass(ColorGradeShader);
    this.gradePass.uniforms.uTexelSize.value.set(1 / Math.max(1, window.innerWidth), 1 / Math.max(1, window.innerHeight));
    this.composer.addPass(this.gradePass);
    this._gradePreset = 'desert';
    this.setColorGrade('desert');

    // Tone Mapping & sRGB Output pass
    this.composer.addPass(new OutputPass());

    this._photoExposure = 1.0;
    this._adaptedExposure = 1.0;

    this._sunWorldPos = new THREE.Vector3();
    this._camFwd = new THREE.Vector3();
    this._projected = new THREE.Vector3();
    this._baseBloomStrength = 0.45;
    this._baseGodRayStrength = 0.42;
  }

  applyTimePreset(preset) {
    this._lastPresetObj = preset;
    // High selective HDR threshold so ONLY glowing neon/lights/headlights bloom — never sky, fog, or car paint!
    this._baseBloomStrength = preset.ambientNight ? 0.24 : preset.id === 'golden' ? 0.08 : 0.07;
    this.bloomPass.threshold = preset.ambientNight ? 1.32 : 1.88;
    this.bloomPass.radius = preset.ambientNight ? 0.34 : 0.22;
    this.bloomPass.strength = this.features.bloom ? this._baseBloomStrength : 0.0;

    this._baseGodRayStrength = preset.ambientNight ? 0.14 : preset.id === 'golden' ? 0.26 : 0.16;
    this.godRaysPass.uniforms.uSunColor.value.setHex(preset.ambientNight ? 0x9ec5f8 : preset.sunColor);

    // Per-scene split-tone color grade calibration
    if (this.gradePass) {
      if (preset.ambientNight) {
        this.gradePass.uniforms.uShadowTint.value.setHex(0x0a1c36);
        this.gradePass.uniforms.uHighlightTint.value.setHex(0xbbe0ff);
        this.gradePass.uniforms.uGradeStrength.value = 0.28;
        this.gradePass.uniforms.uContrast.value = 1.1;
        this._baseAoStrength = 0.28;
      } else if (preset.id === 'golden') {
        this.gradePass.uniforms.uShadowTint.value.setHex(0x162030);
        this.gradePass.uniforms.uHighlightTint.value.setHex(0xffd2a1);
        this.gradePass.uniforms.uGradeStrength.value = 0.24;
        this.gradePass.uniforms.uContrast.value = 1.06;
        this._baseAoStrength = 0.36;
      } else {
        this.gradePass.uniforms.uShadowTint.value.setHex(0x1a2634);
        this.gradePass.uniforms.uHighlightTint.value.setHex(0xf8fbff);
        this.gradePass.uniforms.uGradeStrength.value = 0.14;
        this.gradePass.uniforms.uContrast.value = 1.04;
        this._baseAoStrength = 0.38;
      }
      this.gradePass.uniforms.uAoStrength.value = this.features.ao ? this._baseAoStrength : 0.0;
    }
    if (this._gradePreset && this._gradePreset !== 'auto') {
      this.setColorGrade(this._gradePreset);
    }
  }

  /**
   * Switches live filmic color grade LUT mood:
   * 'auto' (scene-matched) | 'cinema' | 'vivid' | 'desert' | 'noir'
   */
  setColorGrade(mode = 'auto') {
    this._gradePreset = mode;
    if (!this.gradePass) return;
    const u = this.gradePass.uniforms;
    if (mode === 'cinema') {
      u.uShadowTint.value.setHex(0x0d2138);
      u.uHighlightTint.value.setHex(0xffd4a3);
      u.uLift.value.set(-0.004, 0.006, 0.016);
      u.uGain.value.set(1.06, 1.0, 0.94);
      u.uContrast.value = 1.12;
      u.uSaturation.value = 1.14;
      u.uGradeStrength.value = 0.34;
    } else if (mode === 'vivid') {
      u.uShadowTint.value.setHex(0x101c2e);
      u.uHighlightTint.value.setHex(0xffffff);
      u.uLift.value.set(0.0, 0.0, 0.005);
      u.uGain.value.set(1.04, 1.03, 1.02);
      u.uContrast.value = 1.10;
      u.uSaturation.value = 1.32;
      u.uGradeStrength.value = 0.22;
    } else if (mode === 'desert') {
      u.uShadowTint.value.setHex(0x281810);
      u.uHighlightTint.value.setHex(0xffc988);
      u.uLift.value.set(0.014, 0.004, -0.008);
      u.uGain.value.set(1.10, 0.99, 0.86);
      u.uContrast.value = 1.09;
      u.uSaturation.value = 1.16;
      u.uGradeStrength.value = 0.38;
    } else if (mode === 'noir') {
      u.uShadowTint.value.setHex(0x10141c);
      u.uHighlightTint.value.setHex(0xd8e2f0);
      u.uLift.value.set(0.004, 0.005, 0.008);
      u.uGain.value.set(1.0, 1.0, 1.02);
      u.uContrast.value = 1.24;
      u.uSaturation.value = 0.16;
      u.uGradeStrength.value = 0.42;
    } else {
      u.uLift.value.set(0.0, 0.004, 0.010);
      u.uGain.value.set(1.03, 1.0, 0.97);
      u.uSaturation.value = 1.12;
      if (this._lastPresetObj) this.applyTimePreset(this._lastPresetObj);
    }
  }

  setPhotoOverrides(dof = 0, exposure = 1.0) {
    this._photoExposure = exposure;
    if (this.gradePass) {
      this.gradePass.uniforms.uDofAmount.value = dof;
    }
  }

  setFeature(name, on) {
    this.features[name] = on;
    if (name === 'bloom') {
      this.bloomPass.enabled = on;
      this.bloomPass.strength = on ? this._baseBloomStrength : 0.0;
    } else if (name === 'godRays') {
      this.godRaysPass.enabled = on;
    } else if (name === 'motionBlur') {
      this.motionBlurPass.uniforms.uStrength.value = 0;
      this.motionBlurPass.uniforms.uChroma.value = 0;
    } else if (name === 'ao' && this.gradePass) {
      this.gradePass.uniforms.uAoStrength.value = on ? (this._baseAoStrength || 0.34) : 0.0;
    }
  }

  update(sunDir, speedKmh = 0, boosting = false, isRacing = false) {
    // 1. Update Sun God Rays screen projection & directional facing fade
    this._sunWorldPos.copy(this.camera.position).addScaledVector(sunDir, 900);
    this.camera.getWorldDirection(this._camFwd);
    const sunDot = this._camFwd.dot(sunDir);

    this._projected.copy(this._sunWorldPos).project(this.camera);
    const sx = this._projected.x * 0.5 + 0.5;
    const sy = this._projected.y * 0.5 + 0.5;
    this.godRaysPass.uniforms.uSunScreenPos.value.set(sx, sy);

    const facingFade = Math.max(0, Math.min(1, (sunDot - 0.05) / 0.55));
    const offscreenFade = Math.max(0, 1 - Math.max(0, Math.hypot(sx - 0.5, sy - 0.5) - 0.65) * 1.1);
    this.godRaysPass.uniforms.uIntensity.value =
      this.features.godRays ? this._baseGodRayStrength * facingFade * offscreenFade : 0.0;

    // 2. Update Radial Motion Blur & Chromatic Aberration based on vehicle velocity
    if (this.features.motionBlur && isRacing) {
      const speedNorm = Math.max(0, Math.min(1.2, (speedKmh - 95) / 235));
      const strength = speedNorm * 0.048 + (boosting ? 0.054 : 0.0);
      const chroma = Math.max(0, (speedKmh - 190) / 160) * 0.0085 + (boosting ? 0.0135 : 0.0);
      this.motionBlurPass.uniforms.uStrength.value +=
        (strength - this.motionBlurPass.uniforms.uStrength.value) * 0.14;
      this.motionBlurPass.uniforms.uChroma.value +=
        (chroma - this.motionBlurPass.uniforms.uChroma.value) * 0.14;
    } else {
      this.motionBlurPass.uniforms.uStrength.value *= 0.85;
      this.motionBlurPass.uniforms.uChroma.value *= 0.85;
    }

    // 3. Smooth adaptive auto-exposure (adapts gently between dark night/tunnel & bright sunlit scenes)
    if (this.gradePass) {
      this.gradePass.uniforms.uTime.value = (this.gradePass.uniforms.uTime.value + 0.016) % 100.0;
      const targetExp = this._photoExposure * (isRacing ? (speedKmh > 220 ? 1.03 : 1.0) : 1.0);
      this._adaptedExposure += (targetExp - this._adaptedExposure) * 0.06;
      this.gradePass.uniforms.uExposureTrim.value = this._adaptedExposure;
    }
  }

  resize(w, h) {
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
    if (this.gradePass) {
      this.gradePass.uniforms.uTexelSize.value.set(1 / Math.max(1, w), 1 / Math.max(1, h));
    }
  }

  render() {
    this.renderer.info.autoReset = false;
    this.renderer.info.reset();
    if (this.enabled && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
