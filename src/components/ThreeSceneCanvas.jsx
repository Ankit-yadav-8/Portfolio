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
    pos.z += sin(pos.x * 0.28 + uTime * 0.45 + uPage * 0.8) * 0.55;
    pos.z += cos(pos.y * 0.34 - uTime * 0.38) * 0.42;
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
    float d = length(uv - uMouse * 0.16);

    float fold1 = sin(uv.x * 4.4 + uTime * 0.38 + uPage * 0.9) * cos(uv.y * 3.6 - uTime * 0.28);
    float fold2 = sin((uv.x * 0.8 - uv.y * 1.1) * 6.2 + uTime * 0.42);
    float silkBand = smoothstep(-0.35, 0.85, fold1 * 0.55 + fold2 * 0.35);

    vec3 creamBase = vec3(0.980, 0.961, 0.941);   // #FAF5F0 Warm Silk Pearl
    vec3 champagne = vec3(0.945, 0.898, 0.875);   // #F1E5DF Champagne Silk
    vec3 blushRose = vec3(0.902, 0.788, 0.816);   // #E6C9D0 Soft Rose Mist

    vec3 col = mix(creamBase, champagne, silkBand);
    float aura = exp(-d * 2.4) * 0.28;
    col = mix(col, blushRose, aura + smoothstep(0.65, 1.0, silkBand) * 0.26);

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
 * 3D Buoyant Liquid Glass Bubbles + Translucent Soap-Pearl Spheres
 */
function LiquidBubblesField({ pageProgressRef, count = 12, reducedMotion = false }) {
  const groupRef = useRef();
  const { pointer } = useThree();

  const bubbles = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const spreadX = side * (4.4 + Math.random() * 6.4);
      const spreadY = (Math.random() - 0.5) * 11;
      const spreadZ = -9 + Math.random() * 11;
      const radius = 0.18 + Math.random() * 0.3;
      items.push({
        base: [spreadX, spreadY, spreadZ],
        radius,
        speed: 0.24 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        wobbleAmp: 0.22 + Math.random() * 0.32,
        isTinted: i % 3 === 0,
        isWireOrb: i % 5 === 0
      });
    }
    return items;
  }, [count]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const pr = pageProgressRef.current;

    groupRef.current.children.forEach((mesh, idx) => {
      const b = bubbles[idx];
      if (!b) return;
      if (reducedMotion) {
        mesh.position.set(b.base[0], b.base[1], b.base[2]);
        return;
      }

      const targetX =
        b.base[0] +
        Math.sin(t * b.speed + b.phase) * b.wobbleAmp +
        pointer.x * (0.4 + b.radius * 0.5) +
        Math.sin(pr * Math.PI * 2 + idx) * 1.15;
      const riseOffset = ((t * b.speed * 0.42 + idx * 0.65) % 14) - 7;
      const targetY =
        b.base[1] * 0.45 +
        riseOffset * 0.68 +
        Math.cos(t * b.speed * 0.9 + b.phase) * 0.22 +
        pointer.y * 0.35;

      mesh.position.x += (targetX - mesh.position.x) * 0.04;
      mesh.position.y += (targetY - mesh.position.y) * 0.04;
      mesh.position.z = b.base[2] + Math.sin(t * 0.3 + pr * 6 + idx) * 0.9;

      const squash = 1 + Math.sin(t * 1.6 + b.phase) * 0.06;
      mesh.scale.set(squash, 1 / squash, squash);
      mesh.rotation.x = t * 0.14 + idx;
      mesh.rotation.y = t * 0.18 + pr * 3;
    });
  });

  return (
    <group ref={groupRef}>
      {bubbles.map((b, idx) => (
        <mesh key={idx} position={b.base}>
          <sphereGeometry args={[b.radius, 28, 28]} />
          {b.isWireOrb ? (
            <meshPhysicalMaterial
              color="#f8e6ec"
              roughness={0.12}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.05}
              transparent
              opacity={0.38}
              iridescence={0.85}
            />
          ) : (
            <meshPhysicalMaterial
              color={b.isTinted ? '#f2d5de' : '#ffffff'}
              roughness={0.06}
              metalness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.04}
              reflectivity={0.95}
              transparent
              opacity={b.isTinted ? 0.34 : 0.44}
              iridescence={1}
              iridescenceIOR={1.35}
            />
          )}
        </mesh>
      ))}
    </group>
  );
}

/**
 * Floating Pearlescent Silk Torus Rings anchored at subtle perimeter depths
 */
function OrbitalSilkRings({ pageProgressRef, reducedMotion }) {
  const ringsRef = useRef();

  useFrame(({ clock }) => {
    if (!ringsRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    const pr = pageProgressRef.current;

    ringsRef.current.rotation.z = t * 0.08 + pr * Math.PI * 1.5;
    ringsRef.current.rotation.x = 0.42 + Math.sin(t * 0.25 + pr * 4) * 0.18;
    ringsRef.current.rotation.y = Math.cos(t * 0.22) * 0.2 + pr * 1.4;
  });

  return (
    <group ref={ringsRef} position={[0, 0, -5]}>
      <mesh>
        <torusGeometry args={[6.4, 0.04, 16, 120]} />
        <meshPhysicalMaterial
          color="#c41e4a"
          roughness={0.18}
          metalness={0.35}
          clearcoat={1}
          transparent
          opacity={0.32}
        />
      </mesh>
      <mesh rotation={[0.6, 0.4, 0]}>
        <torusGeometry args={[8.1, 0.032, 16, 120]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.08}
          metalness={0.1}
          clearcoat={1}
          transparent
          opacity={0.58}
        />
      </mesh>
    </group>
  );
}

function DeckCameraRig({ pageProgressRef, reducedMotion }) {
  const { camera, pointer } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pr = pageProgressRef.current;

    const targetX = reducedMotion ? 0 : Math.sin(pr * Math.PI * 2) * 1.4 + pointer.x * 0.7;
    const targetY = reducedMotion ? 0 : Math.cos(pr * Math.PI) * 0.55 + pointer.y * 0.45;
    const targetZ = 11.5 - Math.sin(pr * Math.PI) * 2.2 + Math.sin(t * 0.3) * 0.15;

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
        <directionalLight position={[10, 12, 10]} intensity={1.7} color="#ffffff" />
        <directionalLight position={[-8, -6, 6]} intensity={0.95} color="#f7c6d4" />
        <pointLight position={[0, 4, 6]} intensity={8} distance={28} color="#fff1e6" />

        <LightSilkBackdrop pageProgressRef={activeProgressRef} />
        <LiquidBubblesField
          pageProgressRef={activeProgressRef}
          count={isLightweight ? 6 : 12}
          reducedMotion={reducedMotion}
        />
        <OrbitalSilkRings pageProgressRef={activeProgressRef} reducedMotion={reducedMotion} />
        <DeckCameraRig pageProgressRef={activeProgressRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
