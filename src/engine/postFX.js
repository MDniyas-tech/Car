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
        float mask = smoothstep(0.95, 1.85, lum);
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

    // Tone Mapping & sRGB Output pass
    this.composer.addPass(new OutputPass());

    this._sunWorldPos = new THREE.Vector3();
    this._camFwd = new THREE.Vector3();
    this._projected = new THREE.Vector3();
    this._baseBloomStrength = 0.45;
    this._baseGodRayStrength = 0.42;
  }

  applyTimePreset(preset) {
    // High selective HDR threshold so ONLY glowing neon/lights/headlights bloom — never sky, fog, or car paint!
    this._baseBloomStrength = preset.ambientNight ? 0.34 : preset.id === 'golden' ? 0.22 : 0.18;
    this.bloomPass.threshold = preset.ambientNight ? 1.18 : preset.id === 'golden' ? 1.15 : 1.18;
    this.bloomPass.radius = preset.ambientNight ? 0.42 : 0.34;
    this.bloomPass.strength = this.features.bloom ? this._baseBloomStrength : 0.0;

    this._baseGodRayStrength = preset.ambientNight ? 0.05 : preset.id === 'golden' ? 0.22 : 0.16;
    this.godRaysPass.uniforms.uSunColor.value.setHex(preset.sunColor);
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
      const chroma = Math.max(0, (speedKmh - 190) / 160) * 0.0085 + (boosting ? 0.009 : 0.0);
      this.motionBlurPass.uniforms.uStrength.value +=
        (strength - this.motionBlurPass.uniforms.uStrength.value) * 0.14;
      this.motionBlurPass.uniforms.uChroma.value +=
        (chroma - this.motionBlurPass.uniforms.uChroma.value) * 0.14;
    } else {
      this.motionBlurPass.uniforms.uStrength.value *= 0.85;
      this.motionBlurPass.uniforms.uChroma.value *= 0.85;
    }
  }

  resize(w, h) {
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
  }

  render() {
    if (this.enabled && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
