import React, { Component, useEffect, useState } from 'react';
import ThreeSceneCanvas from './components/ThreeSceneCanvas';
import OpeningSequence from './components/OpeningSequence';
import RightGlassNav from './components/RightGlassNav';
import HeroBurnWindows from './components/HeroBurnWindows';
import SpatialChapter from './components/SpatialChapter';
import ProjectsBooksSection from './components/ProjectsBooksSection';
import ProjectBookModal from './components/ProjectBookModal';
import {
  AboutSection,
  AchievementsSection,
  ContactSection,
  ExperienceSection,
  ResumeModal,
  ResumeSection,
  SkillsSection,
  TerminalConsole
} from './components/PortfolioSections';
import { NAV_SECTIONS } from './data/portfolioData';
import { audioEngine } from './utils/audioEngine';

class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {}

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function App() {
  const shouldSkipInitially =
    typeof window !== 'undefined' &&
    (window.location.search.includes('skip=1') ||
      (window.location.hash && window.location.hash !== '#hero'));

  const [introOpen, setIntroOpen] = useState(!shouldSkipInitially);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeProjectKey, setActiveProjectKey] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(audioEngine.enabled);
  const [burnPulse, setBurnPulse] = useState(0);
  const [isLightweight, setIsLightweight] = useState(false);

  useEffect(() => {
    const checkPerf = () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const small = window.innerWidth < 768;
      setIsLightweight(Boolean(reduced || small));
    };
    checkPerf();
    window.addEventListener('resize', checkPerf);
    return () => window.removeEventListener('resize', checkPerf);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('intro-locked', introOpen);
    return () => document.body.classList.remove('intro-locked');
  }, [introOpen]);

  useEffect(() => {
    const unlock = () => audioEngine.init();
    window.addEventListener('click', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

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

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0 });
    setIntroOpen(true);
  };

  return (
    <>
      {introOpen && (
        <ThreeErrorBoundary>
          <OpeningSequence
            isLightweight={isLightweight}
            onComplete={() => setIntroOpen(false)}
          />
        </ThreeErrorBoundary>
      )}

      {/* Light Warm Parchment & Ice Silver Atmospheric Backdrop + Subtle Three.js 3D */}
      <div className="liquid-glass-backdrop" aria-hidden="true" />
      <ThreeErrorBoundary>
        <ThreeSceneCanvas burnPulse={burnPulse} />
      </ThreeErrorBoundary>

      <RightGlassNav
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenResume={() => setResumeOpen(true)}
        onReplayOpening={handleReplayOpening}
      />

      <HeroBurnWindows
        activeIntroLocked={introOpen}
        onOpenProject={(key) => setActiveProjectKey(key)}
        onBurnPulse={() => setBurnPulse((n) => n + 1)}
      />

      <main className="page-content-wrapper spatial-series-world" id="spatialWorld">
        <SpatialChapter id="achievements">
          <AchievementsSection />
        </SpatialChapter>

        <SpatialChapter id="projects">
          <ProjectsBooksSection
            isLightweight={isLightweight}
            onOpenProject={(key) => setActiveProjectKey(key)}
          />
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

        <SpatialChapter id="resume">
          <ResumeSection onOpenModal={() => setResumeOpen(true)} />
        </SpatialChapter>

        <SpatialChapter id="terminal-section">
          <TerminalConsole onOpenProject={(key) => setActiveProjectKey(key)} />
        </SpatialChapter>

        <SpatialChapter id="contact">
          <ContactSection onReplayOpening={handleReplayOpening} />
        </SpatialChapter>
      </main>

      <footer className="site-footer">
        <div className="footer-wrap">
          <div>
            © 2026 <strong>Ankit Kumar</strong> · Built with React &amp; Three.js at IIT Roorkee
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

      <ProjectBookModal
        projectKey={activeProjectKey}
        onClose={() => setActiveProjectKey(null)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
