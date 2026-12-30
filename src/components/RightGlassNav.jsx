import React from 'react';
import { EPISODE_NAV } from '../data/portfolioData';

/**
 * Vertical Glass Episode Menu on the Right Side
 * - No top navbar
 * - Frosted #0B0709 glass, 1px silver border (#D9E1E8), soft burgundy active highlight (#8A0C24)
 * - Compact icon bar on phones
 */
export default function RightGlassNav({ activeSection, onReplayOpening }) {
  const jumpTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className="episode-right-nav" id="rightNavColumn" aria-label="Episode Menu">
      <div className="ern-head">EPISODES</div>

      <nav className="ern-list">
        {EPISODE_NAV.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`ern-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={(e) => jumpTo(e, item.id)}
          >
            <span className="ern-ep">{item.ep}</span>
            <span className="ern-dot" />
            <span className="ern-label">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="ern-divider" />

      <button
        type="button"
        className="ern-replay-btn"
        onClick={onReplayOpening}
        title="Watch Opening Again"
      >
        <span>↺</span>
        <span className="ern-replay-txt">Intro</span>
      </button>
    </aside>
  );
}
