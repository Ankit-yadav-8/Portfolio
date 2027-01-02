import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LiquidCursorOverlay from './components/LiquidCursorOverlay';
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
  SkillsSection
} from './components/PortfolioSections';
import { NAV_SECTIONS } from './data/portfolioData';
import { audioEngine } from './utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

class OpeningErrorBoundary extends Component {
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
  const [isLightweight, setIsLightweight] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [disableCursorFx, setDisableCursorFx] = useState(false);

  const lenisRef = useRef(null);

  useEffect(() => {
    const checkPerf = () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const small = window.innerWidth < 768;
      const coarse =
        window.innerWidth <= 860 ||
        (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches);
      setReducedMotion(Boolean(reduced));
      setIsLightweight(Boolean(reduced || small));
      setDisableCursorFx(Boolean(reduced || coarse));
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
    const isModalOpen = Boolean(activeProjectKey || resumeOpen);
    document.body.classList.toggle('modal-open', isModalOpen);
    if (lenisRef.current) {
      if (isModalOpen) lenisRef.current.stop();
      else lenisRef.current.start();
    }
    return () => document.body.classList.remove('modal-open');
  }, [activeProjectKey, resumeOpen]);

  useEffect(() => {
    const unlock = () => audioEngine.init();
    window.addEventListener('click', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Standard Vertical Smooth Scroll + Active Section Tracking
  useEffect(() => {
    const updateActiveSection = () => {
      const mid = window.innerHeight * 0.38;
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

    if (reducedMotion) {
      window.addEventListener('scroll', updateActiveSection, { passive: true });
      updateActiveSection();
      return () => window.removeEventListener('scroll', updateActiveSection);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateActiveSection();
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    updateActiveSection();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleToggleSound = () => {
    const next = audioEngine.toggle();
    setSoundEnabled(next);
  };

  const handleReplayOpening = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
    setIntroOpen(true);
  };

  const handleNavigateSection = useCallback((sectionId, highlightElementId = null) => {
    const target = document.getElementById(highlightElementId || sectionId);
    if (!target) return;

    const offset = window.innerWidth <= 860 ? -76 : -28;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (highlightElementId) {
      setTimeout(() => {
        target.classList.remove('terminal-nav-highlight', 'terminal-nav-highlight-gold');
        void target.offsetWidth;
        target.classList.add('terminal-nav-highlight');
        setTimeout(() => target.classList.remove('terminal-nav-highlight'), 3200);
      }, 280);
    }
  }, []);

  return (
    <>
      {introOpen && (
        <OpeningErrorBoundary>
          <OpeningSequence
            isLightweight={isLightweight}
            onComplete={() => setIntroOpen(false)}
          />
        </OpeningErrorBoundary>
      )}

      {/* Clean Light Pearl Glass Backdrop (No Background Objects/Circles) */}
      <div className="liquid-glass-backdrop" aria-hidden="true" />

      {/* Liquid Cursor & Inside-Element Surface Sheen (Desktop Fine Pointer Only) */}
      <LiquidCursorOverlay reducedMotion={reducedMotion} disabled={disableCursorFx} />

      <RightGlassNav
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenResume={() => setResumeOpen(true)}
        onReplayOpening={handleReplayOpening}
        onNavigateSection={handleNavigateSection}
      />

      <HeroBurnWindows onNavigateSection={handleNavigateSection} />

      <main className="page-content-wrapper" id="mainScrollContent">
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

        <SpatialChapter id="contact">
          <ContactSection onReplayOpening={handleReplayOpening} />
        </SpatialChapter>
      </main>

      <ProjectBookModal
        projectKey={activeProjectKey}
        onClose={() => setActiveProjectKey(null)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
