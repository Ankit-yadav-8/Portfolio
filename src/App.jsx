import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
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
  hero: { effect: 'silk-page', label: '01 • HERO STAGE' },
  achievements: { effect: 'glass-shutter', label: '02 • ACCOLADES' },
  projects: { effect: 'silk-page', label: '03 • PROJECT VOLUMES' },
  experience: { effect: 'pond-ripple', label: '04 • EXPERIENCE' },
  skills: { effect: 'portal-zoom', label: '05 • SKILLS ARSENAL' },
  about: { effect: 'ink-reveal', label: '06 • ABOUT & IITR' },
  resume: { effect: 'liquid-glass', label: '07 • RESUME & PDF' },
  'terminal-section': { effect: 'glass-shutter', label: '08 • TERMINAL' },
  contact: { effect: 'pond-ripple', label: '09 • CONTACT DESK' }
};

const PAGE_IDS = NAV_SECTIONS.map((s) => s.id);

export default function App() {
  const initialHashId =
    typeof window !== 'undefined' && window.location.hash
      ? window.location.hash.replace('#', '')
      : '';
  const initialSection = PAGE_IDS.includes(initialHashId) ? initialHashId : 'hero';
  const shouldSkipInitially =
    typeof window !== 'undefined' &&
    (window.location.search.includes('skip=1') || initialSection !== 'hero');

  const [introOpen, setIntroOpen] = useState(!shouldSkipInitially);
  const [activeSection, setActiveSection] = useState(initialSection);
  const [pageDirection, setPageDirection] = useState(1);
  const [activeProjectKey, setActiveProjectKey] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(audioEngine.enabled);
  const [isLightweight, setIsLightweight] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [pageTransition, setPageTransition] = useState({ effect: 'silk-page', label: '', tick: 0 });
  const [scrollCharge, setScrollCharge] = useState(0);

  const scrollRatioRef = useRef(0);
  const lastSwitchAtRef = useRef(0);
  const touchStartYRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef(null);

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

  // Keep 3D camera progress synced directly with active chapter index (no vertical scroll)
  useEffect(() => {
    const idx = Math.max(0, PAGE_IDS.indexOf(activeSection));
    scrollRatioRef.current = idx / Math.max(1, PAGE_IDS.length - 1);
  }, [activeSection]);

  const switchToPage = useCallback(
    (targetId, highlightElementId = null) => {
      if (!PAGE_IDS.includes(targetId)) return;
      const nextIdx = PAGE_IDS.indexOf(targetId);
      const currIdx = PAGE_IDS.indexOf(activeSection);

      if (targetId === activeSection) {
        if (highlightElementId) {
          const el = document.getElementById(highlightElementId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      setPageDirection(nextIdx >= currIdx ? 1 : -1);
      lastSwitchAtRef.current = performance.now();

      if (!reducedMotion) {
        const meta = SECTION_TRANSITIONS[targetId] || { effect: 'silk-page', label: '' };
        setPageTransition((prev) => ({
          effect: meta.effect,
          label: meta.label,
          tick: prev.tick + 1
        }));
      }

      setActiveSection(targetId);

      if (highlightElementId) {
        setTimeout(() => {
          const el = document.getElementById(highlightElementId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.remove('terminal-nav-highlight', 'terminal-nav-highlight-gold');
            void el.offsetWidth;
            el.classList.add('terminal-nav-highlight');
            setTimeout(() => el.classList.remove('terminal-nav-highlight'), 3000);
          }
        }, 160);
      }
    },
    [activeSection, reducedMotion]
  );

  // In-Place Scroll / Swipe / Keyboard Chapter Deck Controller (Zero Outer Vertical Scroll)
  useEffect(() => {
    if (introOpen || activeProjectKey || resumeOpen) return undefined;

    const WHEEL_THRESHOLD = 165;
    const STEP_COOLDOWN_MS = 980;

    const tryStep = (dir) => {
      const now = performance.now();
      if (now - lastSwitchAtRef.current < STEP_COOLDOWN_MS) return false;

      const currPanel = document.getElementById(activeSection);
      if (currPanel) {
        const canScrollDown =
          dir > 0 && currPanel.scrollTop + currPanel.clientHeight < currPanel.scrollHeight - 10;
        const canScrollUp = dir < 0 && currPanel.scrollTop > 10;
        if (canScrollDown || canScrollUp) {
          wheelAccumRef.current = 0;
          setScrollCharge(0);
          return false;
        }
      }

      const currIdx = PAGE_IDS.indexOf(activeSection);
      const nextIdx = currIdx + dir;
      if (nextIdx >= 0 && nextIdx < PAGE_IDS.length) {
        wheelAccumRef.current = 0;
        setScrollCharge(0);
        audioEngine.playFilterSwitch();
        switchToPage(PAGE_IDS[nextIdx]);
        return true;
      }
      return false;
    };

    const onWheel = (e) => {
      const now = performance.now();
      if (now - lastSwitchAtRef.current < STEP_COOLDOWN_MS) {
        wheelAccumRef.current = 0;
        setScrollCharge(0);
        return;
      }

      const currPanel = document.getElementById(activeSection);
      if (currPanel) {
        const dir = e.deltaY > 0 ? 1 : -1;
        const canScrollDown =
          dir > 0 && currPanel.scrollTop + currPanel.clientHeight < currPanel.scrollHeight - 10;
        const canScrollUp = dir < 0 && currPanel.scrollTop > 10;
        if (canScrollDown || canScrollUp) {
          wheelAccumRef.current = 0;
          setScrollCharge(0);
          return;
        }
      }

      // Reset accumulator if wheel direction reverses
      if (wheelAccumRef.current !== 0 && Math.sign(wheelAccumRef.current) !== Math.sign(e.deltaY)) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += e.deltaY;
      setScrollCharge(Math.min(1, Math.abs(wheelAccumRef.current) / WHEEL_THRESHOLD));

      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
        setScrollCharge(0);
      }, 360);

      if (Math.abs(wheelAccumRef.current) >= WHEEL_THRESHOLD) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        tryStep(dir);
      }
    };

    const onTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchEnd = (e) => {
      if (touchStartYRef.current == null || !e.changedTouches || !e.changedTouches[0]) return;
      const dy = touchStartYRef.current - e.changedTouches[0].clientY;
      touchStartYRef.current = null;
      if (Math.abs(dy) > 78) {
        tryStep(dy > 0 ? 1 : -1);
      }
    };

    const onKeyDown = (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        tryStep(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        tryStep(-1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSection, introOpen, activeProjectKey, resumeOpen, switchToPage]);

  const handleToggleSound = () => {
    const next = audioEngine.toggle();
    setSoundEnabled(next);
  };

  const handleReplayOpening = () => {
    switchToPage('hero');
    setIntroOpen(true);
  };

  const activeIdx = Math.max(0, PAGE_IDS.indexOf(activeSection));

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

      {/* Light Alabaster Silk + 3D Liquid Glass Bubbles Background Universe */}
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

      {/* Full-Viewport 6-Mode Silk / Glass Optical Page Transition Curtain */}
      <PageTransitionCurtain transitionState={pageTransition} reducedMotion={reducedMotion} />

      {/* Light-Theme Liquid Silk & Rising Bubbles Mouse Overlay */}
      <LiquidCursorOverlay reducedMotion={reducedMotion} />

      <RightGlassNav
        activeSection={activeSection}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenResume={() => setResumeOpen(true)}
        onReplayOpening={handleReplayOpening}
        onNavigateSection={(id) => switchToPage(id)}
      />

      {/* Locked 100vh In-Place Viewport Stage (No Outer Vertical Scrolling) */}
      <main className="viewport-deck-root" id="viewportDeck">
        <SpatialChapter
          id="hero"
          chapterNum="01"
          effect="silk-page"
          isActive={activeSection === 'hero'}
          direction={pageDirection}
          className="deck-hero-chapter"
        >
          <HeroBurnWindows onNavigateSection={(id) => switchToPage(id)} />
        </SpatialChapter>

        <SpatialChapter
          id="achievements"
          chapterNum="02"
          effect="glass-shutter"
          isActive={activeSection === 'achievements'}
          direction={pageDirection}
        >
          <AchievementsSection />
        </SpatialChapter>

        <SpatialChapter
          id="projects"
          chapterNum="03"
          effect="silk-page"
          isActive={activeSection === 'projects'}
          direction={pageDirection}
        >
          <ProjectsBooksSection
            isLightweight={isLightweight}
            onOpenProject={(key) => setActiveProjectKey(key)}
          />
        </SpatialChapter>

        <SpatialChapter
          id="experience"
          chapterNum="04"
          effect="pond-ripple"
          isActive={activeSection === 'experience'}
          direction={pageDirection}
        >
          <ExperienceSection />
        </SpatialChapter>

        <SpatialChapter
          id="skills"
          chapterNum="05"
          effect="portal-zoom"
          isActive={activeSection === 'skills'}
          direction={pageDirection}
        >
          <SkillsSection />
        </SpatialChapter>

        <SpatialChapter
          id="about"
          chapterNum="06"
          effect="ink-reveal"
          isActive={activeSection === 'about'}
          direction={pageDirection}
        >
          <AboutSection />
        </SpatialChapter>

        <SpatialChapter
          id="resume"
          chapterNum="07"
          effect="liquid-glass"
          isActive={activeSection === 'resume'}
          direction={pageDirection}
        >
          <ResumeSection onOpenModal={() => setResumeOpen(true)} />
        </SpatialChapter>

        <SpatialChapter
          id="terminal-section"
          chapterNum="08"
          effect="glass-shutter"
          isActive={activeSection === 'terminal-section'}
          direction={pageDirection}
        >
          <TerminalConsole
            onOpenProject={(key) => setActiveProjectKey(key)}
            onNavigateSection={(secId, highlightId) => switchToPage(secId, highlightId)}
          />
        </SpatialChapter>

        <SpatialChapter
          id="contact"
          chapterNum="09"
          effect="pond-ripple"
          isActive={activeSection === 'contact'}
          direction={pageDirection}
        >
          <ContactSection onReplayOpening={handleReplayOpening} />
        </SpatialChapter>
      </main>

      {/* Bottom In-Place Page Switcher HUD */}
      <div className="deck-pager-hud" aria-label="Chapter Deck Controls">
        <button
          type="button"
          className="dph-btn"
          disabled={activeIdx <= 0}
          onClick={() => switchToPage(PAGE_IDS[activeIdx - 1])}
          aria-label="Previous chapter"
        >
          ↑
        </button>
        <div className="dph-center-col">
          <span className="dph-status">
            CH {String(activeIdx + 1).padStart(2, '0')} / {String(PAGE_IDS.length).padStart(2, '0')} •{' '}
            {NAV_SECTIONS[activeIdx]?.label.toUpperCase()} · SCROLL TO SWITCH
          </span>
          <div className="dph-charge-track" aria-hidden="true">
            <div className="dph-charge-fill" style={{ width: `${Math.round(scrollCharge * 100)}%` }} />
          </div>
        </div>
        <button
          type="button"
          className="dph-btn"
          disabled={activeIdx >= PAGE_IDS.length - 1}
          onClick={() => switchToPage(PAGE_IDS[activeIdx + 1])}
          aria-label="Next chapter"
        >
          ↓
        </button>
      </div>

      <ProjectBookModal
        projectKey={activeProjectKey}
        onClose={() => setActiveProjectKey(null)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
