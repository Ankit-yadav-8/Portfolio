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
  '.luxury-book-trigger',
  '.lb-front-cover',
  '.skill-card',
  '.honor-card',
  '.grand-spotlight-card',
  '.timeline-row',
  '.direct-link-card',
  '.edu-card',
  '.terminal-cli-window'
].join(', ');

const CARD_SCROLL_SELECTOR = [
  '.luxury-book-slot',
  '.skill-card',
  '.honor-card',
  '.grand-spotlight-card',
  '.timeline-row',
  '.edu-card',
  '.terminal-cli-window'
].join(', ');

/**
 * Interactive Fluid Cursor, Inside-Element Liquid Pool & Scroll-Wave Overlay
 * - Renders multi-strand Ice Silver & Burgundy silk ribbons + drifting droplets + scroll wakes
 * - Morphs magnetic cursor halo when hovering interactive buttons & cards
 * - Drives internal CSS liquid refraction (`--lx`, `--ly`, `.is-liquid-hover`, `.is-liquid-burst`)
 *   and scroll-velocity wave sheen (`--scroll-wave`) across cards during scrolling
 */
export default function LiquidCursorOverlay({ reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;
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

    // Fluid chain nodes + expanding pond ripples + flowing droplets
    const trail = Array.from({ length: 22 }, () => ({
      x: width * 0.5,
      y: height * 0.5,
      vx: 0,
      vy: 0
    }));
    const ripples = [];
    const droplets = [];
    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      active: false,
      speed: 0,
      hoveringTarget: false
    };

    let lastRippleAt = 0;
    let lastScrollY = window.scrollY;
    let scrollEnergy = 0;
    let scrollRafPending = false;
    let activeHoverEl = null;

    const spawnRipple = (x, y, maxR = 115, intensity = 1) => {
      ripples.push({
        x,
        y,
        r: 8,
        maxR,
        alpha: 0.58 * intensity,
        lineWidth: 2.4 * intensity
      });
      if (ripples.length > 22) ripples.shift();
    };

    const spawnDroplets = (x, y, vx, vy, count = 2) => {
      for (let i = 0; i < count; i++) {
        droplets.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: vx * 0.16 + (Math.random() - 0.5) * 1.4,
          vy: vy * 0.16 + (Math.random() - 0.5) * 1.4,
          r: 1.8 + Math.random() * 2.8,
          alpha: 0.72,
          burgundy: i % 2 === 0
        });
      }
      if (droplets.length > 48) droplets.splice(0, droplets.length - 48);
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
    };

    const onMouseMove = (e) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.speed = Math.hypot(dx, dy);
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      // Track inside-button / inside-card liquid coordinates
      const matched = e.target && e.target.closest ? e.target.closest(LIQUID_TARGET_SELECTOR) : null;
      if (matched !== activeHoverEl) {
        clearHoverTarget();
        if (matched) {
          activeHoverEl = matched;
          activeHoverEl.classList.add('is-liquid-hover');
          pointer.hoveringTarget = true;
          spawnRipple(e.clientX, e.clientY, 85, 0.8);
        }
      }
      if (activeHoverEl) {
        updateTargetCoords(activeHoverEl, e.clientX, e.clientY);
      }

      const now = performance.now();
      if (pointer.speed > 18) {
        spawnDroplets(e.clientX, e.clientY, dx, dy, pointer.speed > 36 ? 3 : 1);
      }
      if (pointer.speed > 24 && now - lastRippleAt > 130) {
        lastRippleAt = now;
        spawnRipple(e.clientX, e.clientY, 70 + Math.min(95, pointer.speed), 0.78);
      }
    };

    const onPointerDown = (e) => {
      spawnRipple(e.clientX, e.clientY, 165, 1.2);
      spawnRipple(e.clientX, e.clientY, 105, 0.9);
      spawnDroplets(e.clientX, e.clientY, 0, 0, 5);

      const matched = e.target && e.target.closest ? e.target.closest(LIQUID_TARGET_SELECTOR) : null;
      if (matched) {
        updateTargetCoords(matched, e.clientX, e.clientY);
        matched.classList.remove('is-liquid-burst');
        // Force animation restart for internal click ripple
        void matched.offsetWidth;
        matched.classList.add('is-liquid-burst');
        setTimeout(() => {
          if (matched) matched.classList.remove('is-liquid-burst');
        }, 620);
      }
    };

    const onMouseLeave = () => {
      pointer.active = false;
      clearHoverTarget();
    };

    const updateCardsDuringScroll = () => {
      scrollRafPending = false;
      const vh = window.innerHeight || 800;
      const cards = document.querySelectorAll(CARD_SCROLL_SELECTOR);
      cards.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -40 || rect.top > vh + 40) return;
        const progress = Math.max(0, Math.min(1, 1 - rect.top / vh));
        const wavePct = Math.round(progress * 125);
        el.style.setProperty('--scroll-wave', `${wavePct}%`);
      });
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollEnergy = Math.min(1, scrollEnergy + Math.min(0.45, Math.abs(dy) / 140));

      const now = performance.now();
      if (now - lastRippleAt > 210) {
        lastRippleAt = now;
        spawnRipple(
          width * (0.22 + Math.random() * 0.56),
          height * (0.28 + Math.random() * 0.44),
          140,
          0.65
        );
      }

      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(updateCardsDuringScroll);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    let frameId = 0;

    const render = () => {
      frameId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // Update viscous fluid spring trail
      let targetX = pointer.x;
      let targetY = pointer.y;
      for (let i = 0; i < trail.length; i++) {
        const node = trail[i];
        const stiffness = i === 0 ? 0.34 : 0.44;
        const damping = 0.61;
        node.vx = (node.vx + (targetX - node.x) * stiffness) * damping;
        node.vy = (node.vy + (targetY - node.y) * stiffness) * damping;
        node.x += node.vx;
        node.y += node.vy;
        targetX = node.x;
        targetY = node.y;
      }

      // Vertical scroll liquid current wakes along left & right edges during scrolling
      if (scrollEnergy > 0.02) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const lanes = [width * 0.08, width * 0.9];
        const t = performance.now() * 0.004;
        lanes.forEach((lx, idx) => {
          ctx.beginPath();
          for (let y = 0; y <= height; y += 28) {
            const xOff = Math.sin(y * 0.012 + t * (idx === 0 ? 1 : -1)) * (14 * scrollEnergy);
            if (y === 0) ctx.moveTo(lx + xOff, y);
            else ctx.lineTo(lx + xOff, y);
          }
          ctx.strokeStyle =
            idx === 0
              ? `rgba(217, 225, 232, ${0.18 * scrollEnergy})`
              : `rgba(216, 43, 82, ${0.24 * scrollEnergy})`;
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          ctx.stroke();
        });
        ctx.restore();
      }

      if (pointer.active) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        // Soft liquid cursor halo (stronger meniscus glow on hovered buttons/cards)
        const haloRadius = pointer.hoveringTarget ? 148 : 124;
        const aura = ctx.createRadialGradient(
          trail[0].x,
          trail[0].y,
          2,
          trail[0].x,
          trail[0].y,
          haloRadius
        );
        aura.addColorStop(0, pointer.hoveringTarget ? 'rgba(217, 225, 232, 0.24)' : 'rgba(217, 225, 232, 0.17)');
        aura.addColorStop(0.42, pointer.hoveringTarget ? 'rgba(216, 43, 82, 0.2)' : 'rgba(216, 43, 82, 0.12)');
        aura.addColorStop(1, 'rgba(138, 12, 36, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(trail[0].x, trail[0].y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Magnetic meniscus ring when locked onto buttons or cards
        if (pointer.hoveringTarget) {
          ctx.beginPath();
          ctx.arc(trail[0].x, trail[0].y, 22, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(217, 225, 232, 0.45)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Flowing dual silk fluid ribbons along cursor path
        const boost = Math.min(8, pointer.speed * 0.14);
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          ctx.moveTo(trail[0].x, trail[0].y);
          for (let i = 1; i < trail.length - 1; i++) {
            const xc = (trail[i].x + trail[i + 1].x) * 0.5;
            const yc = (trail[i].y + trail[i + 1].y) * 0.5;
            ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
          }
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          if (pass === 0) {
            ctx.strokeStyle = 'rgba(216, 43, 82, 0.28)';
            ctx.lineWidth = 20 + boost;
            ctx.shadowBlur = 24;
            ctx.shadowColor = 'rgba(184, 20, 54, 0.55)';
          } else {
            ctx.strokeStyle = 'rgba(217, 225, 232, 0.4)';
            ctx.lineWidth = 4.5 + boost * 0.25;
            ctx.shadowBlur = 14;
            ctx.shadowColor = 'rgba(217, 225, 232, 0.6)';
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw trailing fluid micro-droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const dp = droplets[i];
        dp.x += dp.vx;
        dp.y += dp.vy;
        dp.alpha *= 0.93;
        dp.r *= 0.97;
        if (dp.alpha <= 0.04 || dp.r <= 0.35) {
          droplets.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(dp.x, dp.y, dp.r, 0, Math.PI * 2);
        ctx.fillStyle = dp.burgundy
          ? `rgba(216, 43, 82, ${dp.alpha})`
          : `rgba(217, 225, 232, ${dp.alpha})`;
        ctx.fill();
      }

      // Draw expanding concentric Pond Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 0.065 + 1.35;
        rp.alpha *= 0.935;
        if (rp.alpha <= 0.015 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217, 225, 232, ${rp.alpha * 0.72})`;
        ctx.lineWidth = rp.lineWidth;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.76, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(216, 43, 82, ${rp.alpha * 0.5})`;
        ctx.lineWidth = Math.max(0.8, rp.lineWidth * 0.72);
        ctx.stroke();
        ctx.restore();
      }

      pointer.speed *= 0.85;
      scrollEnergy *= 0.92;
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      clearHoverTarget();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="liquid-cursor-canvas" aria-hidden="true" />;
}
