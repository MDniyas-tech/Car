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

      vec2 deltaTex = (vUv - uSunScreenPos) * (uDensity / 28.0);
      vec2 coord = vUv;
      float illumDecay = 1.0;
      vec3 rays = vec3(0.0);

      for (int i = 0; i < 28; i++) {
        coord -= deltaTex;
        vec2 c = clamp(coord, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, c).rgb;
        // Isolate ONLY true solar/HDR light sources so car clearcoat reflections never white-blob!
        float lum = dot(s, vec3(0.299, 0.587, 0.114));
        float mask = smoothstep(1.35, 2.25, lum);
        rays += s * mask * illumDecay * uWeight;
        illumDecay *= uDecay;
      }

      // Soft radial falloff around sun position + tight safety clamp
      float dist = length(vUv - uSunScreenPos);
      float radial = smoothstep(0.95, 0.0, dist);
      vec3 godRayCol = rays * uExposure * uSunColor * uIntensity * (0.25 + radial * 0.75);
      godRayCol = min(godRayCol, vec3(0.22));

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

      // Keep center focal point (car & upcoming apex) razor-sharp!
      float edgeMask = smoothstep(0.16, 0.78, r);
      vec2 dir = toEdge * uStrength * edgeMask;

      vec3 col = vec3(0.0);
      if (uStrength > 0.002) {
        const int SAMPLES = 10;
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

    varying vec2 vUv;

    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;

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

      // Subtle cinema contrast & saturation
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(lum), col, uSaturation);
      col = (col - 0.18) * uContrast + 0.18;
      col = max(col, vec3(0.0));

      // Split-tone cinematic LUT approximation (cool shadows, warm golden/cyan highlights)
      vec3 graded = mix(col * (0.85 + uShadowTint * 1.4), col * (0.86 + uHighlightTint * 0.28), smoothstep(0.12, 0.82, lum));
      col = mix(col, graded, uGradeStrength);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export class PostFXPipeline {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.enabled = true;

    this.features = {
      bloom: true,
      godRays: true,
      motionBlur: true,
      reflections: true,
    };

    try {
      const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
        type: THREE.HalfFloatType,
        samples: 2,
      });
      this.composer = new EffectComposer(renderer, rt);
    } catch {
      this.composer = new EffectComposer(renderer);
    }

    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    // Neon Bloom pass (tuned threshold so ONLY HDR emissives/neon/headlights/sun bloom!)
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.45,
      0.48,
      0.86
    );
    this.composer.addPass(this.bloomPass);

    // Volumetric Sun God Rays pass
    this.godRaysPass = new ShaderPass(GodRaysShader);
    this.composer.addPass(this.godRaysPass);

    // Radial Speed Motion Blur + High-Speed Chromatic Aberration pass
    this.motionBlurPass = new ShaderPass(MotionBlurShader);
    this.composer.addPass(this.motionBlurPass);

    // Per-scene Cinematic Color Grade & Photo Mode DOF pass
    this.gradePass = new ShaderPass(ColorGradeShader);
    this.composer.addPass(this.gradePass);

    // Tone Mapping & sRGB Output pass
    this.composer.addPass(new OutputPass());

    this._photoExposure = 1.0;
    this._adaptedExposure = 1.0;
    this._impactChroma = 0;
    this._impactExpKick = 0;

    this._sunWorldPos = new THREE.Vector3();
    this._camFwd = new THREE.Vector3();
    this._projected = new THREE.Vector3();
    this._baseBloomStrength = 0.45;
    this._baseGodRayStrength = 0.42;
  }

  applyTimePreset(preset) {
    // High selective HDR threshold so ONLY glowing neon/lights/headlights bloom — never sky, fog, or car paint!
    this._baseBloomStrength = preset.ambientNight ? 0.24 : preset.id === 'golden' ? 0.08 : 0.07;
    this.bloomPass.threshold = preset.ambientNight ? 1.32 : 1.88;
    this.bloomPass.radius = preset.ambientNight ? 0.34 : 0.22;
    this.bloomPass.strength = this.features.bloom ? this._baseBloomStrength : 0.0;

    this._baseGodRayStrength = preset.ambientNight ? 0.04 : preset.id === 'golden' ? 0.16 : 0.12;
    this.godRaysPass.uniforms.uSunColor.value.setHex(preset.sunColor);

    // Per-scene split-tone color grade calibration
    if (this.gradePass) {
      if (preset.ambientNight) {
        this.gradePass.uniforms.uShadowTint.value.setHex(0x0a1c36);
        this.gradePass.uniforms.uHighlightTint.value.setHex(0xbbe0ff);
        this.gradePass.uniforms.uGradeStrength.value = 0.28;
        this.gradePass.uniforms.uContrast.value = 1.1;
      } else if (preset.id === 'golden') {
        this.gradePass.uniforms.uShadowTint.value.setHex(0x162030);
        this.gradePass.uniforms.uHighlightTint.value.setHex(0xffd2a1);
        this.gradePass.uniforms.uGradeStrength.value = 0.24;
        this.gradePass.uniforms.uContrast.value = 1.06;
      } else {
        this.gradePass.uniforms.uShadowTint.value.setHex(0x1a2634);
        this.gradePass.uniforms.uHighlightTint.value.setHex(0xf8fbff);
        this.gradePass.uniforms.uGradeStrength.value = 0.14;
        this.gradePass.uniforms.uContrast.value = 1.04;
      }
    }
  }

  setPhotoOverrides(dof = 0, exposure = 1.0) {
    this._photoExposure = exposure;
    if (this.gradePass) {
      this.gradePass.uniforms.uDofAmount.value = dof;
    }
  }

  addImpactPulse(strength = 0.6) {
    this._impactChroma = Math.min(0.022, this._impactChroma + strength * 0.018);
    this._impactExpKick = Math.min(0.18, this._impactExpKick + strength * 0.14);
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
      const strength = speedNorm * 0.048 + (boosting ? 0.036 : 0.0);
      const chroma = Math.max(0, (speedKmh - 190) / 160) * 0.0085 + (boosting ? 0.009 : 0.0) + this._impactChroma;
      this.motionBlurPass.uniforms.uStrength.value +=
        (strength - this.motionBlurPass.uniforms.uStrength.value) * 0.14;
      this.motionBlurPass.uniforms.uChroma.value +=
        (chroma - this.motionBlurPass.uniforms.uChroma.value) * 0.25;
    } else {
      this.motionBlurPass.uniforms.uStrength.value *= 0.85;
      this.motionBlurPass.uniforms.uChroma.value = this.motionBlurPass.uniforms.uChroma.value * 0.8 + this._impactChroma * 0.25;
    }
    this._impactChroma *= 0.84;
    this._impactExpKick *= 0.85;

    // 3. Smooth adaptive auto-exposure (adapts gently between dark night/tunnel & bright sunlit scenes)
    if (this.gradePass) {
      const targetExp = this._photoExposure * (isRacing ? (speedKmh > 220 ? 1.03 : 1.0) : 1.0) + this._impactExpKick;
      this._adaptedExposure += (targetExp - this._adaptedExposure) * 0.08;
      this.gradePass.uniforms.uExposureTrim.value = this._adaptedExposure;
    }
  }

  resize(w, h) {
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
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
