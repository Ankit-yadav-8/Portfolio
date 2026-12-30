import React, { useEffect, useRef, useState } from 'react';

/**
 * 3D Scroll-Inside Spatial Chapter Wrapper
 * As user scrolls toward a section, it dives forward from deep Z-space into crystal focus
 */
export default function SpatialChapter({ id, children }) {
  const secRef = useRef(null);
  const frameRef = useRef(null);
  const [inChamber, setInChamber] = useState(false);

  useEffect(() => {
    const updateDepth = () => {
      const sec = secRef.current;
      const frame = frameRef.current;
      if (!sec || !frame) return;

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerDist = (rect.top + Math.min(rect.height, vh) * 0.38 - vh * 0.5) / vh;
      const clamped = Math.max(-1.1, Math.min(1.1, centerDist));
      const absD = Math.abs(clamped);

      const active = absD < 0.58;
      setInChamber(active);

      const zShift = -Math.min(140, absD * 125);
      const scaleVal = Math.max(0.92, 1 - absD * 0.065);
      const rotX = clamped * 4.5;
      const opacityVal = Math.max(0.45, 1 - absD * 0.48);

      frame.style.transform = `perspective(1400px) translateZ(${zShift.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) scale(${scaleVal.toFixed(3)})`;
      frame.style.opacity = opacityVal.toFixed(3);
    };

    window.addEventListener('scroll', updateDepth, { passive: true });
    window.addEventListener('resize', updateDepth);
    updateDepth();

    return () => {
      window.removeEventListener('scroll', updateDepth);
      window.removeEventListener('resize', updateDepth);
    };
  }, []);

  return (
    <section
      ref={secRef}
      className={`section-container spatial-chapter ${inChamber ? 'in-chamber' : ''}`}
      id={id}
    >
      <div ref={frameRef} className="chapter-portal-frame">
        {children}
      </div>
    </section>
  );
}
