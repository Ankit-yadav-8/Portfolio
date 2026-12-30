import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Low-poly 3D character styled after Ankit's photo (navy blue shirt, dark hair, dark trousers)
 * Walks toward -Z with natural sinusoidal limb stride & subtle pelvis bob when active.
 */
export default function WalkingCharacter({ walking = false, walkProgressRef, position = [0, 0, 5.2] }) {
  const rootRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const torsoRef = useRef();

  useFrame(({ clock }) => {
    const root = rootRef.current;
    if (!root) return;

    if (walking) {
      const p = walkProgressRef ? walkProgressRef.current : 0;
      const t = clock.getElapsedTime() * 5.6;
      const stride = Math.sin(t) * 0.48;
      const counterStride = Math.sin(t + Math.PI) * 0.48;

      if (leftLegRef.current) leftLegRef.current.rotation.x = stride;
      if (rightLegRef.current) rightLegRef.current.rotation.x = counterStride;
      if (leftArmRef.current) leftArmRef.current.rotation.x = counterStride * 0.7;
      if (rightArmRef.current) rightArmRef.current.rotation.x = stride * 0.7;
      if (torsoRef.current) {
        torsoRef.current.rotation.y = Math.sin(t) * 0.06;
        torsoRef.current.position.y = 1.15 + Math.abs(Math.sin(t)) * 0.035;
      }

      // Walk smoothly from z=5.2 into the glowing doorway at z=-2.2
      root.position.z = 5.2 - p * 7.4;
      root.position.y = Math.abs(Math.sin(t)) * 0.025;
    } else {
      const idle = Math.sin(clock.getElapsedTime() * 1.4) * 0.015;
      if (torsoRef.current) torsoRef.current.position.y = 1.15 + idle;
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
      if (leftArmRef.current) leftArmRef.current.rotation.x = 0;
      if (rightArmRef.current) rightArmRef.current.rotation.x = 0;
    }
  });

  return (
    <group ref={rootRef} position={position}>
      {/* Torso + Head */}
      <group ref={torsoRef} position={[0, 1.15, 0]}>
        {/* Navy blue shirt torso matching photo */}
        <mesh castShadow position={[0, 0.22, 0]}>
          <boxGeometry args={[0.5, 0.62, 0.26]} />
          <meshStandardMaterial color="#1f3b63" roughness={0.62} metalness={0.08} />
        </mesh>
        {/* Subtle shirt collar accent */}
        <mesh position={[0, 0.52, 0.03]}>
          <boxGeometry args={[0.24, 0.09, 0.22]} />
          <meshStandardMaterial color="#274775" roughness={0.55} />
        </mesh>

        {/* Neck & Head */}
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.075, 0.085, 0.14, 12]} />
          <meshStandardMaterial color="#c99574" roughness={0.7} />
        </mesh>
        <mesh castShadow position={[0, 0.82, 0]}>
          <boxGeometry args={[0.26, 0.3, 0.26]} />
          <meshStandardMaterial color="#c99574" roughness={0.68} />
        </mesh>
        {/* Dark hair */}
        <mesh position={[0, 0.96, -0.01]}>
          <boxGeometry args={[0.28, 0.12, 0.28]} />
          <meshStandardMaterial color="#120d10" roughness={0.85} />
        </mesh>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.33, 0.45, 0]}>
          <mesh castShadow position={[0, -0.25, 0]}>
            <boxGeometry args={[0.14, 0.52, 0.15]} />
            <meshStandardMaterial color="#1f3b63" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.53, 0]}>
            <boxGeometry args={[0.11, 0.1, 0.11]} />
            <meshStandardMaterial color="#c99574" roughness={0.7} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.33, 0.45, 0]}>
          <mesh castShadow position={[0, -0.25, 0]}>
            <boxGeometry args={[0.14, 0.52, 0.15]} />
            <meshStandardMaterial color="#1f3b63" roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.53, 0]}>
            <boxGeometry args={[0.11, 0.1, 0.11]} />
            <meshStandardMaterial color="#c99574" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.13, 0.85, 0]}>
        <mesh castShadow position={[0, -0.38, 0]}>
          <boxGeometry args={[0.18, 0.76, 0.19]} />
          <meshStandardMaterial color="#141118" roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.8, 0.04]}>
          <boxGeometry args={[0.18, 0.09, 0.27]} />
          <meshStandardMaterial color="#0b0709" roughness={0.5} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.13, 0.85, 0]}>
        <mesh castShadow position={[0, -0.38, 0]}>
          <boxGeometry args={[0.18, 0.76, 0.19]} />
          <meshStandardMaterial color="#141118" roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.8, 0.04]}>
          <boxGeometry args={[0.18, 0.09, 0.27]} />
          <meshStandardMaterial color="#0b0709" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
