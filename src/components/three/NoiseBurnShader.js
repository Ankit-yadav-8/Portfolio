import * as THREE from 'three';

/**
 * Custom GLSL Procedural Noise Paper-Burn Material
 * Produces irregular glowing crimson (#D1193E) & burgundy (#8A0C24) burn edges,
 * charred dark rim, and smooth parchment-to-ash alpha dissolve.
 */
export const BurnShaderMaterialConfig = {
  uniforms: {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uColorBase: { value: new THREE.Color('#130a0e') },
    uColorBorder: { value: new THREE.Color('#d9e1e8') },
    uColorBurgundy: { value: new THREE.Color('#8a0c24') },
    uColorCrimson: { value: new THREE.Color('#e0244a') },
    uResolution: { value: new THREE.Vector2(1, 1) }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uProgress;
    uniform float uTime;
    uniform vec3 uColorBase;
    uniform vec3 uColorBorder;
    uniform vec3 uColorBurgundy;
    uniform vec3 uColorCrimson;
    varying vec2 vUv;

    // Hash + 2D Value Noise + FBM for jagged organic burnt edge
    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 4; i++) {
        v += amp * noise(p);
        p *= 2.05;
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      // Burn sweeps diagonally from bottom-right/right toward top-left
      float sweep = (1.0 - vUv.x) * 0.65 + vUv.y * 0.35;
      float n = fbm(vUv * 7.5 + vec2(uTime * 0.12, -uTime * 0.08));
      float burnField = sweep + (n - 0.5) * 0.28;

      float threshold = mix(-0.18, 1.18, uProgress);
      float diff = burnField - threshold;

      if (diff < 0.0) {
        discard;
      }

      // Frosted translucent dark obsidian glass with faint rim highlight
      vec3 col = uColorBase;
      float alpha = 0.72;

      // Subtle ice-silver border near UV perimeter
      float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
      if (edgeDist < 0.014) {
        col = mix(col, uColorBorder, 0.45);
        alpha = 0.88;
      }

      // Charred edge -> Burgundy -> Glowing Bright Crimson filament
      if (diff < 0.065) {
        float t = diff / 0.065;
        if (t < 0.24) {
          col = mix(uColorCrimson * 1.45, uColorBurgundy, t / 0.24);
          alpha = 1.0;
        } else if (t < 0.55) {
          col = mix(uColorBurgundy, vec3(0.03, 0.015, 0.02), (t - 0.24) / 0.31);
          alpha = 0.96;
        } else {
          col = mix(vec3(0.03, 0.015, 0.02), col, (t - 0.55) / 0.45);
        }
      }

      gl_FragColor = vec4(col, alpha);
    }
  `
};
