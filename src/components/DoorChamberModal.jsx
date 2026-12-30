import React, { useEffect } from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Inside-the-4-Doors Fullscreen 3D Chamber View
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
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: '#f3a4ba',
                  background: 'rgba(196, 30, 74, 0.2)',
                  border: '1px solid rgba(232, 238, 245, 0.28)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  marginBottom: '10px',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {project.deepDive.badge}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '23px',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.25,
                  marginBottom: '10px'
                }}
              >
                {project.deepDive.title}
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--ice-silver-mid)', lineHeight: 1.65 }}>
                {project.deepDive.lead}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px',
                margin: '18px 0'
              }}
            >
              {project.deepDive.metrics.map((m) => (
                <div
                  key={m.lbl}
                  style={{
                    background: 'rgba(232, 238, 245, 0.05)',
                    border: '1px solid rgba(232, 238, 245, 0.18)',
                    padding: '12px',
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#ffffff'
                    }}
                  >
                    {m.num}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      color: 'var(--ice-silver-dim)',
                      marginTop: '3px',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {m.lbl}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ margin: '18px 0' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  color: '#f3a4ba',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}
              >
                Core System Architecture Inside Vault
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {project.deepDive.pillars.map((p) => (
                  <div
                    key={p.title}
                    style={{
                      background: 'rgba(232, 238, 245, 0.04)',
                      borderLeft: '3px solid var(--burgundy-bright)',
                      padding: '12px 15px',
                      borderRadius: '0 10px 10px 0'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#ffffff',
                        marginBottom: '4px'
                      }}
                    >
                      {p.title}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ice-silver-mid)', lineHeight: 1.55 }}>
                      {p.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '18px' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  color: 'var(--ice-silver)',
                  textTransform: 'uppercase',
                  marginBottom: '8px'
                }}
              >
                Engineered With
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {project.deepDive.fullStack.map((s) => (
                  <span
                    key={s}
                    style={{
                      background: 'rgba(142, 20, 56, 0.24)',
                      border: '1px solid rgba(232, 238, 245, 0.24)',
                      color: 'var(--ice-silver)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10.5px',
                      padding: '4px 10px',
                      borderRadius: '7px'
                    }}
                  >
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
