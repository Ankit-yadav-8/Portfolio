import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const TRANSITION_TITLES = {
  'glass-shutter': 'GLASS SHUTTER',
  'silk-page': 'SILK PAGE UNFOLD',
  'pond-ripple': 'POND RIPPLE',
  'portal-zoom': '3D PORTAL ZOOM',
  'ink-reveal': 'INK REVEAL',
  'liquid-glass': 'LIQUID GLASS FLOW'
};

/**
 * Full-Viewport Page Transition Curtain
 * Non-blocking (pointer-events: none) GSAP-animated transition layer triggered on
 * chapter scroll crossings and navigation switches.
 */
export default function PageTransitionCurtain({
  transitionState,
  reducedMotion = false
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion || !transitionState || !transitionState.tick) return undefined;

    const { effect, label, tick } = transitionState;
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
        ).to(veil, { opacity: 0, duration: 0.44, ease: 'power2.inOut' }, 0.22);
      }

      if (badge) {
        tl.fromTo(
          badge,
          { opacity: 0, y: 14, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power3.out' },
          0.03
        ).to(badge, { opacity: 0, y: -12, duration: 0.26, ease: 'power2.in' }, 0.42);
      }

      if (effect === 'glass-shutter') {
        const blades = root.querySelectorAll('.ptc-blade');
        tl.fromTo(
          blades,
          { scaleX: 0, rotateY: -78, opacity: 0 },
          { scaleX: 1, rotateY: 0, opacity: 0.95, duration: 0.22, stagger: 0.025, ease: 'power3.out' },
          0
        ).to(
          blades,
          { scaleX: 0, rotateY: 86, opacity: 0, duration: 0.34, stagger: 0.025, ease: 'power2.inOut' },
          0.25
        );
      } else if (effect === 'silk-page') {
        const sheet = root.querySelector('.ptc-silk-sheet');
        if (sheet) {
          tl.fromTo(
            sheet,
            { xPercent: 105, yPercent: 55, rotate: -14, opacity: 0.95 },
            { xPercent: -115, yPercent: -65, rotate: 6, opacity: 0.05, duration: 0.68, ease: 'power2.inOut' },
            0
          );
        }
      } else if (effect === 'pond-ripple') {
        const rings = root.querySelectorAll('.ptc-ripple-ring');
        tl.fromTo(
          rings,
          { scale: 0.08, opacity: 0.95 },
          { scale: 2.5, opacity: 0, duration: 0.72, stagger: 0.08, ease: 'power2.out' },
          0
        );
      } else if (effect === 'portal-zoom') {
        const iris = root.querySelector('.ptc-portal-iris');
        const core = root.querySelector('.ptc-portal-core');
        if (iris) {
          tl.fromTo(
            iris,
            { scale: 0.18, opacity: 0.95, rotate: -18 },
            { scale: 2.5, opacity: 0, rotate: 24, duration: 0.68, ease: 'power3.out' },
            0
          );
        }
        if (core) {
          tl.fromTo(
            core,
            { scale: 0.1, opacity: 0.9 },
            { scale: 1.9, opacity: 0, duration: 0.56, ease: 'power2.out' },
            0.04
          );
        }
      } else if (effect === 'ink-reveal') {
        const blobs = root.querySelectorAll('.ptc-ink-blob');
        tl.fromTo(
          blobs,
          { scale: 0.15, opacity: 0.95 },
          { scale: 2.35, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power2.out' },
          0
        );
      } else {
        // liquid-glass default sweep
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

      if (label && badge) {
        badge.setAttribute('data-active-label', label);
      }
    }, rootRef);

    return () => ctx.revert();
  }, [transitionState, reducedMotion]);

  if (reducedMotion) return null;

  const activeEffect = transitionState?.effect || 'liquid-glass';
  const chapterLabel = transitionState?.label || '';
  const effectTitle = TRANSITION_TITLES[activeEffect] || 'LIQUID GLASS FLOW';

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

      {activeEffect === 'silk-page' && <div className="ptc-silk-sheet" />}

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
