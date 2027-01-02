import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Controlled 3D Embedded Scene Wrapper
 * Uses GSAP ScrollTrigger for staggered 3D depth reveals directly over the R3F canvas
 * (no boxed outer card wrapper).
 */
export default function SpatialChapter({ id, children, className = '' }) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const [inChamber, setInChamber] = useState(false);

  useEffect(() => {
    const sec = secRef.current;
    const stage = stageRef.current;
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
      gsap.fromTo(
        stage,
        {
          y: 44,
          opacity: 0.25,
          scale: 0.96,
          rotateX: 4
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateX: 0,
          ease: 'power3.out',
          duration: 0.85,
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            end: 'top 28%',
            scrub: 0.6,
            onEnter: () => setInChamber(true),
            onEnterBack: () => setInChamber(true)
          }
        }
      );

      // Stagger key children for multi-depth typography entrance
      const reveals = stage.querySelectorAll('.stagger-3d');
      if (reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 76%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, secRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={secRef}
      className={`section-container spatial-chapter ${inChamber ? 'in-chamber' : ''} ${className}`}
      id={id}
    >
      <div ref={stageRef} className="chapter-embedded-stage">
        {children}
      </div>
    </section>
  );
}
