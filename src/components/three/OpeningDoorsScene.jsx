import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import WalkingCharacter from './WalkingCharacter';

/**
 * Floating foreground ash & soft smoke particles in the opening chamber
 */
function ChamberParticles({ count = 140 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const silver = new THREE.Color('#d9e1e8');
    const crimson = new THREE.Color('#e0244a');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = Math.random() * 5.5 + 0.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const c = Math.random() > 0.35 ? crimson : silver;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.03;
    pointsRef.current.position.y = Math.sin(t * 0.5) * 0.14;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.75} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function OpeningChamberRig({
  sequenceState, // 'idle' | 'walking' | 'done'
  doorProgressRef,
  walkProgressRef,
  isLightweight
}) {
  const leftDoorPivot = useRef();
  const rightDoorPivot = useRef();
  const portalGlowRef = useRef();
  const spillLightRef = useRef();
  const { camera, pointer } = useThree();

  useFrame(() => {
    const dp = doorProgressRef.current;
    const wp = walkProgressRef.current;

    // Two thick 3D doors swing inward (toward -Z)
    if (leftDoorPivot.current) {
      leftDoorPivot.current.rotation.y = dp * 1.42;
    }
    if (rightDoorPivot.current) {
      rightDoorPivot.current.rotation.y = -dp * 1.42;
    }

    // Spill crimson-silver light increases cleanly as doors swing inward
    if (spillLightRef.current) {
      spillLightRef.current.intensity = 4 + dp * 46;
    }
    if (portalGlowRef.current) {
      portalGlowRef.current.material.opacity = 0.22 + dp * 0.78;
    }

    // Camera glides behind the walking man with subtle mouse parallax
    if (sequenceState === 'walking') {
      const targetZ = 8.4 - wp * 8.6;
      const targetY = 1.95 - wp * 0.25 + pointer.y * 0.12;
      const targetX = pointer.x * 0.25;
      camera.position.x += (targetX - camera.position.x) * 0.08;
      camera.position.y += (targetY - camera.position.y) * 0.08;
      camera.position.z += (targetZ - camera.position.z) * 0.08;
      camera.lookAt(0, 1.45, targetZ - 6);
    } else {
      const px = pointer.x * 0.3;
      const py = 1.9 + pointer.y * 0.15;
      camera.position.x += (px - camera.position.x) * 0.05;
      camera.position.y += (py - camera.position.y) * 0.05;
      camera.position.z += (8.6 - camera.position.z) * 0.05;
      camera.lookAt(0, 1.45, 0);
    }
  });

  return (
    <>
      <color attach="background" args={['#0B0709']} />
      <fog attach="fog" args={['#0B0709', 6, 22]} />

      <ambientLight intensity={0.38} color="#d9e1e8" />
      <directionalLight position={[-4, 6, 7]} intensity={1.35} color="#d9e1e8" />
      <directionalLight position={[4, 4, 2]} intensity={1.1} color="#8a0c24" />

      {/* Crimson light spilling from behind the two heavy doors */}
      <pointLight ref={spillLightRef} position={[0, 2.2, -1.6]} color="#e0244a" intensity={6} distance={18} decay={1.6} />

      {/* Background glowing portal plane */}
      <mesh ref={portalGlowRef} position={[0, 2.1, -1.8]}>
        <planeGeometry args={[3.4, 4.5]} />
        <meshBasicMaterial color="#e0244a" transparent opacity={0.25} />
      </mesh>

      {/* Architectural doorway frame & pillars */}
      <group position={[0, 0, -0.4]}>
        <mesh position={[-1.95, 2.2, 0]}>
          <boxGeometry args={[0.45, 4.6, 0.7]} />
          <meshStandardMaterial color="#120b0e" roughness={0.5} metalness={0.5} />
        </mesh>
        <mesh position={[1.95, 2.2, 0]}>
          <boxGeometry args={[0.45, 4.6, 0.7]} />
          <meshStandardMaterial color="#120b0e" roughness={0.5} metalness={0.5} />
        </mesh>
        <mesh position={[0, 4.35, 0]}>
          <boxGeometry args={[4.4, 0.4, 0.75]} />
          <meshStandardMaterial color="#120b0e" roughness={0.5} metalness={0.5} />
        </mesh>

        {/* Left Thick Heavy Door (Pivots at left outer hinge) */}
        <group ref={leftDoorPivot} position={[-1.7, 0, 0]}>
          <mesh position={[0.85, 2.08, 0]}>
            <boxGeometry args={[1.68, 4.15, 0.24]} />
            <meshStandardMaterial color="#150b10" roughness={0.38} metalness={0.62} />
          </mesh>
          {/* Thin ice-silver bevel trim */}
          <mesh position={[1.62, 2.08, 0.13]}>
            <boxGeometry args={[0.04, 3.85, 0.02]} />
            <meshStandardMaterial color="#d9e1e8" roughness={0.2} metalness={0.9} />
          </mesh>
          {/* Burgundy emblem bar */}
          <mesh position={[0.85, 2.08, 0.13]}>
            <boxGeometry args={[1.1, 0.06, 0.02]} />
            <meshStandardMaterial color="#8a0c24" emissive="#8a0c24" emissiveIntensity={0.7} />
          </mesh>
        </group>

        {/* Right Thick Heavy Door (Pivots at right outer hinge) */}
        <group ref={rightDoorPivot} position={[1.7, 0, 0]}>
          <mesh position={[-0.85, 2.08, 0]}>
            <boxGeometry args={[1.68, 4.15, 0.24]} />
            <meshStandardMaterial color="#150b10" roughness={0.38} metalness={0.62} />
          </mesh>
          <mesh position={[-1.62, 2.08, 0.13]}>
            <boxGeometry args={[0.04, 3.85, 0.02]} />
            <meshStandardMaterial color="#d9e1e8" roughness={0.2} metalness={0.9} />
          </mesh>
          <mesh position={[-0.85, 2.08, 0.13]}>
            <boxGeometry args={[1.1, 0.06, 0.02]} />
            <meshStandardMaterial color="#8a0c24" emissive="#8a0c24" emissiveIntensity={0.7} />
          </mesh>
        </group>
      </group>

      {/* Stylized 3D Man resembling Ankit walking into the doorway */}
      <WalkingCharacter walking={sequenceState === 'walking'} walkProgressRef={walkProgressRef} position={[0, 0, 5.2]} />

      {/* Glossy Reflective Floor (lightweight mirror fallback on mobile / reduced motion) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[32, 32]} />
        {isLightweight ? (
          <meshStandardMaterial color="#0d080b" roughness={0.18} metalness={0.72} />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={35}
            roughness={0.35}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0b0709"
            metalness={0.65}
            mirror={0.55}
          />
        )}
      </mesh>

      <ChamberParticles count={isLightweight ? 60 : 150} />
    </>
  );
}

export default function OpeningDoorsScene({
  sequenceState,
  doorProgressRef,
  walkProgressRef,
  isLightweight
}) {
  return (
    <div className="opening-r3f-canvas" aria-hidden="true">
      <Canvas
        dpr={isLightweight ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 1.9, 8.6], fov: 46, near: 0.1, far: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <OpeningChamberRig
          sequenceState={sequenceState}
          doorProgressRef={doorProgressRef}
          walkProgressRef={walkProgressRef}
          isLightweight={isLightweight}
        />
      </Canvas>
    </div>
  );
}
