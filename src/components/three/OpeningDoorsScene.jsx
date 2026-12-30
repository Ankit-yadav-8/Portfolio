import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import WalkingCharacter from './WalkingCharacter';

function ChamberParticles({ count = 140 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const iceSilver = new THREE.Color('#d9e1e8');
    const burgundy = new THREE.Color('#8a0c24');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = Math.random() * 5.5 + 0.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const c = Math.random() > 0.42 ? iceSilver : burgundy;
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
      <pointsMaterial size={0.058} vertexColors transparent opacity={0.78} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function OpeningChamberRig({ sequenceState, doorProgressRef, walkProgressRef, isLightweight }) {
  const leftDoorPivot = useRef();
  const rightDoorPivot = useRef();
  const portalGlowRef = useRef();
  const spillLightRef = useRef();
  const { camera, pointer } = useThree();

  useFrame(() => {
    const dp = doorProgressRef.current;
    const wp = walkProgressRef.current;

    if (leftDoorPivot.current) leftDoorPivot.current.rotation.y = dp * 1.42;
    if (rightDoorPivot.current) rightDoorPivot.current.rotation.y = -dp * 1.42;

    if (spillLightRef.current) spillLightRef.current.intensity = 6 + dp * 44;
    if (portalGlowRef.current) portalGlowRef.current.material.opacity = 0.25 + dp * 0.75;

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

      {/* Balanced Ice Silver rim + Deep Burgundy key lights */}
      <ambientLight intensity={0.42} color="#d9e1e8" />
      <directionalLight position={[-5, 6, 7]} intensity={1.65} color="#d9e1e8" />
      <directionalLight position={[5, 4, 2]} intensity={1.35} color="#8a0c24" />

      <pointLight ref={spillLightRef} position={[0, 2.2, -1.6]} color="#d9e1e8" intensity={6} distance={18} decay={1.6} />
      <pointLight position={[0, 2.1, -1.2]} color="#8a0c24" intensity={18} distance={14} />

      {/* Glowing Burgundy + Ice Silver portal backdrop */}
      <mesh ref={portalGlowRef} position={[0, 2.1, -1.8]}>
        <planeGeometry args={[3.4, 4.5]} />
        <meshBasicMaterial color="#8a0c24" transparent opacity={0.28} />
      </mesh>
      <mesh position={[0, 2.1, -1.75]}>
        <planeGeometry args={[1.8, 4.1]} />
        <meshBasicMaterial color="#d9e1e8" transparent opacity={0.32} />
      </mesh>

      {/* Architectural doorway frame & two heavy Ice-Silver + Burgundy doors */}
      <group position={[0, 0, -0.4]}>
        <mesh position={[-1.95, 2.2, 0]}>
          <boxGeometry args={[0.45, 4.6, 0.7]} />
          <meshStandardMaterial color="#181216" roughness={0.35} metalness={0.75} />
        </mesh>
        <mesh position={[1.95, 2.2, 0]}>
          <boxGeometry args={[0.45, 4.6, 0.7]} />
          <meshStandardMaterial color="#181216" roughness={0.35} metalness={0.75} />
        </mesh>
        <mesh position={[0, 4.35, 0]}>
          <boxGeometry args={[4.4, 0.4, 0.75]} />
          <meshStandardMaterial color="#181216" roughness={0.35} metalness={0.75} />
        </mesh>

        {/* Left Door */}
        <group ref={leftDoorPivot} position={[-1.7, 0, 0]}>
          <mesh position={[0.85, 2.08, 0]}>
            <boxGeometry args={[1.68, 4.15, 0.24]} />
            <meshStandardMaterial color="#2a0a14" roughness={0.32} metalness={0.68} />
          </mesh>
          {/* Ice-Silver outer frame strips */}
          <mesh position={[1.63, 2.08, 0.13]}>
            <boxGeometry args={[0.05, 3.9, 0.02]} />
            <meshStandardMaterial color="#d9e1e8" roughness={0.18} metalness={0.92} />
          </mesh>
          <mesh position={[0.85, 2.08, 0.13]}>
            <boxGeometry args={[1.2, 0.08, 0.025]} />
            <meshStandardMaterial color="#d9e1e8" roughness={0.2} metalness={0.9} />
          </mesh>
        </group>

        {/* Right Door */}
        <group ref={rightDoorPivot} position={[1.7, 0, 0]}>
          <mesh position={[-0.85, 2.08, 0]}>
            <boxGeometry args={[1.68, 4.15, 0.24]} />
            <meshStandardMaterial color="#2a0a14" roughness={0.32} metalness={0.68} />
          </mesh>
          <mesh position={[-1.63, 2.08, 0.13]}>
            <boxGeometry args={[0.05, 3.9, 0.02]} />
            <meshStandardMaterial color="#d9e1e8" roughness={0.18} metalness={0.92} />
          </mesh>
          <mesh position={[-0.85, 2.08, 0.13]}>
            <boxGeometry args={[1.2, 0.08, 0.025]} />
            <meshStandardMaterial color="#d9e1e8" roughness={0.2} metalness={0.9} />
          </mesh>
        </group>
      </group>

      <WalkingCharacter walking={sequenceState === 'walking'} walkProgressRef={walkProgressRef} position={[0, 0, 5.2]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[32, 32]} />
        {isLightweight ? (
          <meshStandardMaterial color="#0e090c" roughness={0.18} metalness={0.78} />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={35}
            roughness={0.32}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0b0709"
            metalness={0.68}
            mirror={0.55}
          />
        )}
      </mesh>

      <ChamberParticles count={isLightweight ? 60 : 150} />
    </>
  );
}

export default function OpeningDoorsScene({ sequenceState, doorProgressRef, walkProgressRef, isLightweight }) {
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
