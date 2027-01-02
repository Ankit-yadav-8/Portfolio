import React, { Component, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeSceneCanvas from './components/ThreeSceneCanvas';
import LiquidCursorOverlay from './components/LiquidCursorOverlay';
import PageTransitionCurtain from './components/PageTransitionCurtain';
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

gsap.registerPlugin(ScrollTrigger);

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

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (_) {
    return false;
  }
}

const SECTION_TRANSITIONS = {
  hero: { effect: 'liquid-glass', label: '00 • HERO PORTAL' },
  achievements: { effect: 'glass-shutter', label: '01 • ACHIEVEMENTS' },
  projects: { effect: 'silk-page', label: '02 • PROJECT VOLUMES' },
  experience: { effect: 'pond-ripple', label: '03 • EXPERIENCE' },
  skills: { effect: 'portal-zoom', label: '04 • TECH UNIVERSE' },
  about: { effect: 'ink-reveal', label: '05 • ABOUT & IITR' },
  resume: { effect: 'liquid-glass', label: '06 • RESUME' },
  'terminal-section': { effect: 'glass-shutter', label: '07 • TERMINAL' },
  contact: { effect: 'portal-zoom', label: '08 • CONTACT PORTAL' }
};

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
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [transitionActive, setTransitionActive] = useState(false);
  const [pageTransition, setPageTransition] = useState({ effect: 'liquid-glass', label: '', tick: 0 });

  const scrollRatioRef = useRef(0);
  const lenisRef = useRef(null);
  const prevSectionRef = useRef('hero');
  const veilTimerRef = useRef(null);
  const lastCurtainAtRef = useRef(0);

  const triggerHorizonVeil = (targetSectionId = 'hero', force = false) => {
    const now = performance.now();
    if (!force && now - lastCurtainAtRef.current < 420) return;
    lastCurtainAtRef.current = now;

    const meta = SECTION_TRANSITIONS[targetSectionId] || {
      effect: 'liquid-glass',
      label: ''
    };
    setPageTransition((prev) => ({
      effect: meta.effect,
      label: meta.label,
      tick: prev.tick + 1
    }));

    if (veilTimerRef.current) clearTimeout(veilTimerRef.current);
    setTransitionActive(true);
    veilTimerRef.current = setTimeout(() => setTransitionActive(false), 520);
  };

  useEffect(() => {
    setWebGLSupported(detectWebGL());
    const checkPerf = () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const small = window.innerWidth < 768;
      setReducedMotion(Boolean(reduced));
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

  // Initialize Lenis smooth scroll + sync GSAP ScrollTrigger + continuous 3D camera progress
  useEffect(() => {
    const updateScrollState = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatioRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));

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
      if (prevSectionRef.current !== current) {
        prevSectionRef.current = current;
        if (!reducedMotion) triggerHorizonVeil(current);
      }
      setActiveSection(current);
    };

    if (reducedMotion) {
      window.addEventListener('scroll', updateScrollState, { passive: true });
      updateScrollState();
      return () => window.removeEventListener('scroll', updateScrollState);
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateScrollState();
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    updateScrollState();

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

  // Cinematic 3D Page / Scene Transition when navigating via nav links or hero buttons
  const handleNavigateSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (!reducedMotion) {
      prevSectionRef.current = id;
      triggerHorizonVeil(id, true);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: window.innerWidth <= 860 ? -74 : -24, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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

      {/* Persistent Dark Obsidian & Ice-Silver/Burgundy 3D Universe (with static fallback) */}
      <div className="liquid-glass-backdrop" aria-hidden="true" />
      {webGLSupported && (
        <ThreeErrorBoundary>
          <ThreeSceneCanvas
            scrollRatioRef={scrollRatioRef}
            isLightweight={isLightweight}
            reducedMotion={reducedMotion}
          />
        </ThreeErrorBoundary>
      )}

      {/* Dimensional 3D Horizon Page Transition Veil & Active Mode Curtain */}
      <div
        className={`scene-transition-veil ${transitionActive ? 'is-sweeping' : ''}`}
        aria-hidden="true"
      />
      <PageTransitionCurtain transitionState={pageTransition} reducedMotion={reducedMotion} />

      {/* Viscous Liquid Flow & Pond Ripple Cursor Canvas */}
      <LiquidCursorOverlay reducedMotion={reducedMotion} />

      <RightGlassNav
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenResume={() => setResumeOpen(true)}
        onReplayOpening={handleReplayOpening}
        onNavigateSection={handleNavigateSection}
      />

      <HeroBurnWindows onNavigateSection={handleNavigateSection} />

      <main className="page-content-wrapper spatial-series-world" id="spatialWorld">
        <SpatialChapter id="achievements" chapterNum="01" effect="glass-shutter">
          <AchievementsSection />
        </SpatialChapter>

        <SpatialChapter id="projects" chapterNum="02" effect="silk-page">
          <ProjectsBooksSection
            isLightweight={isLightweight}
            onOpenProject={(key) => setActiveProjectKey(key)}
          />
        </SpatialChapter>

        <SpatialChapter id="experience" chapterNum="03" effect="pond-ripple">
          <ExperienceSection />
        </SpatialChapter>

        <SpatialChapter id="skills" chapterNum="04" effect="portal-zoom">
          <SkillsSection />
        </SpatialChapter>

        <SpatialChapter id="about" chapterNum="05" effect="ink-reveal">
          <AboutSection />
        </SpatialChapter>

        <SpatialChapter id="resume" chapterNum="06" effect="liquid-glass">
          <ResumeSection onOpenModal={() => setResumeOpen(true)} />
        </SpatialChapter>

        <SpatialChapter id="terminal-section" chapterNum="07" effect="glass-shutter">
          <TerminalConsole onOpenProject={(key) => setActiveProjectKey(key)} />
        </SpatialChapter>

        <SpatialChapter id="contact" chapterNum="08" effect="portal-zoom">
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
