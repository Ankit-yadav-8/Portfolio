import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import OpeningDoorsScene from './three/OpeningDoorsScene';

/**
 * STAGE 1 — OPENING SEQUENCE (ICE SILVER + DEEP BURGUNDY)
 * Kept intact per user request, with guaranteed completion timeout so the main site always opens cleanly.
 */
export default function OpeningSequence({ onComplete, isLightweight }) {
  const [step, setStep] = useState('loading'); // 'loading' | 'title' | 'sequence' | 'fading'
  const [loadPct, setLoadPct] = useState(0);
  const [bloomOpacity, setBloomOpacity] = useState(0);

  const doorProgressRef = useRef(0);
  const walkProgressRef = useRef(0);
  const completedRef = useRef(false);

  const finishOpening = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setStep('fading');
    setTimeout(() => onComplete(), 520);
  };

  // Step 1: Thin loading line + large percentage
  useEffect(() => {
    if (step !== 'loading') return undefined;
    const obj = { pct: 0 };
    const tween = gsap.to(obj, {
      pct: 100,
      duration: isLightweight ? 1.2 : 2.1,
      ease: 'power2.inOut',
      onUpdate: () => setLoadPct(Math.round(obj.pct)),
      onComplete: () => setStep('title')
    });
    return () => tween.kill();
  }, [step, isLightweight]);

  // Step 3-5: Play -> Open heavy doors -> Walking man -> Light fills screen -> Reveal full light portfolio
  const handlePlay = () => {
    if (step !== 'title') return;
    setStep('sequence');

    if (isLightweight) {
      doorProgressRef.current = 1;
      walkProgressRef.current = 0.7;
      setBloomOpacity(1);
      setTimeout(finishOpening, 550);
      return;
    }

    const safetyTimer = setTimeout(finishOpening, 4200);

    const tl = gsap.timeline({
      onComplete: () => {
        clearTimeout(safetyTimer);
        finishOpening();
      }
    });
    tl.to(doorProgressRef, {
      current: 1,
      duration: 1.5,
      ease: 'power3.inOut'
    });
    tl.to(
      walkProgressRef,
      {
        current: 1,
        duration: 2.3,
        ease: 'power1.inOut'
      },
      '-=0.8'
    );
    tl.to(
      {},
      {
        duration: 0.8,
        onUpdate: function onUpd() {
          setBloomOpacity(this.progress());
        }
      },
      '-=0.65'
    );
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (step === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handlePlay();
      } else if (e.key === 'Escape') {
        finishOpening();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className={`opening-stage-root ${step === 'fading' ? 'is-fading-out' : ''}`} id="openingStage">
      <OpeningDoorsScene
        sequenceState={step === 'sequence' || step === 'fading' ? 'walking' : 'idle'}
        doorProgressRef={doorProgressRef}
        walkProgressRef={walkProgressRef}
        isLightweight={isLightweight}
      />

      {step === 'loading' && (
        <div className="opening-loader-hud" role="status" aria-live="polite">
          <div className="ol-pct">{String(loadPct).padStart(2, '0')}%</div>
          <div className="ol-track">
            <div className="ol-line" style={{ width: `${loadPct}%` }} />
          </div>
          <div className="ol-caption">{PROFILE.seriesTag}</div>
        </div>
      )}

      {step === 'title' && (
        <div className="opening-title-hud">
          <div className="ot-glass-card">
            <div className="ot-photo-col">
              <div className="ot-photo-rim" />
              <img src={PROFILE.photo} alt={PROFILE.displayName} className="ot-photo" />
            </div>

            <div className="ot-info-col">
              <span className="ot-kicker">{PROFILE.seriesTag}</span>
              <h1 className="ot-name">{PROFILE.name}</h1>
              <p className="ot-role">{PROFILE.role}</p>
              <p className="ot-tagline">{PROFILE.tagline}</p>

              <div className="ot-actions">
                <button type="button" className="btn-series-play" onClick={handlePlay}>
                  <span>▶ Play</span>
                </button>
                <button type="button" className="btn-series-skip" onClick={finishOpening}>
                  Skip intro
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className="opening-light-bloom"
        style={{ opacity: bloomOpacity, pointerEvents: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
