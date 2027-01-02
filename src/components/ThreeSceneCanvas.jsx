import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const PLASMA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(pos.x * 0.35 + uTime * 0.55 + uScroll * 4.0) * 0.45;
    pos.z += cos(pos.y * 0.45 - uTime * 0.42) * 0.35;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const PLASMA_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;

  void main() {
    vec2 uv = vUv - 0.5;
    uv.x *= 1.65;
    float d = length(uv - uMouse * 0.14);

    float wave1 = sin(uv.x * 5.2 + uTime * 0.45 + uScroll * 5.5) * cos(uv.y * 4.4 - uTime * 0.32);
    float wave2 = sin((uv.x + uv.y) * 7.5 - uTime * 0.6);
    float energy = smoothstep(0.15, 0.95, 0.5 + 0.32 * wave1 + 0.18 * wave2);

    vec3 inkBlack = vec3(0.043, 0.027, 0.035);   // #0B0709
    vec3 burgundy = vec3(0.541, 0.047, 0.141);   // #8A0C24
    vec3 iceSilver = vec3(0.851, 0.882, 0.910);  // #D9E1E8

    float radial = exp(-d * 2.1);
    vec3 col = mix(inkBlack, burgundy * 0.52, energy * 0.55 + radial * 0.25);
    float rim = smoothstep(0.78, 0.99, energy) * 0.14;
    col += iceSilver * rim;

    gl_FragColor = vec4(col, 0.88);
  }
`;

function GLSLBackdrop({ scrollRef }) {
  const matRef = useRef();
  const meshRef = useRef();
  const { pointer } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) }
    }),
    []
  );

  useFrame(({ clock, camera }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      matRef.current.uniforms.uScroll.value = scrollRef.current;
      matRef.current.uniforms.uMouse.value.lerp(pointer, 0.08);
    }
    if (meshRef.current) {
      meshRef.current.position.z = camera.position.z - 26;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -10]}>
      <planeGeometry args={[68, 42, 32, 24]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={PLASMA_VERTEX}
        fragmentShader={PLASMA_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Instanced Morphing Particle Network (Ice Silver + Burgundy)
 * Morphs continuously from orbital digital constellation into a glowing Contact Portal ring.
 */
function InstancedConstellation({ scrollRef, count = 130 }) {
  const instRef = useRef();
  const lineRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);

  const nodes = useMemo(() => {
    const arr = [];
    const ice = new THREE.Color('#d9e1e8');
    const burgundy = new THREE.Color('#8a0c24');
    const brightRuby = new THREE.Color('#d82b52');

    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const corridorX = side * (4.2 + Math.random() * 8.5);
      const corridorY = (Math.random() - 0.5) * 9.5;
      const corridorZ = 8 - (i / count) * 56;

      // Target portal ring coordinates at z = -43 (Contact finale portal)
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 3.2 + (i % 5) * 0.42;
      const portalX = Math.cos(angle) * radius;
      const portalY = Math.sin(angle) * radius;
      const portalZ = -42.5 - (i % 4) * 0.7;

      const color = i % 3 === 0 ? brightRuby : i % 2 === 0 ? ice : burgundy;
      arr.push({
        base: new THREE.Vector3(corridorX, corridorY, corridorZ),
        portal: new THREE.Vector3(portalX, portalY, portalZ),
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.55,
        scale: 0.045 + Math.random() * 0.06,
        color,
        current: new THREE.Vector3()
      });
    }
    return arr;
  }, [count]);

  const maxLines = count * 2;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    g.setDrawRange(0, 0);
    return g;
  }, [linePositions]);

  useEffect(() => {
    if (!instRef.current) return;
    nodes.forEach((n, i) => instRef.current.setColorAt(i, n.color));
    if (instRef.current.instanceColor) instRef.current.instanceColor.needsUpdate = true;
  }, [nodes]);

  useFrame(({ clock }) => {
    if (!instRef.current) return;
    const t = clock.getElapsedTime();
    const sr = scrollRef.current;
    // Portal morph factor kicks in cleanly in the last ~25% of scroll toward Contact
    const portalBlend = THREE.MathUtils.smoothstep(sr, 0.72, 0.96);

    for (let i = 0; i < count; i++) {
      const n = nodes[i];
      const wobbleX = Math.sin(t * n.speed + n.phase) * 0.38;
      const wobbleY = Math.cos(t * n.speed * 0.8 + n.phase) * 0.38;

      tmpPos.set(n.base.x + wobbleX, n.base.y + wobbleY, n.base.z);

      // Swirling rotation on portal target
      const rotAng = t * (0.42 + (i % 3) * 0.08);
      const px = n.portal.x * Math.cos(rotAng) - n.portal.y * Math.sin(rotAng);
      const py = n.portal.x * Math.sin(rotAng) + n.portal.y * Math.cos(rotAng);

      n.current.set(
        THREE.MathUtils.lerp(tmpPos.x, px, portalBlend),
        THREE.MathUtils.lerp(tmpPos.y, py, portalBlend),
        THREE.MathUtils.lerp(tmpPos.z, n.portal.z, portalBlend)
      );

      dummy.position.copy(n.current);
      const pulse = n.scale * (1 + Math.sin(t * 2.2 + n.phase) * 0.25 + portalBlend * 0.45);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      instRef.current.setMatrixAt(i, dummy.matrix);
    }
    instRef.current.instanceMatrix.needsUpdate = true;

    // Build dynamic connected constellation edges (capped cleanly for 60 FPS)
    if (lineRef.current) {
      let ptr = 0;
      let verts = 0;
      const maxDistSq = portalBlend > 0.4 ? 12.5 : 18.0;
      for (let i = 0; i < count && verts < maxLines * 2 - 2; i++) {
        const a = nodes[i].current;
        for (let j = i + 1; j < Math.min(count, i + 10); j++) {
          const b = nodes[j].current;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dz = a.z - b.z;
          if (dx * dx + dy * dy + dz * dz < maxDistSq) {
            linePositions[ptr++] = a.x;
            linePositions[ptr++] = a.y;
            linePositions[ptr++] = a.z;
            linePositions[ptr++] = b.x;
            linePositions[ptr++] = b.y;
            linePositions[ptr++] = b.z;
            verts += 2;
            if (verts >= maxLines * 2 - 2) break;
          }
        }
      }
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.setDrawRange(0, verts);
    }
  });

  return (
    <>
      <instancedMesh ref={instRef} args={[undefined, undefined, count]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <lineSegments ref={lineRef} geometry={lineGeo}>
        <lineBasicMaterial color="#d9e1e8" transparent opacity={0.18} />
      </lineSegments>
    </>
  );
}

function FloatingSculptures({ scrollRef }) {
  const groupRef = useRef();
  const ringPortalRef = useRef();

  const shapes = useMemo(
    () => [
      { pos: [-7.4, 3.6, 2], scale: 1.15, type: 'octa', wire: true },
      { pos: [7.8, -3.2, -5], scale: 1.35, type: 'ico', wire: false },
      { pos: [-8.2, -2.8, -14], scale: 1.4, type: 'torus', wire: true },
      { pos: [8.4, 3.4, -22], scale: 1.25, type: 'octa', wire: false },
      { pos: [-7.2, 2.8, -31], scale: 1.5, type: 'ico', wire: true }
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.children.forEach((child, idx) => {
        child.rotation.x = t * (0.18 + idx * 0.03);
        child.rotation.y = t * (0.22 - idx * 0.025);
        child.position.y = shapes[idx].pos[1] + Math.sin(t * 0.65 + idx) * 0.35;
      });
    }
    if (ringPortalRef.current) {
      const sr = scrollRef.current;
      const openScale = 0.65 + THREE.MathUtils.smoothstep(sr, 0.72, 1.0) * 0.65;
      ringPortalRef.current.scale.setScalar(openScale);
      ringPortalRef.current.rotation.z = t * 0.25;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        {shapes.map((s, idx) => (
          <mesh key={idx} position={s.pos} scale={s.scale}>
            {s.type === 'octa' && <octahedronGeometry args={[1, 0]} />}
            {s.type === 'ico' && <icosahedronGeometry args={[1, 0]} />}
            {s.type === 'torus' && <torusKnotGeometry args={[0.85, 0.2, 64, 10]} />}
            {s.wire ? (
              <meshBasicMaterial color={idx % 2 === 0 ? '#8a0c24' : '#d9e1e8'} wireframe transparent opacity={0.32} />
            ) : (
              <meshStandardMaterial color="#181016" metalness={0.86} roughness={0.22} />
            )}
          </mesh>
        ))}
      </group>

      {/* Contact Portal Halo at the end of the Z corridor */}
      <group ref={ringPortalRef} position={[0, 0, -42.5]}>
        <mesh>
          <torusGeometry args={[3.6, 0.055, 16, 96]} />
          <meshBasicMaterial color="#d9e1e8" transparent opacity={0.62} />
        </mesh>
        <mesh rotation={[0.35, 0.2, 0]}>
          <torusGeometry args={[4.1, 0.045, 16, 96]} />
          <meshBasicMaterial color="#8a0c24" transparent opacity={0.78} />
        </mesh>
      </group>
    </>
  );
}

function ScrollCameraRig({ scrollRef, reducedMotion }) {
  const { camera, pointer } = useThree();

  useFrame(() => {
    const sr = scrollRef.current;
    // Scroll pushes camera smoothly down Z axis from +14 to -34.5 right toward Contact Portal (-42.5)
    const targetZ = 14 - sr * 48.5;
    const waveX = reducedMotion ? 0 : Math.sin(sr * Math.PI * 2) * 0.9;
    const px = reducedMotion ? 0 : pointer.x * 0.85;
    const py = reducedMotion ? 0 : pointer.y * 0.55;

    camera.position.x += (waveX + px - camera.position.x) * 0.055;
    camera.position.y += (py - camera.position.y) * 0.055;
    camera.position.z += (targetZ - camera.position.z) * 0.07;
    camera.lookAt(camera.position.x * 0.25, camera.position.y * 0.25, camera.position.z - 14);
  });

  return null;
}

export default function ThreeSceneCanvas({ scrollRatioRef, isLightweight = false, reducedMotion = false }) {
  const fallbackRef = useRef(0);
  const activeScrollRef = scrollRatioRef || fallbackRef;

  return (
    <div className="three-bg-canvas" aria-hidden="true">
      <Canvas
        dpr={isLightweight ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 14], fov: 50, near: 0.1, far: 90 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0B0709']} />
        <fog attach="fog" args={['#0B0709', 10, 44]} />

        <ambientLight intensity={0.45} color="#d9e1e8" />
        <directionalLight position={[8, 10, 12]} intensity={1.8} color="#d9e1e8" />
        <directionalLight position={[-10, -4, 6]} intensity={1.5} color="#8a0c24" />
        <pointLight position={[0, 0, -40]} intensity={24} distance={24} color="#8a0c24" />

        <GLSLBackdrop scrollRef={activeScrollRef} />
        <InstancedConstellation scrollRef={activeScrollRef} count={isLightweight ? 70 : 135} />
        <FloatingSculptures scrollRef={activeScrollRef} />
        <ScrollCameraRig scrollRef={activeScrollRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
