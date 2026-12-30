import React from 'react';
import { CONTACT_INFO } from '../data/portfolioData';

/**
 * STAGE 5 — FINALE
 * Paired with the 3D reflective hallway doorway & walking silhouette in WorldScene3D:
 * "LET'S BUILD" headline + frosted contact links + "Watch again" trigger
 */
export default function FinaleSection({ onReplayOpening }) {
  return (
    <section className="world-section finale-series-section" id="contact">
      <div className="finale-glass-card">
        <span className="ws-kicker">EPISODE 05 • SEASON FINALE</span>
        <h2 className="finale-headline">{CONTACT_INFO.headline}</h2>
        <p className="finale-subline">{CONTACT_INFO.subline}</p>

        <div className="finale-links-grid">
          <a href={`mailto:${CONTACT_INFO.email}`} className="finale-link-tile">
            <span className="flt-lbl">EMAIL</span>
            <strong className="flt-val">{CONTACT_INFO.email}</strong>
          </a>

          <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`} className="finale-link-tile">
            <span className="flt-lbl">PHONE</span>
            <strong className="flt-val">{CONTACT_INFO.phone}</strong>
          </a>

          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="finale-link-tile"
          >
            <span className="flt-lbl">GITHUB</span>
            <strong className="flt-val">github.com/Ankit-yadav-8 ↗</strong>
          </a>

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="finale-link-tile"
          >
            <span className="flt-lbl">LINKEDIN</span>
            <strong className="flt-val">Connect on LinkedIn ↗</strong>
          </a>
        </div>

        <div className="finale-actions">
          <button type="button" className="btn-series-play" onClick={onReplayOpening}>
            <span>↺ Watch again</span>
          </button>
          <a
            href="#hero"
            className="btn-series-skip"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
