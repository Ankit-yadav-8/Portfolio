import React, { useEffect, useState } from 'react';
import ThreeSceneCanvas from './components/ThreeSceneCanvas';
import NetflixIntro from './components/NetflixIntro';
import RightGlassNav from './components/RightGlassNav';
import HeroBurnWindows from './components/HeroBurnWindows';
import SpatialChapter from './components/SpatialChapter';
import ProjectsQuadDoors from './components/ProjectsQuadDoors';
import DoorChamberModal from './components/DoorChamberModal';
import {
  AboutSection,
  AchievementsSection,
  ContactSection,
  ExperienceSection,
  ResumeModal,
  SkillsSection,
  TerminalConsole
} from './components/PortfolioSections';
import { NAV_SECTIONS } from './data/portfolioData';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeProjectKey, setActiveProjectKey] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(audioEngine.enabled);
  const [burnPulse, setBurnPulse] = useState(0);

  // Lock body scroll during Netflix Intro
  useEffect(() => {
    document.body.classList.toggle('intro-locked', introOpen);
    return () => document.body.classList.remove('intro-locked');
  }, [introOpen]);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => audioEngine.init();
    window.addEventListener('click', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Custom Glowing 3D Cursor
  useEffect(() => {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let rafId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot) {
        dot.style.left = `${mx}px`;
        dot.style.top = `${my}px`;
      }
      const isInteractive = Boolean(
        e.target && e.target.closest('button, a, input, textarea, .quad-door-card, .hw-tab')
      );
      if (ring) ring.classList.toggle('active', isInteractive);
    };

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ring) {
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  // Dynamic Scrollspy for Right-Side Vertical Glassmorphic Column
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.42;
      let current = 'hero';
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= 80) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleSound = () => {
    const next = audioEngine.toggle();
    setSoundEnabled(next);
  };

  return (
    <>
      {introOpen && <NetflixIntro onEnterSeries={() => setIntroOpen(false)} />}

      {/* Custom 3D Cursor */}
      <div className="cursor-dot" id="cursor-dot" />
      <div className="cursor-ring" id="cursor-ring" />

      {/* Liquid Ice-Silver & Burgundy Atmospheric Backdrop + Three.js 3D WebGL Tunnel */}
      <div className="liquid-glass-backdrop" aria-hidden="true">
        <div className="liquid-orb orb-burgundy" />
        <div className="liquid-orb orb-silver" />
        <div className="liquid-ribbon ribbon-top-left" />
        <div className="liquid-ribbon ribbon-top-right" />
        <div className="liquid-ribbon ribbon-bottom-left" />
        <div className="liquid-ribbon ribbon-bottom-right" />
      </div>
      <ThreeSceneCanvas burnPulse={burnPulse} />

      {/* Right-Side Vertical Glassmorphic Navigation Column */}
      <RightGlassNav
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Hero Section: 4 Auto-Scrolling Burn-Paper Windows */}
      <HeroBurnWindows
        activeIntroLocked={introOpen}
        onOpenProject={(key) => setActiveProjectKey(key)}
        onBurnPulse={() => setBurnPulse((n) => n + 1)}
      />

      {/* Scroll-Inside 3D Web Series World */}
      <main className="page-content-wrapper spatial-series-world" id="spatialWorld">
        <SpatialChapter id="achievements">
          <AchievementsSection />
        </SpatialChapter>

        <SpatialChapter id="projects">
          <ProjectsQuadDoors onOpenProject={(key) => setActiveProjectKey(key)} />
        </SpatialChapter>

        <SpatialChapter id="experience">
          <ExperienceSection />
        </SpatialChapter>

        <SpatialChapter id="skills">
          <SkillsSection />
        </SpatialChapter>

        <SpatialChapter id="about">
          <AboutSection />
        </SpatialChapter>

        <SpatialChapter id="terminal-section">
          <TerminalConsole onOpenProject={(key) => setActiveProjectKey(key)} />
        </SpatialChapter>

        <SpatialChapter id="contact">
          <ContactSection />
        </SpatialChapter>
      </main>

      <footer className="site-footer">
        <div className="footer-wrap">
          <div>
            © 2026 <strong>Ankit Kumar</strong> · Ankit Kumar Original Series • Built with React &amp; Three.js at IIT Roorkee
          </div>
          <div>
            <a
              href="#hero"
              className="back-top"
              onClick={(e) => {
                e.preventDefault();
                audioEngine.playClick();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              ↑ Top
            </a>
          </div>
        </div>
      </footer>

      {/* Inside-the-4-Doors Fullscreen 3D Project Chamber */}
      <DoorChamberModal
        projectKey={activeProjectKey}
        onClose={() => setActiveProjectKey(null)}
      />

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
