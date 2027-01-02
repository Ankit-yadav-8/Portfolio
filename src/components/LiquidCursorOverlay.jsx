import React, { useEffect, useRef } from 'react';

const LIQUID_TARGET_SELECTOR = [
  '.btn-cinematic-primary',
  '.btn-cinematic-glass',
  '.btn-primary-glow',
  '.hw-ctrl-btn',
  '.filter-tab',
  '.rnav-link',
  '.mobile-nav-item',
  '.tc-chip',
  '.tc-run-btn',
  '.su-node-pill',
  '.lbc-external-pill',
  '.chamber-close-btn',
  '.dph-btn',
  '.luxury-book-trigger',
  '.lb-front-cover',
  '.skill-card',
  '.honor-card',
  '.grand-spotlight-card',
  '.podium-rank-card',
  '.pms-card',
  '.timeline-row',
  '.direct-link-card',
  '.contact-form-card',
  '.about-story-card',
  '.edu-card',
  '.terminal-cli-window',
  '.resume-sheet'
].join(', ');

/**
 * Refined Light-Theme Liquid Silk & Floating Bubbles Cursor + Interactive Surface Pool
 * - Precision burgundy cursor dot + lag-damped translucent pearl glass ring
 * - Buoyant 3D-shaded translucent liquid bubbles drifting gently off fast movement & clicks
 * - Subtle inside-button / inside-card liquid specular pool (`--lx`, `--ly`) + click ripple ring
 */
export default function LiquidCursorOverlay({ reducedMotion = false, disabled = false }) {
  const canvasRef = useRef(null);
  const off = reducedMotion || disabled;

  useEffect(() => {
    if (off) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const trail = Array.from({ length: 12 }, () => ({
      x: width * 0.5,
      y: height * 0.5
    }));
    const bubbles = [];
    const ripples = [];

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      ringX: width * 0.5,
      ringY: height * 0.5,
      ringR: 16,
      targetRingR: 16,
      active: false,
      speed: 0,
      hoveringTarget: false
    };

    let lastBubbleAt = 0;
    let activeHoverEl = null;

    const spawnBubble = (x, y, vx = 0, vy = 0, sizeScale = 1) => {
      bubbles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 12,
        vx: vx * 0.06 + (Math.random() - 0.5) * 0.5,
        vy: -0.45 - Math.random() * 0.75 + vy * 0.04,
        r: (3.2 + Math.random() * 6.0) * sizeScale,
        alpha: 0.68,
        rose: Math.random() > 0.55,
        wobblePhase: Math.random() * Math.PI * 2
      });
      if (bubbles.length > 14) bubbles.shift();
    };

    const spawnRipple = (x, y, maxR = 76) => {
      ripples.push({
        x,
        y,
        r: 6,
        maxR,
        alpha: 0.55
      });
      if (ripples.length > 10) ripples.shift();
    };

    const updateTargetCoords = (target, clientX, clientY) => {
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      const py = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
      target.style.setProperty('--lx', `${px.toFixed(1)}%`);
      target.style.setProperty('--ly', `${py.toFixed(1)}%`);
    };

    const clearHoverTarget = () => {
      if (activeHoverEl) {
        activeHoverEl.classList.remove('is-liquid-hover');
        activeHoverEl = null;
      }
      pointer.hoveringTarget = false;
      pointer.targetRingR = 16;
    };

    const disturbWaterWord = (target) => {
      const matchedWord =
        target && target.closest ? target.closest('.water-word, .water-char') : null;
      if (matchedWord && !matchedWord.classList.contains('is-water-disturbed')) {
        matchedWord.classList.add('is-water-disturbed');
        const wRect = matchedWord.getBoundingClientRect();
        spawnRipple(wRect.left + wRect.width * 0.5, wRect.top + wRect.height * 0.5, 42);
        setTimeout(() => {
          if (matchedWord) matchedWord.classList.remove('is-water-disturbed');
        }, 650);
      }
    };

    const onMouseMove = (e) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.speed = Math.hypot(dx, dy);
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      disturbWaterWord(e.target);

      const matched = e.target && e.target.closest ? e.target.closest(LIQUID_TARGET_SELECTOR) : null;
      if (matched !== activeHoverEl) {
        clearHoverTarget();
        if (matched) {
          activeHoverEl = matched;
          activeHoverEl.classList.add('is-liquid-hover');
          pointer.hoveringTarget = true;
          pointer.targetRingR = 23;
          spawnBubble(e.clientX, e.clientY, 0, -1, 0.9);
        }
      }
      if (activeHoverEl) {
        updateTargetCoords(activeHoverEl, e.clientX, e.clientY);
      }

      const now = performance.now();
      if (pointer.speed > 10 && now - lastBubbleAt > 68) {
        lastBubbleAt = now;
        spawnBubble(e.clientX, e.clientY, dx, dy, pointer.speed > 28 ? 1.15 : 0.85);
      }
    };

    const onPointerDown = (e) => {
      spawnRipple(e.clientX, e.clientY, 82);
      for (let i = 0; i < 4; i++) {
        spawnBubble(e.clientX, e.clientY, (Math.random() - 0.5) * 6, -2, 1.05);
      }

      disturbWaterWord(e.target);

      const matched = e.target && e.target.closest ? e.target.closest(LIQUID_TARGET_SELECTOR) : null;
      if (matched) {
        updateTargetCoords(matched, e.clientX, e.clientY);
        matched.classList.remove('is-liquid-burst');
        void matched.offsetWidth;
        matched.classList.add('is-liquid-burst');
        setTimeout(() => {
          if (matched) matched.classList.remove('is-liquid-burst');
        }, 560);
      }
    };

    const onMouseLeave = () => {
      pointer.active = false;
      clearHoverTarget();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let frameId = 0;

    const render = () => {
      frameId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);
      const t = performance.now() * 0.003;

      // Update precision silk trail points cleanly
      trail[0].x += (pointer.x - trail[0].x) * 0.45;
      trail[0].y += (pointer.y - trail[0].y) * 0.45;
      for (let i = 1; i < trail.length; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.36;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.36;
      }

      pointer.ringX += (pointer.x - pointer.ringX) * 0.18;
      pointer.ringY += (pointer.y - pointer.ringY) * 0.18;
      pointer.ringR += (pointer.targetRingR - pointer.ringR) * 0.16;

      if (pointer.active) {
        // Subtle fine silk filament hairline trailing smoothly
        if (pointer.speed > 2) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(trail[0].x, trail[0].y);
          for (let i = 1; i < trail.length - 1; i++) {
            const xc = (trail[i].x + trail[i + 1].x) * 0.5;
            const yc = (trail[i].y + trail[i + 1].y) * 0.5;
            ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
          }
          ctx.strokeStyle = `rgba(196, 30, 74, ${Math.min(0.42, 0.14 + pointer.speed * 0.012)})`;
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        }

        // Translucent Rose-Pearl Refractive Water Lens Halo around cursor (clearly visible on ALL light pages)
        ctx.save();
        const halo = ctx.createRadialGradient(
          pointer.ringX - pointer.ringR * 0.28,
          pointer.ringY - pointer.ringR * 0.28,
          1,
          pointer.ringX,
          pointer.ringY,
          pointer.ringR
        );
        halo.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
        halo.addColorStop(0.55, 'rgba(196, 30, 74, 0.16)');
        halo.addColorStop(1, 'rgba(142, 18, 51, 0.08)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.ringX, pointer.ringY, pointer.ringR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pointer.hoveringTarget
          ? 'rgba(196, 30, 74, 0.76)'
          : 'rgba(142, 18, 51, 0.45)';
        ctx.lineWidth = pointer.hoveringTarget ? 1.8 : 1.25;
        ctx.stroke();

        // Outer soft meniscus ring when hovering cards/buttons/text
        if (pointer.hoveringTarget) {
          ctx.beginPath();
          ctx.arc(pointer.ringX, pointer.ringY, pointer.ringR + 7, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(196, 30, 74, 0.24)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Precision center burgundy drop dot
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = '#9e1238';
        ctx.fill();
        ctx.restore();
      }

      // Draw buoyant translucent liquid glass bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.x += b.vx + Math.sin(t + b.wobblePhase) * 0.25;
        b.y += b.vy;
        b.alpha *= 0.962;
        if (b.alpha <= 0.04 || b.y < -30) {
          bubbles.splice(i, 1);
          continue;
        }

        ctx.save();
        const grad = ctx.createRadialGradient(
          b.x - b.r * 0.32,
          b.y - b.r * 0.32,
          b.r * 0.08,
          b.x,
          b.y,
          b.r
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.85 * b.alpha})`);
        grad.addColorStop(
          0.55,
          b.rose ? `rgba(236, 175, 195, ${0.24 * b.alpha})` : `rgba(255, 245, 238, ${0.2 * b.alpha})`
        );
        grad.addColorStop(1, `rgba(142, 18, 51, ${0.38 * b.alpha})`);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = b.rose
          ? `rgba(196, 30, 74, ${0.42 * b.alpha})`
          : `rgba(255, 255, 255, ${0.75 * b.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Crisp specular bubble glint
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.34, b.y - b.r * 0.34, Math.max(1, b.r * 0.22), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * b.alpha})`;
        ctx.fill();
        ctx.restore();
      }

      // Draw crisp water ripple rings on click
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 0.08 + 1.2;
        rp.alpha *= 0.92;
        if (rp.alpha <= 0.02 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(142, 18, 51, ${rp.alpha * 0.52})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      pointer.speed *= 0.82;
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      clearHoverTarget();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [off]);

  if (off) return null;

  return <canvas ref={canvasRef} className="liquid-cursor-canvas" aria-hidden="true" />;
}
