import React, { useEffect, useState } from 'react';
import { PROFILE } from './data/portfolioData';
import OpeningSequence from './components/OpeningSequence';
import RightGlassNav from './components/RightGlassNav';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection] = useState('hero');
  const [isLightweight, setIsLightweight] = useState(false);

  // Detect reduced motion preference or mobile device for lighter 3D mode
  useEffect(() => {
    const checkPerf = () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const small = window.innerWidth < 768;
      setIsLightweight(Boolean(reduced || small));
    };
    checkPerf();
    window.addEventListener('resize', checkPerf);
    return () => window.removeEventListener('resize', checkPerf);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('intro-locked', !introDone);
    return () => document.body.classList.remove('intro-locked');
  }, [introDone]);

  return (
    <div className="series-world-shell">
      {/* Stage 1: Opening Sequence (Loading % -> Series Title Card -> Heavy 3D Doors + Walking Man -> Light Fade) */}
      {!introDone && (
        <OpeningSequence
          isLightweight={isLightweight}
          onComplete={() => setIntroDone(true)}
        />
      )}

      {/* Right-Side Vertical Episode Menu (visible after opening) */}
      {introDone && (
        <RightGlassNav
          activeSection={activeSection}
          onReplayOpening={() => setIntroDone(false)}
        />
      )}

      {/* Post-Opening Stage 1 Arrival Preview (Next: Stage 2 Home) */}
      {introDone && (
        <main className="stage-arrival-main" id="hero">
          <div className="arrival-burgundy-glow" aria-hidden="true" />
          <section className="arrival-stage-frame">
            <div className="arrival-kicker">STAGE 01 VERIFIED • ENTERED THE WORLD</div>
            <h1 className="arrival-giant-name">{PROFILE.name}</h1>
            <p className="arrival-sub">
              {PROFILE.role} — {PROFILE.tagline}
            </p>
            <div className="arrival-actions">
              <button
                type="button"
                className="btn-series-play"
                onClick={() => setIntroDone(false)}
              >
                <span>↺ Watch Opening Again</span>
              </button>
            </div>
            <div className="arrival-stage-note">
              Ready for Stage 2: Home (4 Noise-Burn Glass Windows, Giant Name &amp; Glowing Ring)
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
