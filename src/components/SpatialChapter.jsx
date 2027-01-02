import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Driven Liquid Glass Chapter Container
 * Clean vertical scroll section with subtle GSAP glass-glide entrance and zero transition overlays/tags.
 */
export default function SpatialChapter({ id, children, className = '' }) {
  const secRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const stage = sec.querySelector('.chapter-embedded-stage');
      if (stage) {
        gsap.fromTo(
          stage,
          { y: 26, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 86%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      const reveals = sec.querySelectorAll('.stagger-3d');
      if (reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 82%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, secRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={secRef} className={`section-container spatial-chapter ${className}`} id={id}>
      <div className="chapter-embedded-stage">{children}</div>
    </section>
  );
}
