import React, { useEffect, useRef } from 'react';

/**
 * Interactive Fluid Cursor & Pond Ripple Overlay
 * Renders viscous Ice-Silver & Deep Burgundy liquid silk ribbons that flow smoothly
 * behind cursor movement, plus expanding liquid-glass pond ripples on fast sweeps & clicks.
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

    // Fluid chain nodes + expanding pond ripples
    const trail = Array.from({ length: 18 }, () => ({
      x: width * 0.5,
      y: height * 0.5,
      vx: 0,
      vy: 0
    }));
    const ripples = [];
    const pointer = { x: width * 0.5, y: height * 0.5, active: false, speed: 0 };
    let lastRippleAt = 0;

    const spawnRipple = (x, y, maxR = 110, intensity = 1) => {
      ripples.push({
        x,
        y,
        r: 6,
        maxR,
        alpha: 0.48 * intensity,
        lineWidth: 2.2 * intensity
      });
      if (ripples.length > 18) ripples.shift();
    };

    const onMouseMove = (e) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.speed = Math.hypot(dx, dy);
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const now = performance.now();
      if (pointer.speed > 26 && now - lastRippleAt > 140) {
        lastRippleAt = now;
        spawnRipple(e.clientX, e.clientY, 65 + Math.min(85, pointer.speed), 0.72);
      }
    };

    const onClick = (e) => {
      spawnRipple(e.clientX, e.clientY, 150, 1.15);
      spawnRipple(e.clientX, e.clientY, 95, 0.85);
    };

    const onScroll = () => {
      const now = performance.now();
      if (now - lastRippleAt > 260) {
        lastRippleAt = now;
        spawnRipple(
          width * (0.3 + Math.random() * 0.4),
          height * (0.35 + Math.random() * 0.3),
          120,
          0.55
        );
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onClick, { passive: true });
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
        const stiffness = i === 0 ? 0.32 : 0.42;
        const damping = 0.62;
        node.vx = (node.vx + (targetX - node.x) * stiffness) * damping;
        node.vy = (node.vy + (targetY - node.y) * stiffness) * damping;
        node.x += node.vx;
        node.y += node.vy;
        targetX = node.x;
        targetY = node.y;
      }

      if (pointer.active) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        // Soft liquid cursor halo (Ice Silver core -> Burgundy outer sheen)
        const aura = ctx.createRadialGradient(
          trail[0].x,
          trail[0].y,
          2,
          trail[0].x,
          trail[0].y,
          125
        );
        aura.addColorStop(0, 'rgba(217, 225, 232, 0.16)');
        aura.addColorStop(0.45, 'rgba(216, 43, 82, 0.12)');
        aura.addColorStop(1, 'rgba(138, 12, 36, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(trail[0].x, trail[0].y, 125, 0, Math.PI * 2);
        ctx.fill();

        // Flowing dual silk fluid ribbons along cursor path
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
            ctx.strokeStyle = 'rgba(216, 43, 82, 0.24)';
            ctx.lineWidth = 22;
            ctx.shadowBlur = 24;
            ctx.shadowColor = 'rgba(184, 20, 54, 0.5)';
          } else {
            ctx.strokeStyle = 'rgba(217, 225, 232, 0.34)';
            ctx.lineWidth = 5;
            ctx.shadowBlur = 14;
            ctx.shadowColor = 'rgba(217, 225, 232, 0.55)';
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw expanding concentric Pond Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 0.06 + 1.2;
        rp.alpha *= 0.94;
        if (rp.alpha <= 0.015 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217, 225, 232, ${rp.alpha * 0.65})`;
        ctx.lineWidth = rp.lineWidth;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.78, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(216, 43, 82, ${rp.alpha * 0.45})`;
        ctx.lineWidth = Math.max(0.8, rp.lineWidth * 0.7);
        ctx.stroke();
        ctx.restore();
      }

      pointer.speed *= 0.85;
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="liquid-cursor-canvas" aria-hidden="true" />;
}
