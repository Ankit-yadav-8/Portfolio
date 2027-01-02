import React, { useState } from 'react';
import { HERO_WINDOWS, PROFILE } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';
import WaterText from './WaterText';

/**
 * SCENE 1 — EMBEDDED FULL-SCREEN HERO
 * Zero outer card boxes: typography & feathered portrait sit directly inside the 3D Ice-Silver & Burgundy universe.
 */
export default function HeroBurnWindows({ onNavigateSection }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const win = HERO_WINDOWS[0];

  const handleViewportMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ rx: -dy * 6, ry: dx * 6 });
  };

  const handleNav = (e, id) => {
    e.preventDefault();
    audioEngine.playClick();
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-embedded-stage" id="hero">
      <div className="hero-embedded-grid">
        <div className="hero-emb-left">
          <div className="ep-kicker">{win.episodeKicker}</div>
          <div className="hero-manifesto-line">
            <WaterText text={PROFILE.manifesto} />
          </div>

          <h1 className="cinematic-name-title">
            <span className="name-gradient-text">
              <span className="name-first">
                <WaterText text="Ankit" mode="char" />
              </span>{' '}
              <span className="name-last">
                <WaterText text="Kumar" mode="char" />
              </span>
            </span>
            <svg className="name-dynamic-swoosh" viewBox="0 0 280 24" fill="none">
              <path
                d="M 6 18 C 80 4, 180 2, 274 14"
                stroke="url(#nameSwooshGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="nameSwooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#161014" stopOpacity="0.88" />
                  <stop offset="52%" stopColor="#c41e4a" stopOpacity="1" />
                  <stop offset="100%" stopColor="#8e1233" stopOpacity="0.72" />
                </linearGradient>
              </defs>
            </svg>
          </h1>

          <div className="cinematic-roles-block">
            <h2 className="cinematic-student-sub">
              <WaterText text={PROFILE.shortIdentity} />
            </h2>
            <div className="cinematic-role-headline">
              <WaterText text={PROFILE.subheading} />
            </div>
          </div>

          <p className="cinematic-bio-description">
            <WaterText text={win.description} />
          </p>

          <div className="cinematic-cta-actions">
            <a
              href="#projects"
              className="btn-cinematic-primary"
              id="btnExploreWork"
              onClick={(e) => handleNav(e, 'projects')}
            >
              <span>Explore Projects</span>
              <span className="btn-arrow-circle">↗</span>
            </a>
            <a
              href="#about"
              className="btn-cinematic-glass"
              id="btnAboutMe"
              onClick={(e) => handleNav(e, 'about')}
            >
              <span>About Me</span>
            </a>
          </div>

          <div className="embedded-tech-ribbon">
            <span className="etr-label">&lt;/&gt; Core Stack</span>
            <div className="etr-items">
              <span>React.js</span>
              <span>Node.js</span>
              <span>MongoDB</span>
              <span>Python</span>
              <span>C++</span>
              <span>WebRTC / AI</span>
            </div>
          </div>
        </div>

        <div
          className="hero-emb-right"
          onMouseMove={handleViewportMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div
            className="embedded-portrait-field"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            }}
          >
            <div className="portrait-aura-ring" aria-hidden="true" />
            <div className="portrait-aura-ring secondary" aria-hidden="true" />
            <img
              src="assets/ankit_portrait_cutout.png"
              alt="Ankit Kumar - IIT Roorkee"
              className="embedded-portrait-img"
            />
            <div className="terrain-monolith-rock" title="Indian Institute of Technology Roorkee">
              <div className="rock-top-facet" />
              <div className="rock-front-facet">
                <div className="rock-engraved-text">
                  <span className="rock-text-iit">IIT</span>
                  <span className="rock-text-roorkee">ROORKEE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span className="hsc-line" />
        <span className="hsc-txt">SCROLL TO DIVE IN 3D</span>
      </div>
    </section>
  );
}
