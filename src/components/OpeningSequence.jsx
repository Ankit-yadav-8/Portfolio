import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import OpeningDoorsScene from './three/OpeningDoorsScene';

/**
 * STAGE 1 — OPENING SEQUENCE
 * 1. Thin loading line with large condensed Anton percentage
 * 2. Original Series Title Card with photo, name, "▶ Play", and "Skip intro" (no Netflix logo/sound)
 * 3. On Play, two thick 3D doors open inward with light spilling out
 * 4. 3D character walks toward the doorway while camera follows from behind
 * 5. Light fills the screen and fades smoothly into Home
 */
export default function OpeningSequence({ onComplete, isLightweight }) {
  const [step, setStep] = useState('loading'); // 'loading' | 'title' | 'sequence' | 'fading'
  const [loadPct, setLoadPct] = useState(0);
  const [bloomOpacity, setBloomOpacity] = useState(0);

  const doorProgressRef = useRef(0);
  const walkProgressRef = useRef(0);

  // Step 1: Thin loading line + large percentage
  useEffect(() => {
    if (step !== 'loading') return undefined;
    const obj = { pct: 0 };
    const tween = gsap.to(obj, {
      pct: 100,
      duration: isLightweight ? 1.4 : 2.4,
      ease: 'power2.inOut',
      onUpdate: () => setLoadPct(Math.round(obj.pct)),
      onComplete: () => setStep('title')
    });
    return () => tween.kill();
  }, [step, isLightweight]);

  // Step 3-5: Play -> Open heavy doors -> Walking man -> Light fills screen -> Fade to Home
  const handlePlay = () => {
    if (step !== 'title') return;
    setStep('sequence');

    if (isLightweight) {
      doorProgressRef.current = 1;
      walkProgressRef.current = 0.7;
      setBloomOpacity(1);
      setTimeout(() => {
        setStep('fading');
        setTimeout(() => onComplete(), 550);
      }, 600);
      return;
    }

    const tl = gsap.timeline();
    // Doors swing inward
    tl.to(doorProgressRef, {
      current: 1,
      duration: 1.65,
      ease: 'power3.inOut'
    });
    // Man walks toward doorway while camera follows
    tl.to(
      walkProgressRef,
      {
        current: 1,
        duration: 2.75,
        ease: 'power1.inOut'
      },
      '-=0.85'
    );
    // Light fills screen cleanly
    tl.to(
      {},
      {
        duration: 0.9,
        onUpdate: function onUpd() {
          setBloomOpacity(this.progress());
        }
      },
      '-=0.75'
    );
    tl.call(() => {
      setStep('fading');
      setTimeout(() => onComplete(), 650);
    });
  };

  const handleSkip = () => {
    setStep('fading');
    setTimeout(() => onComplete(), 450);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (step === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handlePlay();
      } else if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className={`opening-stage-root ${step === 'fading' ? 'is-fading-out' : ''}`} id="openingStage">
      {/* Continuous 3D R3F Chamber underneath HUD */}
      <OpeningDoorsScene
        sequenceState={step === 'sequence' || step === 'fading' ? 'walking' : 'idle'}
        doorProgressRef={doorProgressRef}
        walkProgressRef={walkProgressRef}
        isLightweight={isLightweight}
      />

      {/* Step 1: Thin Loading Line + Large Anton Percentage */}
      {step === 'loading' && (
        <div className="opening-loader-hud" role="status" aria-live="polite">
          <div className="ol-pct">{String(loadPct).padStart(2, '0')}%</div>
          <div className="ol-track">
            <div className="ol-line" style={{ width: `${loadPct}%` }} />
          </div>
          <div className="ol-caption">{PROFILE.seriesTag}</div>
        </div>
      )}

      {/* Step 2: Original Series Title Card (No Netflix logo or sound) */}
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
                <button type="button" className="btn-series-skip" onClick={handleSkip}>
                  Skip intro
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Volumetric Light Bloom Filling Screen before Fade to Home */}
      <div
        className="opening-light-bloom"
        style={{
          opacity: bloomOpacity,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />
    </div>
  );
}
