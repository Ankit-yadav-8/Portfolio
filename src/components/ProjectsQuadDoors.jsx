import React, { useState } from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * 4-Door Interactive 3D Project Portals
 * Clicking any project swings all 4 doors open in 3D and zooms inside the chamber
 */
export default function ProjectsQuadDoors({ onOpenProject }) {
  const [filter, setFilter] = useState('all');
  const [openingKey, setOpeningKey] = useState(null);

  const visibleProjects = PROJECTS_LIST.filter(
    (p) => filter === 'all' || p.category.includes(filter)
  );

  const handleDoorEnter = (projectKey) => {
    if (openingKey) return;
    setOpeningKey(projectKey);
    audioEngine.playDoorVaultOpen();

    setTimeout(() => {
      onOpenProject(projectKey);
      setTimeout(() => {
        setOpeningKey(null);
      }, 300);
    }, 440);
  };

  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">🚪</span>
          <span>EPISODE GUIDE • 4-DOOR INTERACTIVE VAULTS</span>
        </div>
        <h2 className="section-heading">
          Featured <span className="highlight-silver">Projects</span>
        </h2>
        <p className="section-subtext">
          Click any project&apos;s <strong>4-Door Portal</strong> to swing open the glass vault and step inside for full architecture details.
        </p>
      </div>

      <div className="projects-filter-bar">
        {[
          { key: 'all', label: 'All Episodes (6)' },
          { key: 'winner', label: 'Award Winners 🏆' },
          { key: 'fullstack', label: 'Full-Stack & Node' },
          { key: 'campus', label: 'IIT Roorkee Apps' }
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
            onClick={() => {
              audioEngine.playClick();
              setFilter(tab.key);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="projects-showcase-grid">
        {visibleProjects.map((proj) => {
          const isOpen = openingKey === proj.key;
          return (
            <div
              key={proj.key}
              id={proj.domId}
              className={`quad-door-card ${isOpen ? 'doors-open' : ''}`}
              role="button"
              tabIndex={0}
              onMouseEnter={() => audioEngine.playHover()}
              onClick={() => handleDoorEnter(proj.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleDoorEnter(proj.key);
                }
              }}
            >
              {/* Interior Preview Revealed When Doors Swing Open */}
              <div className="qd-interior-layer">
                <div className="qd-int-badge">ENTERING EPISODE {proj.doorNum}</div>
                <h4>{proj.enterTitle}</h4>
                <p>{proj.enterSubtitle}</p>
              </div>

              {/* Physical 4-Door Structure */}
              <div className="qd-doors-assembly">
                <div className="qd-door door-tl">
                  <span>{proj.epCode}</span>
                </div>
                <div className="qd-door door-tr">
                  <span>{proj.doorTagRight}</span>
                </div>
                <div className="qd-door door-bl">
                  <span>{proj.doorTagLeft}</span>
                </div>
                <div className="qd-door door-br">
                  <span>ENTER →</span>
                </div>
                <div className="qd-center-seal" aria-hidden="true">
                  <span>{proj.doorNum}</span>
                </div>
              </div>

              {/* Outer Facade */}
              <div className="qd-facade-content">
                <div className="pc-head">
                  <span className={`pc-badge ${proj.badgeType}`}>{proj.badgeText}</span>
                  <span className="pc-status live">{proj.statusText}</span>
                </div>
                <h3 className="pc-title">{proj.title}</h3>
                <p className="pc-snippet">{proj.snippet}</p>
                <div className="pc-tech">
                  {proj.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="qd-enter-hint">Click 4 Doors to Step Inside ↗</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
