import React, { useState } from 'react';
import { SKILLS_TILES } from '../data/portfolioData';

/**
 * STAGE 3B — SKILLS SECTION
 * Floating 3D glass tiles that tilt dynamically toward the cursor.
 */
function TiltSkillTile({ skill, isLightweight }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e) => {
    if (isLightweight) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 16,
      ry: (nx - 0.5) * 16,
      gx: nx * 100,
      gy: ny * 100
    });
  };

  return (
    <div
      className="skill-tilt-tile"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(6px)`,
        backgroundImage: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(224, 36, 74, 0.2), rgba(14, 9, 12, 0.72) 65%)`
      }}
    >
      <div className="stt-cat">{skill.category}</div>
      <h3 className="stt-name">{skill.name}</h3>
      <p className="stt-desc">{skill.desc}</p>
    </div>
  );
}

export default function SkillsSection({ isLightweight }) {
  return (
    <section className="world-section skills-series-section" id="skills">
      <div className="ws-header">
        <span className="ws-kicker">EPISODE 03 • ARSENAL</span>
        <h2 className="ws-title">SKILLS</h2>
        <p className="ws-sub">Move your cursor across any frosted glass tile to feel its 3D tilt.</p>
      </div>

      <div className="skills-tilt-grid">
        {SKILLS_TILES.map((sk) => (
          <TiltSkillTile key={sk.name} skill={sk} isLightweight={isLightweight} />
        ))}
      </div>
    </section>
  );
}
