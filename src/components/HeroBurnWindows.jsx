import React, { useEffect, useRef, useState } from 'react';
import { HERO_WINDOWS } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Hero Section: 4 Auto-Scrolling Burn-Paper Windows on Light Parchment + Ice Silver Glass
 * Burns slowly from Right -> Top-Left with glowing burgundy-copper embers and drifting ash
 */
export default function HeroBurnWindows({ activeIntroLocked, onOpenProject, onBurnPulse }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [underIdx, setUnderIdx] = useState(null);
  const [burningIdx, setBurningIdx] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const burnCanvasRef = useRef(null);
  const windowRefs = useRef([]);
  const isTransitioningRef = useRef(false);
  const activeIdxRef = useRef(0);
  const lastBurnFromRef = useRef(null);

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
    lastBurnFromRef.current = fromIdx;
    setBurningIdx(fromIdx);
    setUnderIdx(targetIdx);
    setActiveIdx(targetIdx);
    if (onBurnPulse) onBurnPulse();
    audioEngine.playPaperBurnSweep();

    const canvas = burnCanvasRef.current;
    const outgoingEl = windowRefs.current[fromIdx];
    const incomingEl = windowRefs.current[targetIdx];
    if (!canvas || !outgoingEl) {
      setBurningIdx(null);
      setUnderIdx(null);
      isTransitioningRef.current = false;
      return;
    }

    // Lock exact full polygon immediately before frame 1 so there is zero jump
    outgoingEl.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
    if (incomingEl) {
      incomingEl.style.setProperty('--reveal-p', '0');
    }

    const rect = canvas.getBoundingClientRect();
    const w = (canvas.width = Math.max(1, Math.floor(rect.width)));
    const h = (canvas.height = Math.max(1, Math.floor(rect.height)));
    const ctx = canvas.getContext('2d');

    const ashParticles = [];
    const smokePuffs = [];
    const duration = 3800; // Slow cinematic diagonal fire burn
    const startTime = performance.now();

    const renderBurnFrame = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth slow-in / gentle cruise / smooth-out ease
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      // Diagonal sweep D = x/w + y/h from 2.18 (bottom-right) slowly to -0.22 (top-left)
      const startD = 2.18;
      const endD = -0.22;
      const D = startD + (endD - startD) * eased;

      if (incomingEl) {
        incomingEl.style.setProperty('--reveal-p', eased.toFixed(3));
      }

      // Compute intersections of x + y = D along unit square [0,1]x[0,1]
      const poly = ['0% 0%'];
      const flameCurve = [];
      const steps = 42;

      if (D > 0) {
        const startX = D >= 1 ? 1 : D;
        const startY = D >= 1 ? D - 1 : 0;
        const endX = D >= 1 ? D - 1 : 0;
        const endY = D >= 1 ? 1 : D;

        if (D >= 1) {
          poly.push('100% 0%');
        } else {
          poly.push(`${(startX * 100).toFixed(2)}% 0%`);
        }

        for (let i = 0; i <= steps; i++) {
          const s = i / steps;
          const bx = startX + (endX - startX) * s;
          const by = startY + (endY - startY) * s;

          // Multi-harmonic organic flame tremor (fade noise cleanly at 0 and 2 boundaries)
          const edgeEnvelope = Math.sin(s * Math.PI);
          const n1 = Math.sin(s * 15 + t * 14) * 0.024;
          const n2 = Math.cos(s * 33 - t * 19) * 0.012;
          const n3 = Math.sin(s * 57 + t * 27) * 0.006;
          const offset = (n1 + n2 + n3) * (0.35 + 0.65 * edgeEnvelope);

          const px = Math.max(-0.04, Math.min(1.04, bx + offset));
          const py = Math.max(-0.04, Math.min(1.04, by + offset));

          poly.push(`${(px * 100).toFixed(2)}% ${(py * 100).toFixed(2)}%`);

          if (px >= -0.02 && px <= 1.02 && py >= -0.02 && py <= 1.02) {
            flameCurve.push({ x: px * w, y: py * h });
          }
        }

        if (D >= 1) {
          poly.push(`${(endX * 100).toFixed(2)}% 100%`);
        }
        poly.push('0% 100%');
      } else {
        poly.push('0% 0%', '0% 0%');
      }

      outgoingEl.style.clipPath = `polygon(${poly.join(', ')})`;

      ctx.clearRect(0, 0, w, h);

      if (flameCurve.length > 1) {
        // 1. Warm scorched parchment glow + deep charred carbon border
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(flameCurve[0].x, flameCurve[0].y);
        for (let i = 1; i < flameCurve.length; i++) {
          ctx.lineTo(flameCurve[i].x, flameCurve[i].y);
        }

        // Outer amber paper-scorch halo
        ctx.strokeStyle = 'rgba(138, 54, 18, 0.34)';
        ctx.lineWidth = 34;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Charring dark paper edge
        ctx.strokeStyle = 'rgba(26, 12, 8, 0.94)';
        ctx.lineWidth = 17;
        ctx.shadowBlur = 14;
        ctx.shadowColor = 'rgba(20, 8, 6, 0.88)';
        ctx.stroke();

        // Glowing crimson-burgundy ember seam
        ctx.strokeStyle = 'rgba(190, 26, 52, 0.95)';
        ctx.lineWidth = 7.5;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#ea580c';
        ctx.stroke();

        // Molten bright core
        ctx.strokeStyle = 'rgba(253, 210, 122, 0.96)';
        ctx.lineWidth = 2.4;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#fde68a';
        ctx.stroke();
        ctx.restore();

        // 2. Real flickering additive fire tongues along the burn front
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < flameCurve.length; i += 2) {
          const pt = flameCurve[i];
          const flicker = 0.72 + 0.52 * Math.sin(now * 0.022 + i * 1.9);
          const radius = (16 + (i % 3) * 7) * flicker;

          const grad = ctx.createRadialGradient(
            pt.x,
            pt.y - radius * 0.18,
            1,
            pt.x,
            pt.y - radius * 0.18,
            radius
          );
          grad.addColorStop(0, 'rgba(255, 246, 200, 0.58)');
          grad.addColorStop(0.28, 'rgba(249, 115, 22, 0.44)');
          grad.addColorStop(0.62, 'rgba(166, 27, 65, 0.24)');
          grad.addColorStop(1, 'rgba(166, 27, 65, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y - radius * 0.15, radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Spawn rising sparks, ash flakes & smoke puffs
        for (let s = 0; s < 5; s++) {
          const sample = flameCurve[Math.floor(Math.random() * flameCurve.length)];
          ashParticles.push({
            x: sample.x + (Math.random() - 0.5) * 10,
            y: sample.y + (Math.random() - 0.5) * 10,
            vx: -0.9 - Math.random() * 1.8,
            vy: -1.4 - Math.random() * 2.4,
            size: 1.5 + Math.random() * 3.2,
            life: 1.0,
            isAsh: Math.random() > 0.52,
            phase: Math.random() * Math.PI * 2
          });
        }

        if (Math.random() > 0.35) {
          const sp = flameCurve[Math.floor(Math.random() * flameCurve.length)];
          smokePuffs.push({
            x: sp.x,
            y: sp.y,
            vx: -0.5 - Math.random() * 0.8,
            vy: -0.8 - Math.random() * 1.2,
            r: 12 + Math.random() * 16,
            life: 1.0
          });
        }
      }

      // Update & draw soft rising smoke puffs
      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const sm = smokePuffs[i];
        sm.x += sm.vx;
        sm.y += sm.vy;
        sm.r += 0.45;
        sm.life -= 0.025;
        if (sm.life <= 0) {
          smokePuffs.splice(i, 1);
          continue;
        }
        const sg = ctx.createRadialGradient(sm.x, sm.y, 1, sm.x, sm.y, sm.r);
        sg.addColorStop(0, `rgba(60, 42, 34, ${sm.life * 0.14})`);
        sg.addColorStop(1, 'rgba(60, 42, 34, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw glowing sparks & drifting charred ash
      for (let i = ashParticles.length - 1; i >= 0; i--) {
        const p = ashParticles[i];
        p.x += p.vx + Math.sin(now * 0.008 + p.phase) * 0.45;
        p.y += p.vy;
        p.life -= 0.018;
        if (p.life <= 0) {
          ashParticles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isAsh
          ? `rgba(28, 16, 12, ${p.life * 0.72})`
          : `rgba(249, 132, 42, ${p.life * 0.95})`;
        ctx.shadowBlur = p.isAsh ? 0 : 9;
        ctx.shadowColor = '#fb923c';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (t < 1 || ashParticles.length > 0 || smokePuffs.length > 0) {
        if (t >= 1) {
          outgoingEl.style.clipPath = 'polygon(0% 0%, 0% 0%, 0% 0%)';
        }
        requestAnimationFrame(renderBurnFrame);
      } else {
        ctx.clearRect(0, 0, w, h);
        // Keep outgoing clipped at 0% until React hides it via class, preventing any visual flash!
        outgoingEl.style.clipPath = 'polygon(0% 0%, 0% 0%, 0% 0%)';
        if (incomingEl) {
          incomingEl.style.removeProperty('--reveal-p');
        }
        setBurningIdx(null);
        setUnderIdx(null);
        isTransitioningRef.current = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (outgoingEl) outgoingEl.style.clipPath = '';
          });
        });
      }
    };

    requestAnimationFrame(renderBurnFrame);
  };

  useEffect(() => {
    if (activeIntroLocked || isPaused) return undefined;

    const cycleMs = 6400;
    const tickMs = 100;
    let elapsed = 0;

    const interval = setInterval(() => {
      if (isTransitioningRef.current) return;
      elapsed += tickMs;
      if (elapsed >= cycleMs) {
        elapsed = 0;
        triggerBurnTransition();
      }
    }, tickMs);

    return () => clearInterval(interval);
  }, [activeIntroLocked, isPaused]);

  const handleViewportMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ rx: -dy * 5, ry: dx * 5 });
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
            <span>IIT ROORKEE • FULL-STACK &amp; AI DEVELOPER • FOUNDER &amp; CEO</span>
          </div>
          <div className="hero-window-counter">
            <span className="hw-tag">WINDOW</span>
            <span className="hw-num">0{activeIdx + 1}</span>
            <span className="hw-sep">/</span>
            <span className="hw-tot">04</span>
          </div>
        </div>

        <div
          className="hero-burn-deck"
          id="heroBurnDeck"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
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
                              <stop offset="0%" stopColor="#9e1b42" stopOpacity="0.9" />
                              <stop offset="60%" stopColor="#d97745" stopOpacity="1" />
                              <stop offset="100%" stopColor="#64748b" stopOpacity="0.7" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </h1>

                      <div className="cinematic-roles-block">
                        <h2 className="cinematic-student-sub">
                          Indian Institute of Technology (<span className="highlight-burgundy">IIT) Roorkee</span>
                        </h2>
                        <div className="cinematic-role-headline">
                          Full-Stack Developer <span className="role-pipe">|</span> AI Analytics{' '}
                          <span className="role-pipe">|</span> Founder &amp; CEO at{' '}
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
                          <span>📖 Explore Project Books</span>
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
                          <div className="tech-chip">React.js</div>
                          <div className="tech-chip">Node.js</div>
                          <div className="tech-chip">MongoDB</div>
                          <div className="tech-chip">Python</div>
                          <div className="tech-chip">C++</div>
                          <div className="tech-chip">WebRTC / AI</div>
                        </div>
                      </div>
                    </div>

                    <div
                      className="bw-right"
                      onMouseMove={handleViewportMouseMove}
                      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                    >
                      <div className="clean-portrait-showcase">
                        <div
                          className="clean-portrait-card"
                          style={{
                            transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                          }}
                        >
                          <img
                            src="assets/ankit_portrait_cutout.png"
                            alt="Ankit Kumar - Electrical Engineering & Developer"
                            className="clean-portrait-img"
                          />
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

        <div className="hero-dots-center" role="tablist" aria-label="Hero windows">
          {HERO_WINDOWS.map((win, idx) => (
            <button
              key={win.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              aria-label={`Window ${idx + 1}: ${win.tabName}`}
              title={win.tabName}
              className={`hero-mid-dot ${activeIdx === idx ? 'active' : ''}`}
              onClick={() => triggerBurnTransition(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
