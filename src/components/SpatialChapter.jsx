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
 * Each chapter uses a distinct optical + 3D GSAP ScrollTrigger transition:
 * glass-shutter | silk-page | pond-ripple | portal-zoom | ink-reveal | liquid-glass
 */
export default function SpatialChapter({ id, effect = 'liquid-glass', children, className = '' }) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const overlayRef = useRef(null);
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

    const ctx = gsap.context(() => {
      // Configure distinct entry transform & clip-path per transition mode
      let fromProps = { y: 46, opacity: 0.15, scale: 0.94, rotateX: 5 };
      let toProps = { y: 0, opacity: 1, scale: 1, rotateX: 0 };

      if (effect === 'glass-shutter') {
        fromProps = { y: 36, opacity: 0.1, rotateY: -6, scale: 0.95 };
        toProps = { y: 0, opacity: 1, rotateY: 0, scale: 1 };
      } else if (effect === 'silk-page') {
        fromProps = {
          y: 52,
          opacity: 0.12,
          rotateX: 12,
          rotateY: -5,
          skewY: 1.5,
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
      } else if (effect === 'pond-ripple') {
        fromProps = {
          scale: 0.92,
          opacity: 0.15,
          clipPath: 'circle(14% at 50% 18%)'
        };
        toProps = {
          scale: 1,
          opacity: 1,
          clipPath: 'circle(150% at 50% 18%)'
        };
      } else if (effect === 'portal-zoom') {
        fromProps = {
          scale: 0.78,
          z: -220,
          opacity: 0.08,
          rotateX: 6
        };
        toProps = {
          scale: 1,
          z: 0,
          opacity: 1,
          rotateX: 0
        };
      } else if (effect === 'ink-reveal') {
        fromProps = {
          y: 30,
          opacity: 0.1,
          clipPath: 'ellipse(22% 14% at 50% 25%)'
        };
        toProps = {
          y: 0,
          opacity: 1,
          clipPath: 'ellipse(140% 140% at 50% 25%)'
        };
      } else if (effect === 'liquid-glass') {
        fromProps = {
          y: 55,
          opacity: 0.12,
          scale: 0.96,
          filter: 'blur(8px)'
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
          start: 'top 92%',
          end: 'top 28%',
          scrub: 0.55,
          onEnter: () => setInChamber(true),
          onEnterBack: () => setInChamber(true),
          onLeaveBack: () => setInChamber(false)
        }
      });

      // Animate visual shutter blades / wave sheen / ripple ring / portal lens flare during scroll entry
      if (overlay) {
        if (effect === 'glass-shutter') {
          const blades = overlay.querySelectorAll('.sc-shutter-blade');
          gsap.fromTo(
            blades,
            { scaleX: 1, rotateY: 0, opacity: 0.92 },
            {
              scaleX: 0,
              rotateY: 85,
              opacity: 0,
              stagger: 0.06,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: sec,
                start: 'top 88%',
                end: 'top 25%',
                scrub: 0.5
              }
            }
          );
        } else if (effect === 'silk-page' || effect === 'liquid-glass') {
          const sheen = overlay.querySelector('.sc-sweep-sheen');
          if (sheen) {
            gsap.fromTo(
              sheen,
              { yPercent: -35, opacity: 0.85 },
              {
                yPercent: 145,
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 90%',
                  end: 'top 18%',
                  scrub: 0.5
                }
              }
            );
          }
        } else if (effect === 'pond-ripple' || effect === 'portal-zoom' || effect === 'ink-reveal') {
          const rings = overlay.querySelectorAll('.sc-burst-ring');
          gsap.fromTo(
            rings,
            { scale: 0.15, opacity: 0.95 },
            {
              scale: 2.35,
              opacity: 0,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 90%',
                end: 'top 22%',
                scrub: 0.5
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
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 78%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, secRef);

    return () => ctx.revert();
  }, [effect]);

  return (
    <section
      ref={secRef}
      className={`section-container spatial-chapter effect-${effect} ${inChamber ? 'in-chamber' : ''} ${className}`}
      id={id}
      data-transition-effect={effect}
    >
      {/* Visual Optical Scroll Transition Curtain Layer */}
      <div ref={overlayRef} className="sc-effect-overlay" aria-hidden="true">
        <span className="sc-effect-tag">{EFFECT_LABELS[effect]}</span>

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
