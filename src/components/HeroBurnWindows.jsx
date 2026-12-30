import React, { useState } from 'react';
import { HERO_WINDOWS } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Hero Section: Clean Single 3D Liquid-Glass Window
 * Features Ankit Kumar's bio, role headlines, CTAs, tech stack pills,
 * cursor-tilting portrait card, and the IIT Roorkee plinth.
 */
export default function HeroBurnWindows() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const win = HERO_WINDOWS[0];

  const handleViewportMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ rx: -dy * 5, ry: dx * 5 });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    audioEngine.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-burn-showcase" id="hero">
      <div className="hero-series-stage">
        <div className="hero-burn-deck" id="heroBurnDeck">
          <article className="hero-burn-window is-active" data-window="0">
            <div className="burn-window-grid">
              <div className="bw-left">
                <div className="ep-kicker">{win.episodeKicker}</div>
                <div className="cinematic-greeting-salutation">Hello, I'm</div>
                <h1 className="cinematic-name-title">
                  <span className="name-gradient-text">{win.title}</span>
                  <svg className="name-dynamic-swoosh" viewBox="0 0 280 24" fill="none">
                    <path
                      d="M 6 18 C 80 4, 180 2, 274 14"
                      stroke="url(#nameSwooshGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="nameSwooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#9e1b42" stopOpacity="0.9" />
                        <stop offset="60%" stopColor="#d97745" stopOpacity="1" />
                        <stop offset="100%" stopColor="#64748b" stopOpacity="0.7" />
                      </linearGradient>
                    </defs>
                  </svg>
                </h1>

                <div className="cinematic-roles-block">
                  <h2 className="cinematic-student-sub">
                    Indian Institute of Technology (<span className="highlight-burgundy">IIT) Roorkee</span>
                  </h2>
                  <div className="cinematic-role-headline">
                    Full-Stack Developer <span className="role-pipe">|</span> AI Analytics{' '}
                    <span className="role-pipe">|</span> Founder &amp; CEO at{' '}
                    <span className="highlight-silver">Campus Point</span>
                  </div>
                </div>

                <p className="cinematic-bio-description">{win.description}</p>

                <div className="cinematic-cta-actions">
                  <a
                    href="#projects"
                    className="btn-cinematic-primary"
                    id="btnExploreWork"
                    onClick={(e) => scrollToSection(e, 'projects')}
                  >
                    <span>📖 Explore Project Books</span>
                    <span className="btn-arrow-circle">↗</span>
                  </a>
                  <a
                    href="#about"
                    className="btn-cinematic-glass"
                    id="btnAboutMe"
                    onClick={(e) => scrollToSection(e, 'about')}
                  >
                    <span>About Me</span>
                  </a>
                </div>

                <div className="cinematic-tech-stack-panel">
                  <div className="tech-panel-header">
                    <span className="tech-code-icon">&lt;/&gt;</span>
                    <span className="tech-panel-label">Core Cast • Tech Stack</span>
                  </div>
                  <div className="tech-chips-track">
                    <div className="tech-chip">React.js</div>
                    <div className="tech-chip">Node.js</div>
                    <div className="tech-chip">MongoDB</div>
                    <div className="tech-chip">Python</div>
                    <div className="tech-chip">C++</div>
                    <div className="tech-chip">WebRTC / AI</div>
                  </div>
                </div>
              </div>

              <div
                className="bw-right"
                onMouseMove={handleViewportMouseMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              >
                <div className="clean-portrait-showcase">
                  <div
                    className="clean-portrait-card"
                    style={{
                      transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                    }}
                  >
                    <img
                      src="assets/ankit_portrait_cutout.png"
                      alt="Ankit Kumar - Electrical Engineering & Developer"
                      className="clean-portrait-img"
                    />
                  </div>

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
          </article>
        </div>
      </div>
    </section>
  );
}
