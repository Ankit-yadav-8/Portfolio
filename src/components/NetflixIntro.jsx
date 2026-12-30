import React, { useEffect, useState } from 'react';
import { audioEngine } from '../utils/audioEngine';

/**
 * Netflix-Style Opening Intro Sequence
 * - Takes deliberate time (~3.4s) during initial cinematic "A" ribbon buildup
 * - Then reveals ONLY Name ("ANKIT KUMAR"), clear Photo, and PLAY button
 */
export default function NetflixIntro({ onEnterSeries }) {
  const [phase, setPhase] = useState('logo'); // 'logo' -> 'feature' -> 'exiting'
  const [loadPct, setLoadPct] = useState(0);

  useEffect(() => {
    const duration = 3400; // Deliberate slow Netflix-style intro buildup
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setLoadPct(Math.round(pct));
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase((prev) => (prev === 'logo' ? 'feature' : prev));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePlay = () => {
    audioEngine.playNetflixTaDum();
    setPhase('exiting');
    setTimeout(() => {
      onEnterSeries();
    }, 850);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && phase === 'feature') {
        e.preventDefault();
        handlePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div
      className={`netflix-intro-overlay ${phase === 'exiting' ? 'playing-exit' : ''}`}
      id="netflixIntro"
    >
      <div className="nf-ambient-rays" />
      <div className="nf-vignette" />

      {/* Phase 1: Slow Netflix-style 3D Burgundy & Ice-Silver "A" Ribbon Reveal */}
      <div className={`nf-logo-stage ${phase !== 'logo' ? 'is-hidden' : ''}`} id="nfLogoStage">
        <div className="nf-ribbon-a">
          <span className="nf-bar nf-bar-left" />
          <span className="nf-bar nf-bar-right" />
          <span className="nf-bar nf-bar-cross" />
        </div>
        <div className="nf-presents-label">ANKIT KUMAR</div>
        <div className="nf-load-track">
          <div className="nf-load-fill" style={{ width: `${loadPct}%` }} />
        </div>
        <div className="nf-load-pct">{loadPct}%</div>
      </div>

      {/* Phase 2: Clean Reveal — ONLY Name, Clear Photo, and Play Option */}
      <div
        className={`nf-feature-stage ${phase === 'feature' || phase === 'exiting' ? 'is-visible' : ''}`}
        id="nfFeatureStage"
      >
        <div className="nf-minimal-spotlight">
          <div className="nf-minimal-photo-box">
            <img
              src="assets/ankit_portrait_cutout.png"
              alt="Ankit Kumar"
              className="nf-minimal-photo"
            />
          </div>

          <h1 className="nf-title-display nf-title-minimal">ANKIT KUMAR</h1>

          <button type="button" className="nf-play-btn" id="nfPlayBtn" onClick={handlePlay}>
            <span className="nf-play-tri">▶</span>
            <span>PLAY</span>
          </button>
        </div>
      </div>
    </div>
  );
}
