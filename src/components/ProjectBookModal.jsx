import React, { useEffect } from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Open 2-Page Book Spread Modal for Selected Project
 */
export default function ProjectBookModal({ projectKey, onClose }) {
  const project = PROJECTS_LIST.find((p) => p.key === projectKey);
  const isOpen = Boolean(project);

  useEffect(() => {
    if (isOpen) {
      const frame = document.getElementById('doorChamberFrame');
      if (frame) frame.scrollTop = 0;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, projectKey, onClose]);

  const handleClose = () => {
    audioEngine.playTone(420, 'sine', 0.1, 0.12);
    onClose();
  };

  return (
    <div
      className={`door-chamber-backdrop ${isOpen ? 'open' : ''}`}
      id="projectModalBackdrop"
      data-lenis-prevent
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="door-chamber-frame book-spread-frame" id="doorChamberFrame" data-lenis-prevent>
        <div className="chamber-top-bar">
          <span className="chamber-breadcrumb">
            {project ? `${project.volNum} • OPEN ARCHITECTURE SPREAD` : ''}
          </span>
          <button type="button" className="chamber-close-btn" id="modalCloseBtn" onClick={handleClose}>
            ← Close Book
          </button>
        </div>

        {project && (
          <div className="book-spread-grid" id="modalDynamicContent">
            {/* Left Page: Cover Visual, Metrics & Links */}
            <div className="bs-page bs-left-page">
              <span className="chamber-badge">{project.deepDive.badge}</span>
              <h2 className="chamber-title">{project.deepDive.title}</h2>
              <p className="chamber-lead">{project.deepDive.lead}</p>

              {project.previewImage && (
                <div className="bs-visual-wrap">
                  <img src={project.previewImage} alt={project.title} className="bs-visual-img" />
                </div>
              )}

              <div className="chamber-metrics-grid">
                {project.deepDive.metrics.map((m) => (
                  <div key={m.lbl} className="chamber-metric-box">
                    <div className="chamber-metric-num">{m.num}</div>
                    <div className="chamber-metric-lbl">{m.lbl}</div>
                  </div>
                ))}
              </div>

              {project.deepDive.problemTitle && (
                <div className="bs-problem-box">
                  <div className="bsp-label">{project.deepDive.problemTitle}</div>
                  <p className="bsp-text">{project.deepDive.problemDesc}</p>
                </div>
              )}

              {project.deepDive.founderPerspective && (
                <div className="bs-quote-box">
                  <div className="bsq-label">FOUNDER PERSPECTIVE</div>
                  <p className="bsq-text">&ldquo;{project.deepDive.founderPerspective}&rdquo;</p>
                </div>
              )}

              <div className="bs-links-row">
                {project.websiteUrl ? (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary-glow"
                    id="campusPointWebsiteLink"
                  >
                    Visit {project.websiteLabel || 'Website'} ↗
                  </a>
                ) : (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary-glow"
                  >
                    View GitHub ↗
                  </a>
                )}
                <button type="button" className="btn-cinematic-glass" onClick={handleClose}>
                  Back to Books
                </button>
              </div>
            </div>

            {/* Center Spine Crease & Right Page: System Architecture & Tech Stack */}
            <div className="bs-page bs-right-page">
              <h4 className="chamber-subhead">Core System Architecture</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {project.deepDive.pillars.map((p) => (
                  <div key={p.title} className="chamber-pillar-card">
                    <div className="chamber-pillar-title">{p.title}</div>
                    <div className="chamber-pillar-desc">{p.desc}</div>
                  </div>
                ))}
              </div>

              <h4 className="chamber-subhead">Engineered With</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {project.deepDive.fullStack.map((s) => (
                  <span key={s} className="chamber-stack-pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
