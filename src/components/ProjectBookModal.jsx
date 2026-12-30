import React, { useEffect } from 'react';
import { PROJECTS_DOORS } from '../data/portfolioData';

/**
 * Inside-the-Book Project Room View
 * Shows project visuals, details, highlights, tools, Live Link, GitHub Link, and "Back to books"
 */
export default function ProjectBookModal({ projectKey, onClose }) {
  const project = PROJECTS_DOORS.find((p) => p.key === projectKey);
  const isOpen = Boolean(project);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`book-room-backdrop ${isOpen ? 'open' : ''}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label={project ? project.title : 'Project Details'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="book-room-panel">
        <div className="brp-topbar">
          <button type="button" className="brp-back-btn" onClick={onClose}>
            ← Back to books
          </button>
          {project && <span className="brp-vol">VOLUME {project.doorNumber} • ARCHIVE ROOM</span>}
        </div>

        {project && (
          <div className="brp-content-grid">
            <div className="brp-visual-col">
              <div className="brp-image-frame">
                <img src={project.image} alt={project.title} className="brp-image" />
              </div>
              <div className="brp-links-row">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-series-play brp-link-btn"
                >
                  Live Preview ↗
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-series-skip brp-link-btn"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="brp-details-col">
              <span className="brp-badge">{project.badge}</span>
              <h2 className="brp-title">{project.title}</h2>
              <p className="brp-desc">{project.description}</p>

              <h3 className="brp-subhead">SYSTEM HIGHLIGHTS</h3>
              <ul className="brp-highlights">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <h3 className="brp-subhead">BUILT WITH</h3>
              <div className="brp-tools-wrap">
                {project.tools.map((t) => (
                  <span key={t} className="brp-tool-pill">
                    {t}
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
