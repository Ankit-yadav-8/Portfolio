import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HERO_WINDOWS } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Dedicated Three.js 3D Liquid Glass Sphere & Dual Orbital Rings
 * rotating smoothly behind Ankit's portrait in Hero Window 01
 */
function HeroThreeOrb() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (_) {
      return undefined;
    }

    const size = 340;
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xe8eef5, 0.7);
    scene.add(ambient);

    const silverLight = new THREE.DirectionalLight(0xffffff, 2.2);
    silverLight.position.set(5, 8, 6);
    scene.add(silverLight);

    const burgundyLight = new THREE.PointLight(0xc41e4a, 24, 24);
    burgundyLight.position.set(-4, -3, 4);
    scene.add(burgundyLight);

    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8eef5,
      metalness: 0.15,
      roughness: 0.08,
      transmission: 0.72,
      thickness: 1.5,
      ior: 1.45,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.42
    });

    const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(2.05, 48, 48), sphereMat);
    scene.add(coreSphere);

    const ringSilverMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8eef5,
      metalness: 0.78,
      roughness: 0.14,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85
    });

    const ringBurgundyMat = new THREE.MeshPhysicalMaterial({
      color: 0x9e1b42,
      emissive: 0x4a081c,
      emissiveIntensity: 0.55,
      metalness: 0.45,
      roughness: 0.18,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.88
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.055, 18, 100), ringSilverMat);
    ring1.rotation.set(1.18, 0.28, -0.2);
    scene.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.045, 18, 100), ringBurgundyMat);
    ring2.rotation.set(-0.95, 0.45, 0.35);
    scene.add(ring2);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      ring1.rotation.z = -0.2 + t * 0.24;
      ring2.rotation.z = 0.35 - t * 0.2;
      coreSphere.rotation.y = t * 0.12;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (renderer.domElement && renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="hero-three-orb-mount" aria-hidden="true" />;
}

/**
 * Hero Section: 4 Auto-Scrolling Burn-Paper Windows
 * Burns organically and slowly from Right -> Top-Left to reveal the next window underneath
 */
export default function HeroBurnWindows({ activeIntroLocked, onOpenProject, onBurnPulse }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [underIdx, setUnderIdx] = useState(null);
  const [burningIdx, setBurningIdx] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const burnCanvasRef = useRef(null);
  const windowRefs = useRef([]);
  const isTransitioningRef = useRef(false);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  const triggerBurnTransition = (nextTarget = null) => {
    if (isTransitioningRef.current) return;
    const fromIdx = activeIdxRef.current;
    const targetIdx =
      typeof nextTarget === 'number' ? nextTarget : (fromIdx + 1) % HERO_WINDOWS.length;
    if (targetIdx === fromIdx) return;

    isTransitioningRef.current = true;
    setBurningIdx(fromIdx);
    setUnderIdx(targetIdx);
    setActiveIdx(targetIdx);
    setProgressPct(0);
    if (onBurnPulse) onBurnPulse();
    audioEngine.playPaperBurnSweep();

    const canvas = burnCanvasRef.current;
    const outgoingEl = windowRefs.current[fromIdx];
    if (!canvas || !outgoingEl) {
      setBurningIdx(null);
      setUnderIdx(null);
      isTransitioningRef.current = false;
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const w = (canvas.width = Math.max(1, Math.floor(rect.width)));
    const h = (canvas.height = Math.max(1, Math.floor(rect.height)));
    const ctx = canvas.getContext('2d');

    const ashParticles = [];
    const duration = 1850; // Slow dramatic burn sweep
    const startTime = performance.now();

    const renderBurnFrame = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-in-out progress
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      // Burn plane moves slowly from right side (w + 180) diagonally up-left to top-left (-220)
      const startFront = 1.48;
      const endFront = -0.35;
      const frontPos = startFront + (endFront - startFront) * eased;

      // Generate organic jagged polygon clip-path keeping the UNBURNED top-left region
      const pts = ['0% 0%'];
      const steps = 16;
      // Top intersection
      const topX = Math.max(0, Math.min(115, frontPos * 100));
      pts.push(`${topX.toFixed(1)}% 0%`);

      const flamePoints = [];
      for (let i = 0; i <= steps; i++) {
        const pyRatio = i / steps;
        const wobble =
          Math.sin(pyRatio * 14 + t * 18) * 3.2 +
          Math.cos(pyRatio * 27 - t * 12) * 1.8;
        // Diagonal tilt: right burns first toward top-left
        const pxPct = (frontPos - pyRatio * 0.42) * 100 + wobble;
        const clampedX = Math.max(-10, Math.min(115, pxPct));
        const pyPct = pyRatio * 100;
        pts.push(`${clampedX.toFixed(1)}% ${pyPct.toFixed(1)}%`);
        flamePoints.push({
          x: (clampedX / 100) * w,
          y: (pyPct / 100) * h
        });
      }
      pts.push('0% 100%');
      outgoingEl.style.clipPath = `polygon(${pts.join(', ')})`;

      // Draw glowing Burgundy + Ember + Charred Parchment burn edge & rising ash on Canvas
      ctx.clearRect(0, 0, w, h);

      if (flamePoints.length > 1) {
        // Charred dark border halo
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(flamePoints[0].x, flamePoints[0].y);
        for (let i = 1; i < flamePoints.length; i++) {
          ctx.lineTo(flamePoints[i].x, flamePoints[i].y);
        }
        ctx.strokeStyle = 'rgba(18, 6, 10, 0.92)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowBlur = 16;
        ctx.shadowColor = '#080205';
        ctx.stroke();

        // Warm Burnt Parchment + Deep Burgundy Ember core
        ctx.strokeStyle = 'rgba(196, 30, 74, 0.95)';
        ctx.lineWidth = 9;
        ctx.shadowBlur = 24;
        ctx.shadowColor = '#c41e4a';
        ctx.stroke();

        // Incandescent copper-silver ember thread
        ctx.strokeStyle = 'rgba(232, 169, 124, 0.96)';
        ctx.lineWidth = 3.2;
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#e8d5c4';
        ctx.stroke();
        ctx.restore();

        // Emit drifting ash & ember sparks flying up-left
        for (let s = 0; s < 3; s++) {
          const sample = flamePoints[Math.floor(Math.random() * flamePoints.length)];
          if (sample.x >= -10 && sample.x <= w + 10) {
            ashParticles.push({
              x: sample.x,
              y: sample.y,
              vx: -1.2 - Math.random() * 2.1,
              vy: -1.4 - Math.random() * 2.4,
              size: 1.5 + Math.random() * 3.2,
              life: 1.0,
              isSilver: Math.random() > 0.68
            });
          }
        }
      }

      // Update & render sparks
      for (let i = ashParticles.length - 1; i >= 0; i--) {
        const p = ashParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) {
          ashParticles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isSilver
          ? `rgba(232, 238, 245, ${p.life * 0.85})`
          : `rgba(217, 130, 91, ${p.life * 0.92})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.isSilver ? '#e8eef5' : '#c41e4a';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (t < 1) {
        requestAnimationFrame(renderBurnFrame);
      } else {
        ctx.clearRect(0, 0, w, h);
        outgoingEl.style.clipPath = '';
        setBurningIdx(null);
        setUnderIdx(null);
        isTransitioningRef.current = false;
      }
    };

    requestAnimationFrame(renderBurnFrame);
  };

  // Auto-cycle timer across the 4 hero windows (starts after Netflix Play)
  useEffect(() => {
    if (activeIntroLocked || isPaused) return undefined;

    const cycleMs = 6400;
    const tickMs = 80;
    let elapsed = 0;

    const interval = setInterval(() => {
      if (isTransitioningRef.current) return;
      elapsed += tickMs;
      const pct = Math.min(100, (elapsed / cycleMs) * 100);
      setProgressPct(pct);
      if (elapsed >= cycleMs) {
        elapsed = 0;
        triggerBurnTransition();
      }
    }, tickMs);

    return () => clearInterval(interval);
  });

  const handleViewportMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ rx: -dy * 7, ry: dx * 7 });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    audioEngine.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-burn-showcase" id="hero">
      <div className="hero-series-stage">
        <div className="hero-series-topbar">
          <div className="cinematic-status-chip">
            <span className="status-pulse-dot" />
            <span>SEASON 02 • IIT ROORKEE • 2ND YEAR • AVAILABLE FOR OPPORTUNITIES</span>
          </div>
          <div className="hero-window-counter">
            <span className="hw-tag">WINDOW</span>
            <span className="hw-num">0{activeIdx + 1}</span>
            <span className="hw-sep">/</span>
            <span className="hw-tot">04</span>
          </div>
        </div>

        {/* 4-Window Burn-Paper Deck */}
        <div className="hero-burn-deck" id="heroBurnDeck">
          {HERO_WINDOWS.map((win, idx) => {
            const isBurning = burningIdx === idx;
            const isUnderneath = underIdx === idx;
            const isActive = activeIdx === idx && !isUnderneath;

            const cls = [
              'hero-burn-window',
              isActive ? 'is-active' : '',
              isUnderneath ? 'is-underneath' : '',
              isBurning ? 'is-burning' : ''
            ]
              .filter(Boolean)
              .join(' ');

            if (idx === 0) {
              return (
                <article
                  key={win.id}
                  ref={(el) => {
                    windowRefs.current[idx] = el;
                  }}
                  className={cls}
                  data-window={idx}
                >
                  <div className="burn-window-grid">
                    <div className="bw-left">
                      <div className="ep-kicker">{win.episodeKicker}</div>
                      <div className="cinematic-greeting-salutation">Hello, I'm</div>
                      <h1 className="cinematic-name-title">
                        <span className="name-gradient-text">{win.title}</span>
                        <svg className="name-dynamic-swoosh" viewBox="0 0 280 24" fill="none">
                          <path
                            d="M 6 18 C 80 4, 180 2, 274 14"
                            stroke="url(#nameSwooshGrad)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                          <defs>
                            <linearGradient id="nameSwooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#6b0f2b" stopOpacity="0.35" />
                              <stop offset="55%" stopColor="#c41e4a" stopOpacity="1" />
                              <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.95" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </h1>

                      <div className="cinematic-roles-block">
                        <h2 className="cinematic-student-sub">
                          Electrical Engineering Student at{' '}
                          <span className="highlight-burgundy">IIT Roorkee</span>
                        </h2>
                        <div className="cinematic-role-headline">
                          Full-Stack Developer <span className="role-pipe">|</span> Founder &amp; CTO at{' '}
                          <span className="highlight-silver">Campus Point</span>
                        </div>
                      </div>

                      <p className="cinematic-bio-description">{win.description}</p>

                      <div className="cinematic-cta-actions">
                        <a
                          href="#projects"
                          className="btn-cinematic-primary"
                          id="btnExploreWork"
                          onClick={(e) => scrollToSection(e, 'projects')}
                        >
                          <span>▶ Enter 4-Door Projects</span>
                          <span className="btn-arrow-circle">↗</span>
                        </a>
                        <a
                          href="#about"
                          className="btn-cinematic-glass"
                          id="btnAboutMe"
                          onClick={(e) => scrollToSection(e, 'about')}
                        >
                          <span>About Me</span>
                        </a>
                      </div>

                      <div className="cinematic-tech-stack-panel">
                        <div className="tech-panel-header">
                          <span className="tech-code-icon">&lt;/&gt;</span>
                          <span className="tech-panel-label">Core Cast • Tech Stack</span>
                        </div>
                        <div className="tech-chips-track">
                          <div className="tech-chip">React</div>
                          <div className="tech-chip">Three.js</div>
                          <div className="tech-chip">Node.js</div>
                          <div className="tech-chip">JS ES6+</div>
                          <div className="tech-chip">C++</div>
                          <div className="tech-chip">Python</div>
                        </div>
                      </div>
                    </div>

                    <div
                      className="bw-right"
                      onMouseMove={handleViewportMouseMove}
                      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                    >
                      <div className="cinematic-portrait-viewport">
                        <div className="portrait-aurora-halo" />
                        <div
                          className="portrait-stage-cluster"
                          style={{
                            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(14px)`
                          }}
                        >
                          <HeroThreeOrb />
                          <div className="portrait-dome-sphere">
                            <svg className="thomason-building-svg" viewBox="0 0 500 440" preserveAspectRatio="xMidYMid meet">
                              <defs>
                                <radialGradient id="thSkyGrad" cx="50%" cy="30%" r="70%">
                                  <stop offset="0%" stopColor="#4a0e24" stopOpacity="0.88" />
                                  <stop offset="55%" stopColor="#1e0814" stopOpacity="0.92" />
                                  <stop offset="100%" stopColor="#090409" stopOpacity="0.96" />
                                </radialGradient>
                                <linearGradient id="thWallMain" x1="0%" y1="0%" x2="0%" y2="100%">
                                  <stop offset="0%" stopColor="#f8fafc" />
                                  <stop offset="45%" stopColor="#cbd5e1" />
                                  <stop offset="100%" stopColor="#334155" />
                                </linearGradient>
                                <linearGradient id="thWindowLit" x1="0%" y1="0%" x2="0%" y2="100%">
                                  <stop offset="0%" stopColor="#f1f5f9" />
                                  <stop offset="60%" stopColor="#e5a97c" />
                                  <stop offset="100%" stopColor="#9e1b42" />
                                </linearGradient>
                              </defs>
                              <rect width="500" height="440" fill="url(#thSkyGrad)" />
                              <rect x="45" y="245" width="155" height="95" fill="#1e293b" opacity="0.85" />
                              <rect x="300" y="245" width="155" height="95" fill="#1e293b" opacity="0.85" />
                              <rect x="180" y="215" width="140" height="125" fill="url(#thWallMain)" opacity="0.9" />
                              <polygon points="172,215 250,165 328,215" fill="#e2e8f0" />
                              <polygon points="182,213 250,172 318,213" fill="#4a081c" />
                              <rect x="216" y="132" width="68" height="36" fill="url(#thWallMain)" />
                              <circle cx="250" cy="149" r="11" fill="#ffffff" />
                              <path d="M 218 106 A 32 32 0 0 1 282 106 Z" fill="url(#thWindowLit)" />
                              <line x1="250" y1="62" x2="250" y2="38" stroke="#f1f5f9" strokeWidth="2.5" />
                            </svg>
                          </div>

                          <div className="portrait-subject-frame">
                            <img
                              src="assets/ankit_portrait_cutout.png"
                              alt="Ankit Kumar - Electrical Engineering & Developer"
                              className="cinematic-subject-image"
                            />
                          </div>

                          <div className="pedestal-circular-platform">
                            <div className="pedestal-holo-cone" />
                            <div className="pedestal-disc disc-1" />
                            <div className="pedestal-disc disc-2" />
                            <div className="pedestal-disc disc-3" />
                            <div className="pedestal-neon-rim" />
                          </div>
                        </div>

                        <div className="terrain-monolith-rock" title="Indian Institute of Technology Roorkee">
                          <div className="rock-top-facet" />
                          <div className="rock-front-facet">
                            <div className="rock-engraved-text">
                              <span className="rock-text-iit">IIT</span>
                              <span className="rock-text-roorkee">ROORKEE</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={win.id}
                ref={(el) => {
                  windowRefs.current[idx] = el;
                }}
                className={cls}
                data-window={idx}
              >
                <div className="burn-window-grid">
                  <div className="bw-left">
                    <div className="ep-kicker">{win.episodeKicker}</div>
                    <h2 className="bw-episode-title">
                      {win.titlePrefix}
                      <span className="highlight-burgundy">{win.titleHighlight}</span>
                    </h2>
                    <p className="cinematic-bio-description">{win.description}</p>
                    <div className="bw-metrics-row">
                      {win.metrics.map((m) => (
                        <div key={m.label} className="bw-metric">
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="cinematic-cta-actions">
                      <button
                        type="button"
                        className="btn-cinematic-primary"
                        onClick={() => onOpenProject(win.projectKey)}
                      >
                        <span>{win.ctaLabel}</span>
                      </button>
                      <a
                        href={win.secondaryHref}
                        className="btn-cinematic-glass"
                        onClick={(e) => scrollToSection(e, win.secondaryHref.replace('#', ''))}
                      >
                        <span>{win.secondaryLabel}</span>
                      </a>
                    </div>
                  </div>

                  <div className="bw-right">
                    <div className="bw-glass-preview-card">
                      <div className="bgp-header">
                        <span className="bgp-chip">{win.previewHeader}</span>
                        <span className="bgp-year">{win.previewYear}</span>
                      </div>
                      <h3>{win.previewTitle}</h3>
                      <ul className="bgp-bullets">
                        {win.previewBullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div className="bgp-stack">
                        {win.previewStack.map((st) => (
                          <span key={st}>{st}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          <canvas ref={burnCanvasRef} className="paper-burn-canvas" />
        </div>

        {/* Bottom Hero Controls */}
        <div className="hero-window-controls">
          <div className="hw-tabs">
            {HERO_WINDOWS.map((win, idx) => (
              <button
                key={win.id}
                type="button"
                className={`hw-tab ${activeIdx === idx ? 'active' : ''}`}
                onClick={() => triggerBurnTransition(idx)}
              >
                <span className="hwt-idx">{win.tabIndex}</span>
                <span className="hwt-name">{win.tabName}</span>
                <span
                  className="hwt-progress"
                  style={{ width: activeIdx === idx ? `${progressPct}%` : '0%' }}
                />
              </button>
            ))}
          </div>

          <div className="hw-playback-actions">
            <button
              type="button"
              className="hw-ctrl-btn"
              onClick={() => {
                audioEngine.playClick();
                setIsPaused((p) => !p);
              }}
            >
              {isPaused ? '▶ Resume Burn' : '❚❚ Auto-Burn'}
            </button>
            <button
              type="button"
              className="hw-ctrl-btn"
              onClick={() => triggerBurnTransition()}
            >
              Burn Next ↗
            </button>
            <a
              href="#achievements"
              className="hw-scroll-dive"
              onClick={(e) => scrollToSection(e, 'achievements')}
            >
              <span>Scroll Inside Studio</span>
              <span className="dive-arrow">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
