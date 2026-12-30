import React, { useEffect, useRef, useState } from 'react';
import { HERO_WINDOWS, PROFILE } from '../data/portfolioData';

/**
 * STAGE 2 — HOME
 * - Giant Anton condensed name behind clear photo, glowing crimson/silver ring, burgundy light panel
 * - 4 drifting glass windows (About, Skills, Projects, Contact) moving right -> top-left and burning away
 * - Pause on hover, click to jump to that section
 */
export default function HeroSection({ isLightweight }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [burningIdx, setBurningIdx] = useState(null);
  const [underIdx, setUnderIdx] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef(null);
  const cardRefs = useRef([]);
  const activeRef = useRef(0);
  const burningLockRef = useRef(false);

  useEffect(() => {
    activeRef.current = activeIdx;
  }, [activeIdx]);

  const startBurnSwap = (explicitTarget = null) => {
    if (burningLockRef.current) return;
    const from = activeRef.current;
    const to = typeof explicitTarget === 'number' ? explicitTarget : (from + 1) % HERO_WINDOWS.length;
    if (from === to) return;

    if (isLightweight) {
      setActiveIdx(to);
      setProgress(0);
      return;
    }

    burningLockRef.current = true;
    setBurningIdx(from);
    setUnderIdx(to);
    setActiveIdx(to);
    setProgress(0);

    const canvas = canvasRef.current;
    const outgoingEl = cardRefs.current[from];
    if (!canvas || !outgoingEl) {
      setBurningIdx(null);
      setUnderIdx(null);
      burningLockRef.current = false;
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const w = (canvas.width = Math.max(1, Math.floor(rect.width)));
    const h = (canvas.height = Math.max(1, Math.floor(rect.height)));
    const ctx = canvas.getContext('2d');

    const ash = [];
    const duration = 1750;
    const start = performance.now();

    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      // Drifts & burns from right side up to top-left
      const frontPos = 1.42 + (-0.36 - 1.42) * eased;
      const pts = ['0% 0%', `${Math.max(0, Math.min(115, frontPos * 100)).toFixed(1)}% 0%`];
      const flamePts = [];

      for (let i = 0; i <= 16; i++) {
        const pyRatio = i / 16;
        const wobble = Math.sin(pyRatio * 14 + t * 18) * 3.2 + Math.cos(pyRatio * 25 - t * 12) * 1.9;
        const pxPct = Math.max(-10, Math.min(115, (frontPos - pyRatio * 0.42) * 100 + wobble));
        const pyPct = pyRatio * 100;
        pts.push(`${pxPct.toFixed(1)}% ${pyPct.toFixed(1)}%`);
        flamePts.push({ x: (pxPct / 100) * w, y: (pyPct / 100) * h });
      }
      pts.push('0% 100%');
      outgoingEl.style.clipPath = `polygon(${pts.join(', ')})`;
      outgoingEl.style.transform = `translate3d(${(-eased * 26).toFixed(1)}px, ${(-eased * 18).toFixed(1)}px, 0)`;

      ctx.clearRect(0, 0, w, h);

      if (flamePts.length > 1) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(flamePts[0].x, flamePts[0].y);
        for (let i = 1; i < flamePts.length; i++) ctx.lineTo(flamePts[i].x, flamePts[i].y);

        // Dark char
        ctx.strokeStyle = 'rgba(11, 7, 9, 0.92)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Burgundy rim
        ctx.strokeStyle = 'rgba(138, 12, 36, 0.96)';
        ctx.lineWidth = 9;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#e0244a';
        ctx.stroke();

        // Brighter crimson flame filament
        ctx.strokeStyle = 'rgba(224, 36, 74, 0.98)';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#d9e1e8';
        ctx.stroke();
        ctx.restore();

        for (let s = 0; s < 3; s++) {
          const sample = flamePts[Math.floor(Math.random() * flamePts.length)];
          if (sample.x >= -10 && sample.x <= w + 10) {
            ash.push({
              x: sample.x,
              y: sample.y,
              vx: -1.1 - Math.random() * 2.0,
              vy: -1.2 - Math.random() * 2.2,
              r: 1.4 + Math.random() * 2.6,
              life: 1.0,
              silver: Math.random() > 0.65
            });
          }
        }
      }

      for (let i = ash.length - 1; i >= 0; i--) {
        const p = ash[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.026;
        if (p.life <= 0) {
          ash.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.silver
          ? `rgba(217, 225, 232, ${p.life * 0.78})`
          : `rgba(224, 36, 74, ${p.life * 0.92})`;
        ctx.fill();
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
        outgoingEl.style.clipPath = '';
        outgoingEl.style.transform = '';
        setBurningIdx(null);
        setUnderIdx(null);
        burningLockRef.current = false;
      }
    };

    requestAnimationFrame(frame);
  };

  useEffect(() => {
    if (hovered) return undefined;
    const cycleMs = 5200;
    const tick = 80;
    let elapsed = 0;

    const timer = setInterval(() => {
      if (burningLockRef.current) return;
      elapsed += tick;
      setProgress(Math.min(100, (elapsed / cycleMs) * 100));
      if (elapsed >= cycleMs) {
        elapsed = 0;
        startBurnSwap();
      }
    }, tick);

    return () => clearInterval(timer);
  });

  const jumpToTarget = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-series-section" id="hero">
      <div className="hero-stage-container">
        {/* Giant Condensed Name Behind Clear Photo + Glowing Ring + Burgundy Light Panel */}
        <div className="hero-centerpiece">
          <div className="hero-burgundy-panel" aria-hidden="true" />
          <h1 className="hero-giant-backdrop-name" aria-label={PROFILE.displayName}>
            {PROFILE.name}
          </h1>
          <div className="hero-glow-ring" aria-hidden="true" />

          <div className="hero-photo-stage">
            <img src={PROFILE.photo} alt={PROFILE.displayName} className="hero-clear-photo" />
          </div>

          <div className="hero-identity-caption">
            <span className="hic-role">{PROFILE.role}</span>
            <p className="hic-tag">{PROFILE.tagline}</p>
          </div>
        </div>

        {/* 4 Floating Glass Windows (About, Skills, Projects, Contact) Drifting Right -> Top-Left & Burning Away */}
        <div
          className="hero-burn-windows-column"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="hbw-deck">
            {HERO_WINDOWS.map((win, idx) => {
              const isBurning = burningIdx === idx;
              const isUnder = underIdx === idx;
              const isActive = activeIdx === idx && !isUnder;
              const cls = [
                'hbw-card',
                isActive ? 'is-active' : '',
                isUnder ? 'is-under' : '',
                isBurning ? 'is-burning' : ''
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={win.id}
                  type="button"
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={cls}
                  onClick={() => jumpToTarget(win.target)}
                  aria-label={`Jump to ${win.title}: ${win.headline}`}
                >
                  <div className="hbw-top">
                    <span className="hbw-kicker">{win.kicker}</span>
                    <span className="hbw-idx">{win.index} / 04</span>
                  </div>
                  <h2 className="hbw-title">{win.title}</h2>
                  <div className="hbw-headline">{win.headline}</div>
                  <p className="hbw-summary">{win.summary}</p>
                  <div className="hbw-footer">
                    <span>Click to enter {win.label || win.title.toLowerCase()} →</span>
                    {hovered && <span className="hbw-paused">PAUSED</span>}
                  </div>
                </button>
              );
            })}
            <canvas ref={canvasRef} className="hbw-burn-canvas" aria-hidden="true" />
          </div>

          <div className="hbw-tabs-row">
            {HERO_WINDOWS.map((win, idx) => (
              <button
                key={win.id}
                type="button"
                className={`hbw-tab-dot ${activeIdx === idx ? 'active' : ''}`}
                onClick={() => startBurnSwap(idx)}
              >
                <span>{win.title}</span>
                <i style={{ width: activeIdx === idx ? `${progress}%` : '0%' }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
