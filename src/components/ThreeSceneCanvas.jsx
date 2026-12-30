import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Light-Themed Interactive Three.js 3D Scene
 * - Subtle edge Ice-Silver & Burgundy glass sculptures (kept clear of center text & portrait)
 * - Scroll-driven Z-axis gentle camera depth
 * - Warm paper-ash & burgundy ember 3D particle drift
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
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );
    camera.position.set(0, 0, 16);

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
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xfff7ef, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(8, 12, 14);
    scene.add(keyLight);

    const burgundyLight = new THREE.PointLight(0x9e1b42, 18, 45, 1.4);
    burgundyLight.position.set(-10, -4, 6);
    scene.add(burgundyLight);

    // Subtle frosted Ice-Silver & Deep Burgundy edge glass forms (peripheral only, never blocking text/photo)
    const silverGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8eef5,
      metalness: 0.25,
      roughness: 0.16,
      transmission: 0.72,
      thickness: 1.2,
      ior: 1.45,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.55
    });

    const burgundyGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8e1438,
      metalness: 0.3,
      roughness: 0.2,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.38
    });

    const leftFrameRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.08, 16, 80),
      burgundyGlassMat
    );
    leftFrameRing.position.set(-9.5, 4.4, -2);
    scene.add(leftFrameRing);

    const rightBottomKnot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.7, 0.22, 110, 18, 2, 3),
      silverGlassMat
    );
    rightBottomKnot.position.set(9.8, -4.6, -3);
    scene.add(rightBottomKnot);

    // Peripheral Z-depth rings that pass cleanly outside center content on scroll
    const portalRings = [];
    for (let i = 0; i < 6; i++) {
      const zPos = -6 - i * 7.5;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(10.5 + (i % 2) * 1.2, 0.05, 14, 90),
        i % 2 === 0 ? burgundyGlassMat : silverGlassMat
      );
      ring.position.set(0, 0, zPos);
      ring.rotation.z = i * 0.4;
      scene.add(ring);
      portalRings.push(ring);
    }

    // Subtle 3D warm charred ash & ember specks
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const ashCol = new THREE.Color(0x523c35);
    const burgundyCol = new THREE.Color(0x9e1b42);
    const emberCol = new THREE.Color(0xd97745);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = 12 - Math.random() * 58;

      const r = Math.random();
      const c = r > 0.5 ? ashCol : r > 0.2 ? burgundyCol : emberCol;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.45
    });

    const emberField = new THREE.Points(pGeo, pMat);
    scene.add(emberField);

    let mouseX = 0;
    let mouseY = 0;
    let targetCamX = 0;
    let targetCamY = 0;
    let targetCamZ = 16;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      targetCamZ = 16 - ratio * 38;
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

      targetCamX = mouseX * 0.7;
      targetCamY = mouseY * 0.45;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.06;
      camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, camera.position.z - 16);

      leftFrameRing.rotation.x = t * 0.16;
      leftFrameRing.rotation.y = t * 0.12;
      rightBottomKnot.rotation.x = t * 0.14;
      rightBottomKnot.rotation.y = -t * 0.18;

      portalRings.forEach((ring, idx) => {
        ring.rotation.z = idx * 0.4 + t * (idx % 2 === 0 ? 0.04 : -0.04);
      });

      emberField.rotation.z = t * 0.012;
      pMat.size = 0.085 + burnPulseRef.current * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="three-bg-canvas" aria-hidden="true" />;
}
