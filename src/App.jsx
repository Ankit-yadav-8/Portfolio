import React, { useEffect, useState } from 'react';
import { EPISODE_NAV, PROFILE } from './data/portfolioData';
import OpeningSequence from './components/OpeningSequence';
import WorldScene3D from './components/three/WorldScene3D';
import RightGlassNav from './components/RightGlassNav';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsBooksSection from './components/ProjectsBooksSection';
import ProjectBookModal from './components/ProjectBookModal';
import FinaleSection from './components/FinaleSection';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeProjectKey, setActiveProjectKey] = useState(null);
  const [isLightweight, setIsLightweight] = useState(false);

  // Adaptive performance: lighter 3D mode on mobile & prefers-reduced-motion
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
    document.body.classList.toggle('intro-locked', !introDone || Boolean(activeProjectKey));
    return () => document.body.classList.remove('intro-locked');
  }, [introDone, activeProjectKey]);

  // Scrollspy for vertical episode menu
  useEffect(() => {
    if (!introDone) return undefined;
    const onScroll = () => {
      const probeY = window.innerHeight * 0.42;
      let current = 'hero';
      for (const item of EPISODE_NAV) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= 80) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [introDone]);

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0 });
    setIntroDone(false);
  };

  return (
    <div className="series-world-shell">
      {!introDone && (
        <OpeningSequence
          isLightweight={isLightweight}
          onComplete={() => setIntroDone(true)}
        />
      )}

      {introDone && (
        <>
          <WorldScene3D isLightweight={isLightweight} />

          <RightGlassNav
            activeSection={activeSection}
            onReplayOpening={handleReplayOpening}
          />

          <main className="series-scroll-main">
            <HeroSection isLightweight={isLightweight} />
            <AboutSection isLightweight={isLightweight} />
            <SkillsSection isLightweight={isLightweight} />
            <ProjectsBooksSection
              isLightweight={isLightweight}
              onOpenProject={(key) => setActiveProjectKey(key)}
            />
            <FinaleSection onReplayOpening={handleReplayOpening} />
          </main>

          <footer className="series-footer">
            <span>© 2026 {PROFILE.displayName} • IIT Roorkee</span>
          </footer>

          <ProjectBookModal
            projectKey={activeProjectKey}
            onClose={() => setActiveProjectKey(null)}
          />
        </>
      )}
    </div>
  );
}
