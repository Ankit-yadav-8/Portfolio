import React, { useEffect, useState } from 'react';
import { NAV_SECTIONS, PROFILE } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

function BrandLogo({ size = 18, gradId = 'rnavLogoGrad' }) {
  return (
    <svg className="rnav-logo-svg" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5L3 21H8L12 13.5L16 21H21L12 2.5Z" fill={`url(#${gradId})`} />
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9e1b42" />
          <stop offset="65%" stopColor="#7a122e" />
          <stop offset="100%" stopColor="#2a0812" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Navigation Controller:
 * - Desktop (> 860px): Vertical right-side frosted glass column
 * - Mobile / Small Tablet (<= 860px): Fixed top bar with Logo + "Ankit Kumar" left & Hamburger Drawer right
 */
export default function RightGlassNav({
  activeSection,
  onOpenResume,
  onReplayOpening,
  onNavigateSection,
  soundEnabled,
  onToggleSound
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleJump = (e, id) => {
    e.preventDefault();
    audioEngine.playClick();
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Right-Side Vertical Glass Navigation Column */}
      <aside className="right-glass-column" id="rightNavColumn" aria-label="Primary Vertical Navigation">
        <a
          href="#hero"
          className="rnav-brand"
          title="Ankit Kumar — Top"
          onClick={(e) => handleJump(e, 'hero')}
        >
          <BrandLogo size={18} gradId="rnavDesktopGrad" />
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
            title="View & Download Resume"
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

      {/* Mobile Top Glass Header Bar + Full Options Hamburger Drawer */}
      <header className="mobile-glass-topbar" id="mobileTopNav">
        <div className="mobile-topbar-row">
          <a
            href="#hero"
            className="mobile-brand-link"
            onClick={(e) => handleJump(e, 'hero')}
          >
            <span className="mobile-logo-badge">
              <BrandLogo size={18} gradId="rnavMobileGrad" />
            </span>
            <span className="mobile-brand-name">{PROFILE.displayName}</span>
          </a>

          <button
            type="button"
            className={`mobile-hamburger-btn ${mobileOpen ? 'is-open' : ''}`}
            id="mobileMenuToggle"
            aria-expanded={mobileOpen}
            aria-controls="mobileMenuDrawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              audioEngine.playClick();
              setMobileOpen((prev) => !prev);
            }}
          >
            <span className="hb-line" />
            <span className="hb-line" />
            <span className="hb-line" />
          </button>
        </div>

        <div
          className={`mobile-menu-drawer ${mobileOpen ? 'open' : ''}`}
          id="mobileMenuDrawer"
          aria-hidden={!mobileOpen}
        >
          <nav className="mobile-nav-list" aria-label="Mobile Navigation Options">
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`mobile-nav-item ${activeSection === sec.id ? 'active' : ''}`}
                onClick={(e) => handleJump(e, sec.id)}
              >
                <span className="mni-left">
                  <span className="rnav-dot" />
                  <span>{sec.label}</span>
                </span>
                <span className="mni-tag">{sec.tag}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-utils">
            <button
              type="button"
              className={`hw-ctrl-btn ${!soundEnabled ? 'is-muted' : ''}`}
              onClick={onToggleSound}
            >
              <span>{soundEnabled ? '🔊 Sound On' : '🔇 Muted'}</span>
            </button>
            <button
              type="button"
              className="hw-ctrl-btn"
              onClick={() => {
                audioEngine.playClick();
                setMobileOpen(false);
                onOpenResume();
              }}
            >
              <span>📄 Resume PDF</span>
            </button>
            <button
              type="button"
              className="hw-ctrl-btn"
              onClick={() => {
                setMobileOpen(false);
                onReplayOpening();
              }}
            >
              <span>↺ Replay Intro</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
