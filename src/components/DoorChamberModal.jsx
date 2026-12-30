import React, { useEffect } from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Inside-the-4-Doors Fullscreen 3D Chamber View (Light Ice-Silver & Deep Burgundy Glass)
 */
export default function DoorChamberModal({ projectKey, onClose }) {
  const project = PROJECTS_LIST.find((p) => p.key === projectKey);
  const isOpen = Boolean(project);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleClose = () => {
    audioEngine.playTone(420, 'sine', 0.1, 0.12);
    onClose();
  };

  return (
    <div
      className={`door-chamber-backdrop ${isOpen ? 'open' : ''}`}
      id="projectModalBackdrop"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="door-chamber-frame" id="doorChamberFrame">
        <div className="chamber-top-bar">
          <span className="chamber-breadcrumb">
            4-DOOR PORTAL • {project ? project.epCode : ''} • INSIDE CHAMBER
          </span>
          <button type="button" className="chamber-close-btn" id="modalCloseBtn" onClick={handleClose}>
            ✕ Close Doors
          </button>
        </div>

        {project && (
          <div className="modal-content" id="modalDynamicContent">
            <div style={{ marginBottom: '18px' }}>
              <span className="chamber-badge">{project.deepDive.badge}</span>
              <h2 className="chamber-title">{project.deepDive.title}</h2>
              <p className="chamber-lead">{project.deepDive.lead}</p>
            </div>

            <div className="chamber-metrics-grid">
              {project.deepDive.metrics.map((m) => (
                <div key={m.lbl} className="chamber-metric-box">
                  <div className="chamber-metric-num">{m.num}</div>
                  <div className="chamber-metric-lbl">{m.lbl}</div>
                </div>
              ))}
            </div>

            <div style={{ margin: '18px 0' }}>
              <h4 className="chamber-subhead">Core System Architecture Inside Vault</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {project.deepDive.pillars.map((p) => (
                  <div key={p.title} className="chamber-pillar-card">
                    <div className="chamber-pillar-title">{p.title}</div>
                    <div className="chamber-pillar-desc">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '18px' }}>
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
