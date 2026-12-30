import React, { useEffect, useState } from 'react';
import { audioEngine } from '../utils/audioEngine';

/**
 * Netflix-Style Opening Intro Sequence
 * Phase 1: Burgundy & Ice-Silver 3D "A" Ribbon Logo Zoom ("ANKIT KUMAR ORIGINALS")
 * Phase 2: Streaming Series Title Card with Name, Portrait Camera Frame, & PLAY button
 */
export default function NetflixIntro({ onEnterSeries }) {
  const [phase, setPhase] = useState('logo'); // 'logo' -> 'feature' -> 'exiting'
  const [soundReady, setSoundReady] = useState(audioEngine.enabled);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase((prev) => (prev === 'logo' ? 'feature' : prev));
    }, 1850);
    return () => clearTimeout(timer);
  }, []);

  const handlePlay = () => {
    audioEngine.playNetflixTaDum();
    setPhase('exiting');
    setTimeout(() => {
      onEnterSeries();
    }, 880);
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

  const handleToggleAudio = () => {
    const next = audioEngine.toggle();
    setSoundReady(next);
  };

  return (
    <div
      className={`netflix-intro-overlay ${phase === 'exiting' ? 'playing-exit' : ''}`}
      id="netflixIntro"
    >
      <div className="nf-ambient-rays" />
      <div className="nf-vignette" />

      {/* Phase 1: Iconic 3D Burgundy & Ice-Silver "A" Ribbon */}
      <div className={`nf-logo-stage ${phase !== 'logo' ? 'is-hidden' : ''}`} id="nfLogoStage">
        <div className="nf-ribbon-a">
          <span className="nf-bar nf-bar-left" />
          <span className="nf-bar nf-bar-right" />
          <span className="nf-bar nf-bar-cross" />
        </div>
        <div className="nf-presents-label">ANKIT KUMAR ORIGINALS</div>
      </div>

      {/* Phase 2: Name + Portrait Camera Frame + Play Button */}
      <div
        className={`nf-feature-stage ${phase === 'feature' || phase === 'exiting' ? 'is-visible' : ''}`}
        id="nfFeatureStage"
      >
        <div className="nf-feature-card">
          <div className="nf-feature-info">
            <div className="nf-series-badge">
              <span className="nf-n-mark">A</span>
              <span className="nf-series-tag">LIMITED TECH SERIES • SEASON 02</span>
            </div>

            <h1 className="nf-title-display">ANKIT KUMAR</h1>

            <div className="nf-meta-row">
              <span className="nf-match-pill">99% Match</span>
              <span>2026</span>
              <span className="nf-hd-tag">THREE.JS 3D</span>
              <span className="nf-hd-tag">IIT ROORKEE</span>
              <span>4 Hero Windows • 6 Episodes</span>
            </div>

            <p className="nf-synopsis">
              An Electrical Engineering undergraduate at <strong>IIT Roorkee</strong>, Founder &amp; CTO of{' '}
              <strong>Campus Point</strong>, and National Hackathon Champion — engineering 50,000+ concurrent user systems,
              conversational AI logistics, and resilient web worlds.
            </p>

            <div className="nf-starring-line">
              <span className="nf-dim">Starring:</span> React • Three.js • Node.js • C++ • ElevenLabs AI • JEE AIR 4846
            </div>

            <div className="nf-action-buttons">
              <button type="button" className="nf-play-btn" id="nfPlayBtn" onClick={handlePlay}>
                <span className="nf-play-tri">▶</span>
                <span>Play Series</span>
              </button>
              <button
                type="button"
                className="nf-info-btn"
                id="nfMuteToggle"
                onClick={handleToggleAudio}
                title="Toggle Intro Audio"
              >
                <span>{soundReady ? '🔊 Audio Ready' : '🔇 Muted'}</span>
              </button>
            </div>
          </div>

          <div className="nf-portrait-cam-frame">
            <div className="nf-cam-rec">
              <span className="rec-dot" />
              <span>CAM 01 • LIVE 3D</span>
            </div>
            <div className="nf-cam-corners">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="nf-cam-ring" />
            <img src="assets/ankit_portrait_cutout.png" alt="Ankit Kumar" className="nf-cam-photo" />
            <div className="nf-cam-caption">
              <strong>ANKIT KUMAR</strong>
              <span>Founder &amp; CTO • IIT Roorkee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
