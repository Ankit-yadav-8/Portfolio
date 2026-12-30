import React, { useState } from 'react';
import { PROJECTS_DOORS } from '../data/portfolioData';

/**
 * STAGE 4 — PROJECTS (CLOSED 3D HARDCOVER BOOKS)
 * - Clean closed-book presentation: NO crosshairs or center badges blocking text
 * - Project badge & name sit cleanly at the top of the front hardcover
 * - Left burgundy spine + right/bottom layered book page edges
 * - Clicking swings the front cover open in 3D and walks into that project's room
 */
export default function ProjectsBooksSection({ onOpenProject, isLightweight }) {
  const [openingKey, setOpeningKey] = useState(null);

  const handleOpenBook = (key) => {
    if (openingKey) return;
    setOpeningKey(key);
    setTimeout(
      () => {
        onOpenProject(key);
        setTimeout(() => setOpeningKey(null), 260);
      },
      isLightweight ? 160 : 520
    );
  };

  return (
    <section className="world-section projects-series-section" id="projects">
      <div className="ws-header">
        <span className="ws-kicker">EPISODE 04 • ARCHIVE VOLUMES</span>
        <h2 className="ws-title">PROJECTS</h2>
        <p className="ws-sub">
          Select any closed volume to open its cover and step inside that project&apos;s room.
        </p>
      </div>

      <div className="books-corridor-grid">
        {PROJECTS_DOORS.map((proj, idx) => {
          const isOpening = openingKey === proj.key;
          return (
            <div
              key={proj.key}
              className={`closed-book-slot ${isOpening ? 'is-opening' : ''}`}
              style={{ '--corridor-shift': `${Math.abs(idx - 1.5) * 14}px` }}
            >
              <button
                type="button"
                className="closed-book-trigger"
                onClick={() => handleOpenBook(proj.key)}
                aria-label={`Open ${proj.title}`}
              >
                {/* Inside Open Pages Glimpse */}
                <div className="book-inner-pages">
                  <span className="bip-tag">VOLUME {proj.doorNumber}</span>
                  <strong className="bip-enter">ENTERING ROOM →</strong>
                </div>

                {/* Right & Bottom Stacked Closed Book Pages Edge */}
                <div className="book-edge-right" aria-hidden="true" />
                <div className="book-edge-bottom" aria-hidden="true" />

                {/* Swinging Front Hardcover (Project Name & Info cleanly on top) */}
                <div className="book-front-cover">
                  <div className="book-spine-left" aria-hidden="true">
                    <span className="bs-band" />
                    <span className="bs-vol">{proj.doorNumber}</span>
                    <span className="bs-band" />
                  </div>

                  <div className="book-cover-face">
                    <div className="bcf-top-block">
                      <span className="bcf-badge">{proj.badge}</span>
                      <h3 className="bcf-title">{proj.title}</h3>
                    </div>

                    <p className="bcf-desc">{proj.description}</p>

                    <div className="bcf-bottom-block">
                      <div className="bcf-tools">
                        {proj.tools.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="bcf-cta">Open Volume →</div>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
