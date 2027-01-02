import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const SILK_VERTEX = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPage;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(pos.x * 0.28 + uTime * 0.45 + uPage * 0.8) * 0.45;
    pos.z += cos(pos.y * 0.34 - uTime * 0.38) * 0.35;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SILK_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPage;
  uniform vec2 uMouse;

  void main() {
    vec2 uv = vUv - 0.5;
    uv.x *= 1.55;
    float d = length(uv - uMouse * 0.14);

    float fold1 = sin(uv.x * 4.2 + uTime * 0.35 + uPage * 0.85) * cos(uv.y * 3.4 - uTime * 0.26);
    float fold2 = sin((uv.x * 0.8 - uv.y * 1.1) * 5.8 + uTime * 0.38);
    float silkBand = smoothstep(-0.35, 0.85, fold1 * 0.55 + fold2 * 0.35);

    vec3 creamBase = vec3(0.980, 0.961, 0.941);   // #FAF5F0 Warm Silk Pearl
    vec3 champagne = vec3(0.945, 0.898, 0.875);   // #F1E5DF Champagne Silk
    vec3 blushRose = vec3(0.902, 0.788, 0.816);   // #E6C9D0 Soft Rose Mist

    vec3 col = mix(creamBase, champagne, silkBand);
    float aura = exp(-d * 2.5) * 0.22;
    col = mix(col, blushRose, aura + smoothstep(0.68, 1.0, silkBand) * 0.2);

    gl_FragColor = vec4(col, 0.92);
  }
`;

function LightSilkBackdrop({ pageProgressRef }) {
  const matRef = useRef();
  const { pointer } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPage: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) }
    }),
    []
  );

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      matRef.current.uniforms.uPage.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uPage.value,
        pageProgressRef.current * 8,
        0.06
      );
      matRef.current.uniforms.uMouse.value.lerp(pointer, 0.08);
    }
  });

  return (
    <mesh position={[0, 0, -16]}>
      <planeGeometry args={[56, 36, 36, 24]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={SILK_VERTEX}
        fragmentShader={SILK_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Sparse 3D Rain Droplets Falling Gently Through Warm Silk Mist
 * Zero large circular rings — only delicate falling crystal rain droplets & calm splashes.
 */
function RainDropletsField({ count = 26, reducedMotion = false }) {
  const groupRef = useRef();
  const { pointer } = useThree();

  const drops = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push({
        x: (Math.random() - 0.5) * 18,
        yOffset: Math.random() * 14,
        z: -6 + Math.random() * 10,
        speed: 1.55 + Math.random() * 1.45,
        streakLen: 0.24 + Math.random() * 0.26,
        radius: 0.012 + Math.random() * 0.012,
        isRose: i % 4 === 0
      });
    }
    return items;
  }, [count]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const windTilt = reducedMotion ? -0.05 : -0.06 + pointer.x * 0.05;

    groupRef.current.children.forEach((mesh, idx) => {
      const d = drops[idx];
      if (!d) return;
      if (reducedMotion) {
        mesh.position.set(d.x, (d.yOffset % 10) - 5, d.z);
        return;
      }

      const fallProgress = (t * d.speed + d.yOffset) % 14;
      const currentY = 7 - fallProgress;
      const driftX = d.x + pointer.x * 0.25 + fallProgress * windTilt * 0.4;

      mesh.position.set(driftX, currentY, d.z);
      mesh.rotation.z = -windTilt;
    });
  });

  return (
    <group ref={groupRef}>
      {drops.map((d, idx) => (
        <mesh key={idx} position={[d.x, 4 - d.yOffset, d.z]}>
          <cylinderGeometry args={[d.radius * 0.4, d.radius, d.streakLen, 6]} />
          <meshPhysicalMaterial
            color={d.isRose ? '#d88ca1' : '#ffffff'}
            roughness={0.05}
            metalness={0.05}
            clearcoat={1}
            transparent
            opacity={d.isRose ? 0.36 : 0.52}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Few Subtle Raindrop Surface Ripples Along the Bottom Horizon Edge
 */
function RainSurfaceRipples({ count = 4, reducedMotion = false }) {
  const groupRef = useRef();

  const splashSpots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (i % 2 === 0 ? -1 : 1) * (2.6 + i * 1.4),
        y: -4.25 - (i % 2) * 0.25,
        z: -3 - i * 1.2,
        phase: i * 1.15
      })),
    [count]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((mesh, idx) => {
      const s = splashSpots[idx];
      if (!s) return;
      const cycle = ((t * 0.45 + s.phase) % 1);
      const scale = 0.25 + cycle * 1.35;
      mesh.scale.set(scale, scale, 1);
      if (mesh.material) {
        mesh.material.opacity = (1 - cycle) * 0.28;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {splashSpots.map((s, idx) => (
        <mesh key={idx} position={[s.x, s.y, s.z]} rotation={[-Math.PI / 2.2, 0, 0]}>
          <ringGeometry args={[0.32, 0.35, 32]} />
          <meshBasicMaterial color="#b84a68" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function DeckCameraRig({ pageProgressRef, reducedMotion }) {
  const { camera, pointer } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pr = pageProgressRef.current;

    const targetX = reducedMotion ? 0 : Math.sin(pr * Math.PI * 2) * 0.95 + pointer.x * 0.55;
    const targetY = reducedMotion ? 0 : Math.cos(pr * Math.PI) * 0.4 + pointer.y * 0.35;
    const targetZ = 11.5 - Math.sin(pr * Math.PI) * 1.6 + Math.sin(t * 0.3) * 0.12;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(camera.position.x * 0.18, camera.position.y * 0.18, -6);
  });

  return null;
}

export default function ThreeSceneCanvas({ scrollRatioRef, isLightweight = false, reducedMotion = false }) {
  const fallbackRef = useRef(0);
  const activeProgressRef = scrollRatioRef || fallbackRef;

  return (
    <div className="three-bg-canvas" aria-hidden="true">
      <Canvas
        dpr={isLightweight ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 11.5], fov: 46, near: 0.1, far: 70 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#F8F3EC']} />
        <fog attach="fog" args={['#F8F3EC', 8, 32]} />

        <ambientLight intensity={1.15} color="#fffaf5" />
        <directionalLight position={[10, 12, 10]} intensity={1.65} color="#ffffff" />
        <directionalLight position={[-8, -6, 6]} intensity={0.85} color="#f7c6d4" />

        <LightSilkBackdrop pageProgressRef={activeProgressRef} />
        <RainDropletsField count={isLightweight ? 14 : 26} reducedMotion={reducedMotion} />
        <RainSurfaceRipples count={isLightweight ? 2 : 4} reducedMotion={reducedMotion} />
        <DeckCameraRig pageProgressRef={activeProgressRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
