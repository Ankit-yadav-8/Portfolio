import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const TRANSITION_TITLES = {
  'silk-page': 'SILK PAGE UNFOLD',
  'glass-shutter': 'GLASS SHUTTER',
  'pond-ripple': 'LIQUID POND RIPPLE',
  'portal-zoom': '3D PORTAL ZOOM',
  'ink-reveal': 'INK REVEAL',
  'liquid-glass': 'LIQUID GLASS FLOW'
};

/**
 * Full-Viewport Optical Page Transition Curtain (~1.08s lush choreography)
 * Sweeps deliberately across the locked 100vh stage whenever chapters switch in place.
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
          { opacity: 1, duration: 0.28, ease: 'power2.out' },
          0
        ).to(veil, { opacity: 0, duration: 0.56, ease: 'power2.inOut' }, 0.44);
      }

      if (badge) {
        tl.fromTo(
          badge,
          { opacity: 0, y: 16, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' },
          0.04
        ).to(badge, { opacity: 0, y: -12, duration: 0.34, ease: 'power2.in' }, 0.68);
      }

      if (effect === 'glass-shutter') {
        const blades = root.querySelectorAll('.ptc-blade');
        tl.fromTo(
          blades,
          { scaleX: 0, rotateY: -78, opacity: 0 },
          { scaleX: 1, rotateY: 0, opacity: 0.94, duration: 0.36, stagger: 0.036, ease: 'power3.out' },
          0
        ).to(
          blades,
          { scaleX: 0, rotateY: 86, opacity: 0, duration: 0.48, stagger: 0.036, ease: 'power2.inOut' },
          0.42
        );
      } else if (effect === 'silk-page') {
        const sheets = root.querySelectorAll('.ptc-silk-sheet, .ptc-silk-trail');
        tl.fromTo(
          sheets,
          { xPercent: 112, yPercent: 52, rotate: -14, opacity: 0.98 },
          {
            xPercent: -120,
            yPercent: -60,
            rotate: 7,
            opacity: 0,
            duration: 1.05,
            stagger: 0.1,
            ease: 'power2.inOut'
          },
          0
        );
      } else if (effect === 'pond-ripple') {
        const rings = root.querySelectorAll('.ptc-ripple-ring');
        tl.fromTo(
          rings,
          { scale: 0.08, opacity: 0.96 },
          { scale: 2.6, opacity: 0, duration: 1.05, stagger: 0.11, ease: 'power2.out' },
          0
        );
      } else if (effect === 'portal-zoom') {
        const iris = root.querySelector('.ptc-portal-iris');
        const core = root.querySelector('.ptc-portal-core');
        if (iris) {
          tl.fromTo(
            iris,
            { scale: 0.18, opacity: 0.96, rotate: -16 },
            { scale: 2.65, opacity: 0, rotate: 24, duration: 1.02, ease: 'power3.out' },
            0
          );
        }
        if (core) {
          tl.fromTo(
            core,
            { scale: 0.1, opacity: 0.92 },
            { scale: 2.1, opacity: 0, duration: 0.86, ease: 'power2.out' },
            0.08
          );
        }
      } else if (effect === 'ink-reveal') {
        const blobs = root.querySelectorAll('.ptc-ink-blob');
        tl.fromTo(
          blobs,
          { scale: 0.14, opacity: 0.96 },
          { scale: 2.5, opacity: 0, duration: 1.04, stagger: 0.09, ease: 'power2.out' },
          0
        );
      } else {
        const wave = root.querySelector('.ptc-liquid-wave');
        if (wave) {
          tl.fromTo(
            wave,
            { yPercent: -115, opacity: 0.98 },
            { yPercent: 122, opacity: 0, duration: 1.04, ease: 'power2.inOut' },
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
