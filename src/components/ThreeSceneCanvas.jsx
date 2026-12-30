import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Fullscreen Interactive Three.js 3D Glassmorphism World
 * - Liquid Ice-Silver & Deep Burgundy MeshPhysicalMaterial sculptures
 * - 3D Portal Rings along -Z axis: scrolling drives camera forward INSIDE the 3D tunnel
 * - 3D Stardust & Ember Particle Field reacting to cursor + hero burn bursts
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
    scene.fog = new THREE.FogExp2(0x070408, 0.022);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(0, 0.2, 14);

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
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // Three-color Luxury Lighting (Ice Silver + Deep Burgundy + Warm Ember Rim)
    const ambient = new THREE.AmbientLight(0xe8eef5, 0.45);
    scene.add(ambient);

    const silverKeyLight = new THREE.DirectionalLight(0xe8eef5, 2.4);
    silverKeyLight.position.set(8, 12, 14);
    scene.add(silverKeyLight);

    const burgundyPoint = new THREE.PointLight(0xc41e4a, 42, 48, 1.5);
    burgundyPoint.position.set(-8, -3, 6);
    scene.add(burgundyPoint);

    const silverRimPoint = new THREE.PointLight(0xcbd5e1, 30, 50, 1.5);
    silverRimPoint.position.set(9, 6, -4);
    scene.add(silverRimPoint);

    const deepEmberPoint = new THREE.PointLight(0xd9825b, 20, 40, 1.6);
    deepEmberPoint.position.set(0, -6, -18);
    scene.add(deepEmberPoint);

    // Physical Glass Materials (Ice Silver & Deep Burgundy)
    const iceSilverGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8eef5,
      metalness: 0.28,
      roughness: 0.14,
      transmission: 0.65,
      thickness: 1.4,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.88
    });

    const burgundyGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8e1438,
      emissive: 0x3b0616,
      emissiveIntensity: 0.55,
      metalness: 0.32,
      roughness: 0.16,
      transmission: 0.45,
      thickness: 1.6,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.92
    });

    const chromeWireMat = new THREE.MeshStandardMaterial({
      color: 0xe8eef5,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });

    // 1. Liquid 3D Ribbon Sculpture (Floating Left & Right Backdrop)
    const heroSculptGroup = new THREE.Group();
    const ribbonKnot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(3.2, 0.34, 140, 24, 2, 3),
      iceSilverGlassMat
    );
    ribbonKnot.position.set(6.8, -0.4, -2);
    ribbonKnot.scale.set(0.78, 0.78, 0.78);
    heroSculptGroup.add(ribbonKnot);

    const burgundyRingCore = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.14, 20, 96),
      burgundyGlassMat
    );
    burgundyRingCore.position.set(-7.4, 2.2, -5);
    burgundyRingCore.rotation.set(0.6, 0.4, 0.2);
    heroSculptGroup.add(burgundyRingCore);

    const floatingPoly = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.7, 1),
      chromeWireMat
    );
    floatingPoly.position.set(-6.5, -2.8, -1);
    heroSculptGroup.add(floatingPoly);

    scene.add(heroSculptGroup);

    // 2. 3D Scroll-Inside Tunnel Portal Rings along -Z axis
    const tunnelGroup = new THREE.Group();
    const portalRings = [];
    const ringCount = 9;

    for (let i = 0; i < ringCount; i++) {
      const zPos = -4 - i * 5.2;
      const isBurgundy = i % 2 === 0;
      const geo = new THREE.TorusGeometry(6.8 + (i % 3) * 0.7, 0.06, 16, 80);
      const mat = isBurgundy ? burgundyGlassMat : iceSilverGlassMat;
      const ring = new THREE.Mesh(geo, mat);
      ring.position.set(
        Math.sin(i * 0.8) * 1.1,
        Math.cos(i * 0.7) * 0.6,
        zPos
      );
      ring.rotation.z = i * 0.35;
      tunnelGroup.add(ring);
      portalRings.push(ring);

      // Orbiting glass node on each portal frame
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 20, 20),
        isBurgundy ? iceSilverGlassMat : burgundyGlassMat
      );
      orb.position.set(
        ring.position.x + Math.cos(i * 1.3) * 6.8,
        ring.position.y + Math.sin(i * 1.3) * 6.8,
        zPos
      );
      tunnelGroup.add(orb);
    }
    scene.add(tunnelGroup);

    // 3. 3D Stardust & Burgundy Ember Field
    const particleCount = 480;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const silverCol = new THREE.Color(0xe8eef5);
    const burgundyCol = new THREE.Color(0xc41e4a);
    const emberCol = new THREE.Color(0xd9825b);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = 14 - Math.random() * 64;

      const r = Math.random();
      const c = r > 0.45 ? silverCol : r > 0.16 ? burgundyCol : emberCol;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    const starField = new THREE.Points(pGeo, pMat);
    scene.add(starField);

    // Interactive State
    let mouseX = 0;
    let mouseY = 0;
    let targetCamX = 0;
    let targetCamY = 0.2;
    let targetCamZ = 14;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      // Camera physically flies inside along -Z as user scrolls!
      targetCamZ = 14 - ratio * 42;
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

      // Smoothly decay paper-burn burst flare
      if (burnPulseRef.current > 0.001) {
        burnPulseRef.current *= 0.94;
      } else {
        burnPulseRef.current = 0;
      }

      // Camera cursor & scroll interpolation
      targetCamX = mouseX * 1.15;
      targetCamY = 0.2 + mouseY * 0.75;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.06;
      camera.lookAt(camera.position.x * 0.35, camera.position.y * 0.35, camera.position.z - 14);

      // Animate liquid glass sculptures
      ribbonKnot.rotation.x = t * 0.14;
      ribbonKnot.rotation.y = t * 0.21;
      burgundyRingCore.rotation.x = 0.6 + Math.sin(t * 0.35) * 0.25;
      burgundyRingCore.rotation.y = t * 0.18;
      floatingPoly.rotation.x = t * 0.22;
      floatingPoly.rotation.y = -t * 0.16;

      // Subtle Z-portal rotation & burn-ember pulse
      portalRings.forEach((ring, idx) => {
        ring.rotation.z = idx * 0.35 + t * (idx % 2 === 0 ? 0.05 : -0.05);
      });

      burgundyPoint.intensity = 42 + burnPulseRef.current * 45;
      starField.rotation.z = t * 0.015;
      pMat.size = 0.11 + burnPulseRef.current * 0.06;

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
