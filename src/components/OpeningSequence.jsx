import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import OpeningDoorsScene from './three/OpeningDoorsScene';
import { audioEngine } from '../utils/audioEngine';

const ENTRANCE_LETTERS = Array.from(PROFILE.name);

/**
 * STAGE 1 — CINEMATIC ENTRANCE
 * 1. Thin loading bar + percentage with "ANKIT'S JOURNEY OF BECOMING A DEVELOPER"
 * 2. Minimal Premiere Card: Photo + Name + Play / Skip
 * 3. On Play: While the 3D bot walks toward and pushes open the heavy doors,
 *    A N K I T   K U M A R reveals ONE LETTER AT A TIME like Netflix!
 */
export default function OpeningSequence({ onComplete, isLightweight }) {
  const [step, setStep] = useState('loading'); // 'loading' | 'title' | 'sequence' | 'fading'
  const [loadPct, setLoadPct] = useState(0);
  const [bloomOpacity, setBloomOpacity] = useState(0);

  const doorProgressRef = useRef(0);
  const walkProgressRef = useRef(0);
  const pushProgressRef = useRef(0);
  const completedRef = useRef(false);
  const marqueeRef = useRef(null);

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
      duration: isLightweight ? 1.15 : 2.0,
      ease: 'power2.inOut',
      onUpdate: () => setLoadPct(Math.round(obj.pct)),
      onComplete: () => setStep('title')
    });
    return () => tween.kill();
  }, [step, isLightweight]);

  // Animate A N K I T  K U M A R one letter at a time while bot walks toward the doors
  useEffect(() => {
    if (step !== 'sequence' || !marqueeRef.current) return undefined;
    const ctx = gsap.context(() => {
      const chars = marqueeRef.current.querySelectorAll('.osq-char');
      const sub = marqueeRef.current.querySelector('.osq-subtitle');
      gsap.fromTo(
        chars,
        { opacity: 0, y: 24, scale: 1.55, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.42,
          stagger: 0.19,
          ease: 'power3.out'
        }
      );
      if (sub) {
        gsap.fromTo(
          sub,
          { opacity: 0, letterSpacing: '0.35em' },
          { opacity: 0.92, letterSpacing: '0.24em', duration: 1.1, delay: 0.35, ease: 'power2.out' }
        );
      }
    }, marqueeRef);
    return () => ctx.revert();
  }, [step]);

  // Step 3-5: Play -> Bot opens doors while letters appear -> Walks into light
  const handlePlay = () => {
    if (step !== 'title') return;
    setStep('sequence');
    audioEngine.playCinemaEntry();

    if (isLightweight) {
      doorProgressRef.current = 1;
      walkProgressRef.current = 0.72;
      pushProgressRef.current = 0.5;
      setTimeout(() => {
        setBloomOpacity(1);
        setTimeout(finishOpening, 500);
      }, 1600);
      return;
    }

    const safetyTimer = setTimeout(finishOpening, 5800);

    const tl = gsap.timeline({
      onComplete: () => {
        clearTimeout(safetyTimer);
        finishOpening();
      }
    });

    // Beat 1: Walk from z=5.4 right up to the closed doors (wp: 0 -> 0.52)
    tl.to(walkProgressRef, {
      current: 0.52,
      duration: 1.55,
      ease: 'power1.inOut'
    });

    // Beat 2: Raise arms & push heavy doors open (pp: 0 -> 1 while dp: 0 -> 1)
    tl.to(
      pushProgressRef,
      {
        current: 1,
        duration: 1.25,
        ease: 'power2.inOut'
      },
      '-=0.25'
    );
    tl.to(
      doorProgressRef,
      {
        current: 1,
        duration: 1.4,
        ease: 'power3.out'
      },
      '-=0.9'
    );

    // Beat 3: Walk confidently through the open portal while light floods screen
    tl.to(
      walkProgressRef,
      {
        current: 1,
        duration: 1.75,
        ease: 'power1.in'
      },
      '-=0.75'
    );
    tl.to(
      {},
      {
        duration: 0.9,
        onUpdate: function onUpd() {
          setBloomOpacity(this.progress());
        }
      },
      '-=0.8'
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

      {/* Minimal Premiere Card: Photo + Name + Journey Subtitle + Play / Skip */}
      {step === 'title' && (
        <div className="opening-title-hud opening-netflix-solid">
          <div className="ot-glass-card ot-minimal-premiere">
            <div className="ot-photo-col">
              <div className="ot-photo-rim" />
              <img src={PROFILE.photo} alt={PROFILE.displayName} className="ot-photo" />
            </div>

            <div className="ot-info-col">
              <span className="ot-journey-tag">{PROFILE.seriesTag}</span>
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

      {/* Netflix-Style Letter-by-Letter Reveal While Bot Walks Toward & Opens Doors */}
      {step === 'sequence' && (
        <div ref={marqueeRef} className="opening-sequence-marquee" aria-hidden="true">
          <div className="osq-letters-row">
            {ENTRANCE_LETTERS.map((ch, idx) =>
              ch === ' ' ? (
                <span key={idx} className="osq-space" />
              ) : (
                <span key={idx} className="osq-char">
                  {ch}
                </span>
              )
            )}
          </div>
          <div className="osq-subtitle">{PROFILE.seriesTag}</div>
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
