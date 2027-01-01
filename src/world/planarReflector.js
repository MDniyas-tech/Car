import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { createWetMaskTexture } from './textures.js';

/**
 * Custom Fresnel Wet-Asphalt Planar Reflection Shader.
 * Renders real-time planar mirror reflections blended softly via puddle mask,
 * micro-ripple normal distortion, and Schlick Fresnel grazing reflection curve.
 */
const WetAsphaltReflectorShader = {
  name: 'WetAsphaltReflectorShader',
  uniforms: {
    color: { value: new THREE.Color(0x9cb2c9) },
    tDiffuse: { value: null },
    textureMatrix: { value: new THREE.Matrix4() },
    tWetMask: { value: null },
    uStrength: { value: 0.62 },
    uTime: { value: 0 },
    uIsWater: { value: 0.0 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;

    void main() {
      vUv = uv;
      vUvProj = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tWetMask;
    uniform float uStrength;
    uniform float uTime;
    uniform float uIsWater;

    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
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
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndotv = max(viewDir.y, 0.02);

      // Schlick Fresnel grazing angle curve — reflections bloom smoothly toward horizon
      float fresnel = mix(0.18, 1.0, pow(1.0 - ndotv, 3.2));

      vec4 projUv = vUvProj;
      float alpha = uStrength;

      if (uIsWater > 0.5) {
        // Gentle alpine lake wind ripples
        float r1 = noise(vWorldPos.xz * 0.14 + vec2(uTime * 0.25, uTime * 0.12)) - 0.5;
        float r2 = noise(vWorldPos.xz * 0.31 - vec2(uTime * 0.18, uTime * 0.22)) - 0.5;
        projUv.x += (r1 * 0.12 + r2 * 0.06) * projUv.w * 0.08;
        projUv.y += (r2 * 0.12 - r1 * 0.06) * projUv.w * 0.08;

        vec4 refl = texture2DProj(tDiffuse, projUv);
        vec3 deepWater = vec3(0.04, 0.13, 0.22) * color;
        vec3 outCol = mix(deepWater, refl.rgb * color, clamp(fresnel * 1.15, 0.28, 0.94));
        gl_FragColor = vec4(outCol, 0.96);
      } else {
        // Wet-asphalt planar reflections masked by organic damp/puddle zones
        float mask = texture2D(tWetMask, vec2(vUv.x, vUv.y * 3.0)).r;
        float puddle = smoothstep(0.16, 0.78, mask);

        // Micro-asphalt aggregate ripple blur approximation (5-tap soft glossy reflection)
        float n = (noise(vWorldPos.xz * 2.4) - 0.5) * 0.004 * (1.0 - puddle * 0.6);
        vec2 blurOff = vec2(0.0022, 0.0048) * (1.0 - puddle * 0.55) * projUv.w;

        vec4 p0 = projUv; p0.xy += n * projUv.w;
        vec3 refl = texture2DProj(tDiffuse, p0).rgb * 0.44;
        refl += texture2DProj(tDiffuse, p0 + vec4( blurOff.x, 0.0, 0.0, 0.0)).rgb * 0.14;
        refl += texture2DProj(tDiffuse, p0 + vec4(-blurOff.x, 0.0, 0.0, 0.0)).rgb * 0.14;
        refl += texture2DProj(tDiffuse, p0 + vec4(0.0,  blurOff.y, 0.0, 0.0)).rgb * 0.14;
        refl += texture2DProj(tDiffuse, p0 + vec4(0.0, -blurOff.y, 0.0, 0.0)).rgb * 0.14;

        // Soft longitudinal fade at start/end of planar straight strip
        float endFade = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
        float sideFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

        alpha = clamp(fresnel * (0.28 + puddle * 0.72) * uStrength * endFade * sideFade, 0.0, 0.78);
        gl_FragColor = vec4(refl * color, alpha);
      }
    }
  `,
};

export function createWetAsphaltReflector(width, length, options = {}) {
  const geo = new THREE.PlaneGeometry(width, length);
  const wetMask = createWetMaskTexture();

  const shaderCopy = {
    name: WetAsphaltReflectorShader.name,
    uniforms: THREE.UniformsUtils.clone(WetAsphaltReflectorShader.uniforms),
    vertexShader: WetAsphaltReflectorShader.vertexShader,
    fragmentShader: WetAsphaltReflectorShader.fragmentShader,
  };
  shaderCopy.uniforms.tWetMask.value = wetMask;
  shaderCopy.uniforms.uStrength.value = options.strength ?? 0.62;
  shaderCopy.uniforms.uIsWater.value = 0.0;

  const reflector = new Reflector(geo, {
    clipBias: 0.004,
    textureWidth: options.textureWidth ?? 768,
    textureHeight: options.textureHeight ?? 768,
    color: options.color ?? 0xbfd0e0,
    shader: shaderCopy,
    multisample: 0,
  });

  reflector.rotation.x = -Math.PI / 2;
  reflector.material.transparent = true;
  reflector.material.depthWrite = false;
  reflector.material.polygonOffset = true;
  reflector.material.polygonOffsetFactor = -2;
  reflector.renderOrder = 2;

  return reflector;
}

export function createLakeReflector(radius, options = {}) {
  const geo = new THREE.CircleGeometry(radius, 48);
  const shaderCopy = {
    name: WetAsphaltReflectorShader.name,
    uniforms: THREE.UniformsUtils.clone(WetAsphaltReflectorShader.uniforms),
    vertexShader: WetAsphaltReflectorShader.vertexShader,
    fragmentShader: WetAsphaltReflectorShader.fragmentShader,
  };
  shaderCopy.uniforms.uStrength.value = 1.0;
  shaderCopy.uniforms.uIsWater.value = 1.0;

  const reflector = new Reflector(geo, {
    clipBias: 0.003,
    textureWidth: options.textureWidth ?? 512,
    textureHeight: options.textureHeight ?? 512,
    color: options.color ?? 0x9ec0de,
    shader: shaderCopy,
    multisample: 0,
  });
  reflector.rotation.x = -Math.PI / 2;
  return reflector;
}
