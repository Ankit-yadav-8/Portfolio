import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 3D Liquid Morphism Backdrop Canvas
 * - Zero wireframe rings, lines, or square particles
 * - Smooth, refractive 3D organic liquid-glass droplets undulating along outer frame depth
 * - Responds subtly to cursor parallax, scroll, and paper-burn transitions
 */
export default function ThreeSceneCanvas({ burnPulse = 0 }) {
  const mountRef = useRef(null);
  const burnPulseRef = useRef(0);

  useEffect(() => {
    if (burnPulse > 0) {
      burnPulseRef.current = 1.0;
    }
  }, [burnPulse]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 18);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      return undefined;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xfff9f2, 1.8);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(10, 14, 16);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdfe8f2, 1.4);
    fillLight.position.set(-12, 6, 10);
    scene.add(fillLight);

    const burgundyLight = new THREE.PointLight(0x9e1b42, 14, 42, 1.3);
    burgundyLight.position.set(-9, -6, 8);
    scene.add(burgundyLight);

    // High-gloss translucent 3D liquid glass materials (warm pearl silver & soft rose burgundy)
    const pearlLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6efe6,
      metalness: 0.02,
      roughness: 0.06,
      transmission: 0.84,
      thickness: 2.2,
      ior: 1.44,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      transparent: true,
      opacity: 0.28
    });

    const iceSilverLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xe3ebf4,
      metalness: 0.04,
      roughness: 0.06,
      transmission: 0.82,
      thickness: 2.0,
      ior: 1.43,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.26
    });

    const burgundyLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x9e1b42,
      metalness: 0.04,
      roughness: 0.08,
      transmission: 0.76,
      thickness: 1.8,
      ior: 1.42,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.14
    });

    // Helper to build a smoothly morphing organic 3D liquid droplet (high-segment smooth sphere, zero facets)
    const createLiquidBlob = (radius, material, basePos, phaseOffset) => {
      const geo = new THREE.SphereGeometry(radius, 48, 48);
      const posAttr = geo.attributes.position;
      const basePositions = new Float32Array(posAttr.array.length);
      basePositions.set(posAttr.array);

      const mesh = new THREE.Mesh(geo, material);
      mesh.position.set(basePos[0], basePos[1], basePos[2]);
      scene.add(mesh);

      return { mesh, geo, posAttr, basePositions, basePos, phaseOffset };
    };

    const blobs = [
      createLiquidBlob(3.1, pearlLiquidMat, [-10.8, 5.2, -3.5], 0.0),
      createLiquidBlob(2.7, iceSilverLiquidMat, [11.2, -4.4, -2.8], 2.1),
      createLiquidBlob(2.2, burgundyLiquidMat, [-9.6, -5.6, -5.5], 4.2)
    ];

    let mouseX = 0;
    let mouseY = 0;
    let scrollRatio = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (burnPulseRef.current > 0.001) {
        burnPulseRef.current *= 0.94;
      } else {
        burnPulseRef.current = 0;
      }

      const targetCamX = mouseX * 0.45;
      const targetCamY = mouseY * 0.3;
      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -4);

      const pulseAmp = 0.08 + burnPulseRef.current * 0.07;

      blobs.forEach((b, bIdx) => {
        const arr = b.posAttr.array;
        const base = b.basePositions;
        const ph = b.phaseOffset;

        for (let i = 0; i < arr.length; i += 3) {
          const vx = base[i];
          const vy = base[i + 1];
          const vz = base[i + 2];

          const wave =
            Math.sin(vx * 0.9 + t * 0.85 + ph) * 0.55 +
            Math.cos(vy * 1.1 - t * 0.72 + ph) * 0.45 +
            Math.sin(vz * 0.95 + t * 0.65) * 0.35;

          const scale = 1 + wave * pulseAmp;
          arr[i] = vx * scale;
          arr[i + 1] = vy * scale;
          arr[i + 2] = vz * scale;
        }
        b.posAttr.needsUpdate = true;
        b.geo.computeVertexNormals();

        const driftY = Math.sin(t * 0.4 + ph) * 0.45 - scrollRatio * (bIdx % 2 === 0 ? 1.8 : -1.5);
        b.mesh.position.y = b.basePos[1] + driftY;
        b.mesh.rotation.y = t * 0.08 + bIdx;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      blobs.forEach((b) => b.geo.dispose());
      pearlLiquidMat.dispose();
      iceSilverLiquidMat.dispose();
      burgundyLiquidMat.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="three-bg-canvas" aria-hidden="true" />;
}
