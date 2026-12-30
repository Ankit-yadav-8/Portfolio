import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * 3D character styled after Ankit's photo (navy blue shirt, dark hair, dark trousers).
 * Hidden until Play is pressed; then walks from corridor up to the doors, raises both arms
 * to push the doors open cleanly, and strides into the glowing portal.
 */
export default function WalkingCharacter({
  visible = false,
  walkProgressRef,
  pushProgressRef,
  doorProgressRef
}) {
  const rootRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const torsoRef = useRef();

  useFrame(({ clock }) => {
    const root = rootRef.current;
    if (!root) return;

    root.visible = visible;
    if (!visible) return;

    const wp = walkProgressRef ? walkProgressRef.current : 0; // 0..1: approach + walk through
    const pp = pushProgressRef ? pushProgressRef.current : 0; // 0..1: hands reach forward & push doors
    const dp = doorProgressRef ? doorProgressRef.current : 0; // 0..1: door swing amount

    // Character starts at z = 5.4, stops around z = 0.85 while pushing doors, then walks to z = -2.8
    const walkZ = 5.4 - wp * 8.2;
    root.position.z = walkZ;

    // Slow down leg stride during the brief push pose
    const strideSpeed = 6.2;
    const t = clock.getElapsedTime() * strideSpeed;
    const pushDamp = 1 - Math.sin(pp * Math.PI) * 0.72;
    const stride = Math.sin(t) * 0.52 * pushDamp;
    const counterStride = Math.sin(t + Math.PI) * 0.52 * pushDamp;

    if (leftLegRef.current) leftLegRef.current.rotation.x = stride;
    if (rightLegRef.current) rightLegRef.current.rotation.x = counterStride;

    // Arms swing naturally when walking, then reach straight out & press outward as doors open
    const reachUp = Math.sin(pp * Math.PI); // smooth 0 -> 1 -> 0 push curve
    const pushOut = dp * reachUp * 0.48;
    const armPitchX = counterStride * 0.65 * (1 - reachUp) + reachUp * -1.32;
    const armPitchXRight = stride * 0.65 * (1 - reachUp) + reachUp * -1.32;

    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = armPitchX;
      leftArmRef.current.rotation.z = pushOut;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = armPitchXRight;
      rightArmRef.current.rotation.z = -pushOut;
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.x = reachUp * 0.16; // Slight cinematic lean-in when pushing heavy doors
      torsoRef.current.rotation.y = Math.sin(t) * 0.05 * pushDamp;
      torsoRef.current.position.y = 1.15 + Math.abs(Math.sin(t)) * 0.03 * pushDamp;
    }

    root.position.y = Math.abs(Math.sin(t)) * 0.022 * pushDamp;
  });

  return (
    <group ref={rootRef} position={[0, 0, 5.4]} visible={visible}>
      {/* Torso + Head */}
      <group ref={torsoRef} position={[0, 1.15, 0]}>
        <mesh castShadow position={[0, 0.22, 0]}>
          <boxGeometry args={[0.5, 0.62, 0.26]} />
          <meshStandardMaterial color="#1f3b63" roughness={0.58} metalness={0.1} />
        </mesh>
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
