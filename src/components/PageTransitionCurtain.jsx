import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const TRANSITION_TITLES = {
  'silk-page': 'SILK PAGE UNFOLD',
  'glass-shutter': 'GLASS SHUTTER',
  'pond-ripple': 'LIQUID POND RIPPLE',
  'portal-zoom': '3D PORTAL ZOOM',
  'ink-reveal': 'INK REVEAL',
  'liquid-glass': 'LIQUID BUBBLES FLOW'
};

/**
 * Full-Viewport Optical Page Transition Curtain
 * Sweeps cleanly across the locked 100vh stage whenever chapters switch in place.
 */
export default function PageTransitionCurtain({
  transitionState,
  reducedMotion = false
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion || !transitionState || !transitionState.tick) return undefined;

    const { effect, tick } = transitionState;
    if (!tick) return undefined;

    const ctx = gsap.context(() => {
      const badge = root.querySelector('.ptc-badge');
      const veil = root.querySelector('.ptc-backdrop');

      gsap.killTweensOf([root, badge, veil]);
      gsap.set(root, { autoAlpha: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(root, { autoAlpha: 0 });
        }
      });

      if (veil) {
        tl.fromTo(
          veil,
          { opacity: 0 },
          { opacity: 1, duration: 0.16, ease: 'power2.out' },
          0
        ).to(veil, { opacity: 0, duration: 0.42, ease: 'power2.inOut' }, 0.22);
      }

      if (badge) {
        tl.fromTo(
          badge,
          { opacity: 0, y: 12, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power3.out' },
          0.02
        ).to(badge, { opacity: 0, y: -10, duration: 0.26, ease: 'power2.in' }, 0.44);
      }

      if (effect === 'glass-shutter') {
        const blades = root.querySelectorAll('.ptc-blade');
        tl.fromTo(
          blades,
          { scaleX: 0, rotateY: -72, opacity: 0 },
          { scaleX: 1, rotateY: 0, opacity: 0.92, duration: 0.22, stagger: 0.024, ease: 'power3.out' },
          0
        ).to(
          blades,
          { scaleX: 0, rotateY: 82, opacity: 0, duration: 0.34, stagger: 0.024, ease: 'power2.inOut' },
          0.25
        );
      } else if (effect === 'silk-page') {
        const sheets = root.querySelectorAll('.ptc-silk-sheet, .ptc-silk-trail');
        tl.fromTo(
          sheets,
          { xPercent: 105, yPercent: 45, rotate: -12, opacity: 0.96 },
          {
            xPercent: -115,
            yPercent: -55,
            rotate: 6,
            opacity: 0,
            duration: 0.68,
            stagger: 0.06,
            ease: 'power2.inOut'
          },
          0
        );
      } else if (effect === 'pond-ripple') {
        const rings = root.querySelectorAll('.ptc-ripple-ring');
        tl.fromTo(
          rings,
          { scale: 0.08, opacity: 0.95 },
          { scale: 2.5, opacity: 0, duration: 0.72, stagger: 0.07, ease: 'power2.out' },
          0
        );
      } else if (effect === 'portal-zoom') {
        const iris = root.querySelector('.ptc-portal-iris');
        const core = root.querySelector('.ptc-portal-core');
        if (iris) {
          tl.fromTo(
            iris,
            { scale: 0.2, opacity: 0.95, rotate: -14 },
            { scale: 2.5, opacity: 0, rotate: 20, duration: 0.68, ease: 'power3.out' },
            0
          );
        }
        if (core) {
          tl.fromTo(
            core,
            { scale: 0.12, opacity: 0.9 },
            { scale: 1.9, opacity: 0, duration: 0.56, ease: 'power2.out' },
            0.04
          );
        }
      } else if (effect === 'ink-reveal') {
        const blobs = root.querySelectorAll('.ptc-ink-blob');
        tl.fromTo(
          blobs,
          { scale: 0.15, opacity: 0.94 },
          { scale: 2.35, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power2.out' },
          0
        );
      } else {
        const wave = root.querySelector('.ptc-liquid-wave');
        if (wave) {
          tl.fromTo(
            wave,
            { yPercent: -115, opacity: 0.95 },
            { yPercent: 120, opacity: 0, duration: 0.68, ease: 'power2.inOut' },
            0
          );
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [transitionState, reducedMotion]);

  if (reducedMotion) return null;

  const activeEffect = transitionState?.effect || 'silk-page';
  const chapterLabel = transitionState?.label || '';
  const effectTitle = TRANSITION_TITLES[activeEffect] || 'SILK PAGE UNFOLD';

  return (
    <div
      ref={rootRef}
      className={`page-transition-curtain mode-${activeEffect}`}
      aria-hidden="true"
    >
      <div className="ptc-backdrop" />

      {activeEffect === 'glass-shutter' && (
        <div className="ptc-shutters">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="ptc-blade" />
          ))}
        </div>
      )}

      {activeEffect === 'silk-page' && (
        <>
          <div className="ptc-silk-sheet" />
          <div className="ptc-silk-trail" />
        </>
      )}

      {activeEffect === 'pond-ripple' && (
        <div className="ptc-center-stage">
          <div className="ptc-ripple-ring r1" />
          <div className="ptc-ripple-ring r2" />
          <div className="ptc-ripple-ring r3" />
          <div className="ptc-ripple-ring r4" />
        </div>
      )}

      {activeEffect === 'portal-zoom' && (
        <div className="ptc-center-stage">
          <div className="ptc-portal-iris" />
          <div className="ptc-portal-core" />
        </div>
      )}

      {activeEffect === 'ink-reveal' && (
        <div className="ptc-center-stage">
          <div className="ptc-ink-blob b1" />
          <div className="ptc-ink-blob b2" />
          <div className="ptc-ink-blob b3" />
        </div>
      )}

      {activeEffect === 'liquid-glass' && <div className="ptc-liquid-wave" />}

      <div className="ptc-badge">
        <span className="ptc-badge-dot" />
        <span className="ptc-badge-text">
          {chapterLabel ? `${chapterLabel} • ${effectTitle}` : effectTitle}
        </span>
      </div>
    </div>
  );
}
