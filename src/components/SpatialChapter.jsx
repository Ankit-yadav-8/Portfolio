import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EFFECT_LABELS = {
  'glass-shutter': 'GLASS SHUTTER OPEN',
  'silk-page': 'SILK PAGE UNFOLD',
  'pond-ripple': 'POND RIPPLE EXPANSION',
  'portal-zoom': '3D PORTAL ZOOM',
  'ink-reveal': 'INK REVEAL DISSOLVE',
  'liquid-glass': 'LIQUID GLASS WAVE'
};

/**
 * Scroll-Driven Spatial Chapter Reveal
 * Supports 6 optical & 3D GSAP ScrollTrigger transitions:
 * glass-shutter | silk-page | pond-ripple | portal-zoom | ink-reveal | liquid-glass
 */
export default function SpatialChapter({
  id,
  chapterNum = '',
  effect = 'liquid-glass',
  onEnterChapter,
  children,
  className = ''
}) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const overlayRef = useRef(null);
  const enterCbRef = useRef(onEnterChapter);
  enterCbRef.current = onEnterChapter;
  const [inChamber, setInChamber] = useState(false);

  useEffect(() => {
    const sec = secRef.current;
    const stage = stageRef.current;
    const overlay = overlayRef.current;
    if (!sec || !stage) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setInChamber(true);
      return undefined;
    }

    const notifyEnter = () => {
      setInChamber(true);
      if (enterCbRef.current) {
        enterCbRef.current(id, effect, chapterNum);
      }
    };

    const ctx = gsap.context(() => {
      // Configure vivid, unmistakable 3D entry transform & clip-path per transition mode
      let fromProps = { y: 64, opacity: 0.08, scale: 0.92, rotateX: 7 };
      let toProps = { y: 0, opacity: 1, scale: 1, rotateX: 0 };

      if (effect === 'glass-shutter') {
        fromProps = { y: 48, opacity: 0.06, rotateY: -9, scale: 0.93 };
        toProps = { y: 0, opacity: 1, rotateY: 0, scale: 1 };
      } else if (effect === 'silk-page') {
        fromProps = {
          y: 68,
          opacity: 0.08,
          rotateX: 15,
          rotateY: -8,
          skewY: 2.2,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 12%, 0% 36%)'
        };
        toProps = {
          y: 0,
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          skewY: 0,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
        };
      } else if (effect === 'pond-ripple') {
        fromProps = {
          scale: 0.88,
          opacity: 0.08,
          clipPath: 'circle(8% at 50% 16%)'
        };
        toProps = {
          scale: 1,
          opacity: 1,
          clipPath: 'circle(155% at 50% 16%)'
        };
      } else if (effect === 'portal-zoom') {
        fromProps = {
          scale: 0.72,
          z: -320,
          opacity: 0.05,
          rotateX: 9
        };
        toProps = {
          scale: 1,
          z: 0,
          opacity: 1,
          rotateX: 0
        };
      } else if (effect === 'ink-reveal') {
        fromProps = {
          y: 42,
          opacity: 0.06,
          clipPath: 'ellipse(16% 10% at 50% 22%)'
        };
        toProps = {
          y: 0,
          opacity: 1,
          clipPath: 'ellipse(150% 150% at 50% 22%)'
        };
      } else if (effect === 'liquid-glass') {
        fromProps = {
          y: 70,
          opacity: 0.08,
          scale: 0.94,
          filter: 'blur(11px)'
        };
        toProps = {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)'
        };
      }

      gsap.fromTo(stage, fromProps, {
        ...toProps,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 95%',
          end: 'top 30%',
          scrub: 0.55,
          onEnter: notifyEnter,
          onEnterBack: notifyEnter,
          onLeaveBack: () => setInChamber(false)
        }
      });

      // Animate visual shutter blades / wave sheen / ripple ring / portal lens flare during scroll entry
      if (overlay) {
        if (effect === 'glass-shutter') {
          const blades = overlay.querySelectorAll('.sc-shutter-blade');
          gsap.fromTo(
            blades,
            { scaleX: 1, rotateY: 0, opacity: 0.96 },
            {
              scaleX: 0,
              rotateY: 88,
              opacity: 0,
              stagger: 0.06,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: sec,
                start: 'top 92%',
                end: 'top 25%',
                scrub: 0.45
              }
            }
          );
        } else if (effect === 'silk-page' || effect === 'liquid-glass') {
          const sheen = overlay.querySelector('.sc-sweep-sheen');
          if (sheen) {
            gsap.fromTo(
              sheen,
              { yPercent: -45, opacity: 0.95 },
              {
                yPercent: 155,
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 92%',
                  end: 'top 18%',
                  scrub: 0.45
                }
              }
            );
          }
        } else if (effect === 'pond-ripple' || effect === 'portal-zoom' || effect === 'ink-reveal') {
          const rings = overlay.querySelectorAll('.sc-burst-ring');
          gsap.fromTo(
            rings,
            { scale: 0.12, opacity: 1 },
            {
              scale: 2.6,
              opacity: 0,
              stagger: 0.09,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 92%',
                end: 'top 20%',
                scrub: 0.45
              }
            }
          );
        }
      }

      // Stagger key children smoothly
      const reveals = stage.querySelectorAll('.stagger-3d');
      if (reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { y: 28, opacity: 0, rotateX: 4 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.08,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, secRef);

    return () => ctx.revert();
  }, [effect, id, chapterNum]);

  return (
    <section
      ref={secRef}
      className={`section-container spatial-chapter effect-${effect} ${inChamber ? 'in-chamber' : ''} ${className}`}
      id={id}
      data-transition-effect={effect}
    >
      {/* Visual Optical Scroll Transition Curtain Layer */}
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
