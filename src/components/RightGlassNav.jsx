import React from 'react';
import { NAV_SECTIONS } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Light-Themed Right-Side Vertical Glassmorphic Navigation Column
 * Always shows clear text labels, plus Sound FX, Resume, Watch Opening, and Let's Talk controls
 */
export default function RightGlassNav({
  activeSection,
  onOpenResume,
  onReplayOpening,
  soundEnabled,
  onToggleSound
}) {
  const handleJump = (e, id) => {
    e.preventDefault();
    audioEngine.playClick();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className="right-glass-column" id="rightNavColumn" aria-label="Primary Vertical Navigation">
      <a
        href="#hero"
        className="rnav-brand"
        title="Ankit Kumar — Top"
        onClick={(e) => handleJump(e, 'hero')}
      >
        <svg className="rnav-logo-svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 2.5L3 21H8L12 13.5L16 21H21L12 2.5Z" fill="url(#rnavLogoGrad)" />
          <defs>
            <linearGradient id="rnavLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9e1b42" />
              <stop offset="65%" stopColor="#7a122e" />
              <stop offset="100%" stopColor="#2a0812" />
            </linearGradient>
          </defs>
        </svg>
        <span className="rnav-brand-txt">ANKIT</span>
      </a>

      <nav className="rnav-links-stack">
        {NAV_SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`rnav-link ${activeSection === sec.id ? 'active' : ''}`}
            title={sec.tag}
            onClick={(e) => handleJump(e, sec.id)}
          >
            <span className="rnav-dot" />
            <span className="rnav-label">{sec.label}</span>
          </a>
        ))}
      </nav>

      <div className="rnav-divider" />

      <div className="rnav-utilities">
        <button
          type="button"
          className={`rnav-util-btn ${!soundEnabled ? 'muted' : ''}`}
          id="soundToggle"
          title="Toggle Sound FX"
          onClick={onToggleSound}
        >
          <svg viewBox="0 0 24 24">
            <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        </button>

        <button
          type="button"
          className="rnav-util-btn"
          id="openResumeBtn"
          title="View & Print Resume"
          onClick={() => {
            audioEngine.playClick();
            onOpenResume();
          }}
        >
          <svg viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        </button>

        <button
          type="button"
          className="rnav-util-btn"
          title="Watch Opening Again"
          onClick={onReplayOpening}
        >
          <span>↺</span>
        </button>
      </div>
    </aside>
  );
}
