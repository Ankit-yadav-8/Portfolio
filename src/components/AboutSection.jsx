import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * STAGE 3A — ABOUT SECTION
 * Photo transforms into a glowing crimson-silver silhouette as 3 short statements appear.
 */
export default function AboutSection({ isLightweight }) {
  const secRef = useRef(null);
  const photoWrapRef = useRef(null);

  useEffect(() => {
    if (isLightweight || !secRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.about-statement-item', {
        y: 28,
        opacity: 0,
        stagger: 0.16,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: secRef.current,
          start: 'top 72%',
          once: true
        }
      });

      gsap.to(photoWrapRef.current, {
        '--silhouette-mix': 1,
        scrollTrigger: {
          trigger: secRef.current,
          start: 'top 65%',
          end: 'bottom 55%',
          scrub: true
        }
      });
    }, secRef);

    return () => ctx.revert();
  }, [isLightweight]);

  return (
    <section ref={secRef} className="world-section about-series-section" id="about">
      <div className="ws-header">
        <span className="ws-kicker">EPISODE 02 • IDENTITY</span>
        <h2 className="ws-title">ABOUT</h2>
      </div>

      <div className="about-silhouette-grid">
        <div ref={photoWrapRef} className="about-silhouette-stage">
          <div className="as-rim-aura" aria-hidden="true" />
          <img src={PROFILE.photo} alt={PROFILE.displayName} className="as-silhouette-img" />
          <div className="as-badge">IIT ROORKEE • JEE AIR 4846</div>
        </div>

        <div className="about-statements-col">
          {PROFILE.aboutStatements.map((stmt, idx) => (
            <div key={idx} className="about-statement-item">
              <span className="asi-num">0{idx + 1}</span>
              <p className="asi-text">{stmt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
