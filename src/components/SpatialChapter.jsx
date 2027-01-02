import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const EFFECT_LABELS = {
  'silk-page': 'SILK PAGE UNFOLD',
  'glass-shutter': 'GLASS SHUTTER OPEN',
  'pond-ripple': 'POND RIPPLE',
  'portal-zoom': '3D PORTAL ZOOM',
  'ink-reveal': 'INK REVEAL',
  'liquid-glass': 'LIQUID BUBBLES FLOW'
};

/**
 * In-Place Viewport Chapter Deck Panel
 * Instead of long vertical document scrolling, activates smoothly IN PLACE at 100vh
 * using one of 6 GSAP optical chapter opening effects.
 */
export default function SpatialChapter({
  id,
  chapterNum = '',
  effect = 'silk-page',
  isActive = false,
  direction = 1,
  children,
  className = ''
}) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    const stage = stageRef.current;
    const overlay = overlayRef.current;
    if (!sec || !stage || !isActive) return undefined;

    sec.scrollTop = 0;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const dir = direction >= 0 ? 1 : -1;
      let fromProps = { y: 36 * dir, opacity: 0, scale: 0.96 };
      let toProps = { y: 0, opacity: 1, scale: 1 };

      if (effect === 'silk-page') {
        fromProps = {
          y: 44 * dir,
          opacity: 0,
          rotateX: 10 * dir,
          rotateY: -5,
          skewY: 1.6 * dir,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 18%, 0% 42%)'
        };
        toProps = {
          y: 0,
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          skewY: 0,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
        };
      } else if (effect === 'glass-shutter') {
        fromProps = { y: 28 * dir, opacity: 0, rotateY: -8, scale: 0.95 };
        toProps = { y: 0, opacity: 1, rotateY: 0, scale: 1 };
      } else if (effect === 'pond-ripple') {
        fromProps = { scale: 0.9, opacity: 0, clipPath: 'circle(10% at 50% 42%)' };
        toProps = { scale: 1, opacity: 1, clipPath: 'circle(145% at 50% 42%)' };
      } else if (effect === 'portal-zoom') {
        fromProps = { scale: 0.78, opacity: 0, rotateX: 7 * dir };
        toProps = { scale: 1, opacity: 1, rotateX: 0 };
      } else if (effect === 'ink-reveal') {
        fromProps = { y: 26 * dir, opacity: 0, clipPath: 'ellipse(18% 12% at 50% 34%)' };
        toProps = { y: 0, opacity: 1, clipPath: 'ellipse(145% 145% at 50% 34%)' };
      } else if (effect === 'liquid-glass') {
        fromProps = { y: 42 * dir, opacity: 0, scale: 0.95, filter: 'blur(9px)' };
        toProps = { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' };
      }

      gsap.fromTo(stage, fromProps, {
        ...toProps,
        duration: 0.9,
        delay: 0.2,
        ease: 'power3.out'
      });

      if (overlay) {
        if (effect === 'glass-shutter') {
          const blades = overlay.querySelectorAll('.sc-shutter-blade');
          gsap.fromTo(
            blades,
            { scaleX: 1, rotateY: 0, opacity: 0.92 },
            { scaleX: 0, rotateY: 85, opacity: 0, duration: 0.85, delay: 0.14, stagger: 0.055, ease: 'power2.inOut' }
          );
        } else if (effect === 'silk-page' || effect === 'liquid-glass') {
          const sheen = overlay.querySelector('.sc-sweep-sheen');
          if (sheen) {
            gsap.fromTo(
              sheen,
              { yPercent: -40, opacity: 0.92 },
              { yPercent: 145, opacity: 0, duration: 0.96, delay: 0.14, ease: 'power2.inOut' }
            );
          }
        } else if (effect === 'pond-ripple' || effect === 'portal-zoom' || effect === 'ink-reveal') {
          const rings = overlay.querySelectorAll('.sc-burst-ring');
          gsap.fromTo(
            rings,
            { scale: 0.14, opacity: 0.94 },
            { scale: 2.4, opacity: 0, duration: 0.94, delay: 0.14, stagger: 0.09, ease: 'power2.out' }
          );
        }
      }

      const reveals = stage.querySelectorAll('.stagger-3d');
      if (reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { y: 24 * dir, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.075, duration: 0.68, delay: 0.28, ease: 'power2.out' }
        );
      }
    }, secRef);

    return () => ctx.revert();
  }, [isActive, direction, effect]);

  return (
    <section
      ref={secRef}
      className={`section-container spatial-chapter deck-page-panel effect-${effect} ${
        isActive ? 'is-active' : 'is-inactive'
      } ${className}`}
      id={id}
      data-transition-effect={effect}
      aria-hidden={!isActive}
    >
      <div ref={overlayRef} className="sc-effect-overlay" aria-hidden="true">
        <span className="sc-effect-tag">
          {chapterNum ? `CH ${chapterNum} • ` : ''}
          {EFFECT_LABELS[effect]}
        </span>

        {effect === 'glass-shutter' && (
          <div className="sc-shutter-grid">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="sc-shutter-blade" />
            ))}
          </div>
        )}

        {(effect === 'silk-page' || effect === 'liquid-glass') && (
          <div className={`sc-sweep-sheen ${effect}`} />
        )}

        {(effect === 'pond-ripple' || effect === 'portal-zoom' || effect === 'ink-reveal') && (
          <div className={`sc-burst-wrap ${effect}`}>
            <div className="sc-burst-ring r1" />
            <div className="sc-burst-ring r2" />
            <div className="sc-burst-ring r3" />
          </div>
        )}
      </div>

      <div ref={stageRef} className="chapter-embedded-stage">
        {children}
      </div>
    </section>
  );
}
