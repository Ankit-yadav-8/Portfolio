import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import OpeningDoorsScene from './three/OpeningDoorsScene';
import { audioEngine } from '../utils/audioEngine';

/**
 * STAGE 1 — OPENING SEQUENCE (ICE SILVER + DEEP BURGUNDY)
 * 1. Thin loading percentage
 * 2. Minimal Netflix-inspired Premiere Card: ONLY Photo + Name + Play / Skip (bot hidden)
 * 3. On Play: 3D bot enters, walks up to the heavy doors, pushes them open, and walks into light
 */
export default function OpeningSequence({ onComplete, isLightweight }) {
  const [step, setStep] = useState('loading'); // 'loading' | 'title' | 'sequence' | 'fading'
  const [loadPct, setLoadPct] = useState(0);
  const [bloomOpacity, setBloomOpacity] = useState(0);

  const doorProgressRef = useRef(0);
  const walkProgressRef = useRef(0);
  const pushProgressRef = useRef(0);
  const completedRef = useRef(false);

  const finishOpening = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setStep('fading');
    setTimeout(() => onComplete(), 520);
  };

  const handleSkip = () => {
    audioEngine.stopSpeech();
    finishOpening();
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

  // Step 3-5: Play -> Cinema Entry Sound + Journey Narration -> Bot opens doors -> Walks into light
  const handlePlay = () => {
    if (step !== 'title') return;
    setStep('sequence');
    audioEngine.playCinemaEntry();

    if (isLightweight) {
      doorProgressRef.current = 1;
      walkProgressRef.current = 0.72;
      pushProgressRef.current = 0.5;
      setBloomOpacity(1);
      setTimeout(finishOpening, 600);
      return;
    }

    const safetyTimer = setTimeout(finishOpening, 5400);

    const tl = gsap.timeline({
      onComplete: () => {
        clearTimeout(safetyTimer);
        finishOpening();
      }
    });

    // Beat 1: Walk from z=5.4 right up to the closed doors (wp: 0 -> 0.52)
    tl.to(walkProgressRef, {
      current: 0.52,
      duration: 1.35,
      ease: 'power1.inOut'
    });

    // Beat 2: Raise arms & push heavy doors open (pp: 0 -> 1 while dp: 0 -> 1)
    tl.to(
      pushProgressRef,
      {
        current: 1,
        duration: 1.2,
        ease: 'power2.inOut'
      },
      '-=0.25'
    );
    tl.to(
      doorProgressRef,
      {
        current: 1,
        duration: 1.35,
        ease: 'power3.out'
      },
      '-=0.85'
    );

    // Beat 3: Walk confidently through the open portal while light floods screen
    tl.to(
      walkProgressRef,
      {
        current: 1,
        duration: 1.65,
        ease: 'power1.in'
      },
      '-=0.75'
    );
    tl.to(
      {},
      {
        duration: 0.85,
        onUpdate: function onUpd() {
          setBloomOpacity(this.progress());
        }
      },
      '-=0.75'
    );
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
      <OpeningDoorsScene
        sequenceState={step === 'sequence' || step === 'fading' ? 'walking' : 'idle'}
        doorProgressRef={doorProgressRef}
        walkProgressRef={walkProgressRef}
        pushProgressRef={pushProgressRef}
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

      {/* Opaque Netflix-style Reveal Card: ONLY Photo + Name + Play / Skip (bot is hidden until Play) */}
      {step === 'title' && (
        <div className="opening-title-hud opening-netflix-solid">
          <div className="ot-glass-card ot-minimal-premiere">
            <div className="ot-photo-col">
              <div className="ot-photo-rim" />
              <img src={PROFILE.photo} alt={PROFILE.displayName} className="ot-photo" />
            </div>

            <div className="ot-info-col">
              <h1 className="ot-name">{PROFILE.name}</h1>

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

      <div
        className="opening-light-bloom"
        style={{ opacity: bloomOpacity, pointerEvents: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
