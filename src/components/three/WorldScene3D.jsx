import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import WalkingCharacter from './WalkingCharacter';

/**
 * Ambient foreground ash & crimson embers drifting through 3D Z-space
 */
function AtmosphericAsh({ count = 180 }) {
  const ref = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const silver = new THREE.Color('#d9e1e8');
    const crimson = new THREE.Color('#e0244a');
    const burgundy = new THREE.Color('#8a0c24');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = Math.random() * 7.5 - 0.5;
      pos[i * 3 + 2] = 10 - Math.random() * 68;

      const r = Math.random();
      const c = r > 0.55 ? silver : r > 0.2 ? crimson : burgundy;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.35) * 0.16;
    ref.current.rotation.z = t * 0.008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.7} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/**
 * Architectural Archway Corridor Pillars & Finale Glowing Hallway Doorway along -Z
 */
function CorridorArchitecture({ scrollProgressRef, isLightweight }) {
  const arches = useMemo(() => [-4, -14, -24, -34, -44], []);
  const walkProgressRef = useRef(0);

  useFrame(() => {
    const sp = scrollProgressRef.current;
    // Finale silhouette walks when user approaches bottom (scroll > 0.78)
    const finaleRatio = Math.max(0, Math.min(1, (sp - 0.76) / 0.24));
    walkProgressRef.current = finaleRatio * 0.85;
  });

  return (
    <group>
      {arches.map((z, idx) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-5.6, 2.8, 0]}>
            <boxGeometry args={[0.35, 6.2, 0.5]} />
            <meshStandardMaterial color="#130a0f" roughness={0.42} metalness={0.7} />
          </mesh>
          <mesh position={[5.6, 2.8, 0]}>
            <boxGeometry args={[0.35, 6.2, 0.5]} />
            <meshStandardMaterial color="#130a0f" roughness={0.42} metalness={0.7} />
          </mesh>
          <mesh position={[0, 5.7, 0]}>
            <boxGeometry args={[11.6, 0.28, 0.55]} />
            <meshStandardMaterial color="#130a0f" roughness={0.42} metalness={0.7} />
          </mesh>
          {/* Thin Ice-Silver Trim */}
          <mesh position={[0, 5.54, 0.29]}>
            <boxGeometry args={[11.1, 0.025, 0.02]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#d9e1e8' : '#8a0c24'}
              emissive={idx % 2 === 0 ? '#d9e1e8' : '#e0244a'}
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Finale Reflective Hallway & Glowing Doorway at z = -54 */}
      <group position={[0, 0, -54]}>
        <mesh position={[0, 2.3, 0]}>
          <planeGeometry args={[3.4, 4.8]} />
          <meshBasicMaterial color="#e0244a" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 2.3, 0.04]}>
          <planeGeometry args={[1.9, 4.3]} />
          <meshBasicMaterial color="#f5e9ec" transparent opacity={0.92} />
        </mesh>
        <pointLight position={[0, 2.5, 2.2]} color="#e0244a" intensity={isLightweight ? 24 : 42} distance={22} />
        <WalkingCharacter walking={true} walkProgressRef={walkProgressRef} position={[0, 0, 7.2]} />
      </group>
    </group>
  );
}

function ContinuousCameraRig({ scrollProgressRef, isLightweight }) {
  const { camera, pointer } = useThree();

  useFrame(() => {
    const sp = scrollProgressRef.current;
    // Smooth eased forward motion along -Z as the user scrolls through the series
    const targetZ = 10 - sp * 52;
    const targetX = pointer.x * (isLightweight ? 0.15 : 0.45);
    const targetY = 2.0 + pointer.y * (isLightweight ? 0.1 : 0.28);

    camera.position.x += (targetX - camera.position.x) * 0.055;
    camera.position.y += (targetY - camera.position.y) * 0.055;
    camera.position.z += (targetZ - camera.position.z) * 0.06;
    camera.lookAt(camera.position.x * 0.25, 1.85, camera.position.z - 14);
  });

  return null;
}

export default function WorldScene3D({ isLightweight }) {
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="world-r3f-backdrop" aria-hidden="true">
      <Canvas
        dpr={isLightweight ? [1, 1.25] : [1, 1.65]}
        camera={{ position: [0, 2.0, 10], fov: 48, near: 0.1, far: 95 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0B0709']} />
        <fog attach="fog" args={['#0B0709', 8, 36]} />

        <ambientLight intensity={0.32} color="#d9e1e8" />
        <directionalLight position={[-6, 9, 10]} intensity={1.15} color="#d9e1e8" />
        <directionalLight position={[6, 5, -10]} intensity={1.4} color="#e0244a" />
        <pointLight position={[0, 3.6, 2]} color="#8a0c24" intensity={18} distance={24} />

        <ContinuousCameraRig scrollProgressRef={scrollProgressRef} isLightweight={isLightweight} />
        <CorridorArchitecture scrollProgressRef={scrollProgressRef} isLightweight={isLightweight} />

        {/* Glossy Reflective Hallway Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -24]}>
          <planeGeometry args={[36, 96]} />
          {isLightweight ? (
            <meshStandardMaterial color="#0d080a" roughness={0.18} metalness={0.78} />
          ) : (
            <MeshReflectorMaterial
              blur={[240, 60]}
              resolution={512}
              mixBlur={0.9}
              mixStrength={32}
              roughness={0.32}
              depthScale={1}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#0b0709"
              metalness={0.68}
              mirror={0.5}
            />
          )}
        </mesh>

        <AtmosphericAsh count={isLightweight ? 70 : 190} />
      </Canvas>
    </div>
  );
}
