import React, { useState } from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';
import WaterText from './WaterText';

/**
 * Projects Showcase — 3D Closed Hardcover Books
 * - Zero crosshairs or middle circles obscuring project titles
 * - Left Burgundy embossed leatherette spine + right/bottom layered paper pages edge
 * - Project badge & full title prominently displayed at the top of the front cover
 * - Clicking opens the hardcover cover cleanly in 3D and steps into the 2-Page Reading Spread
 */
export default function ProjectsBooksSection({ onOpenProject, isLightweight }) {
  const [filter, setFilter] = useState('all');
  const [openingKey, setOpeningKey] = useState(null);

  const visibleProjects = PROJECTS_LIST.filter(
    (p) => filter === 'all' || p.category.includes(filter)
  );

  const handleOpenBook = (projectKey) => {
    if (openingKey) return;
    setOpeningKey(projectKey);
    audioEngine.playDoorVaultOpen();

    setTimeout(
      () => {
        onOpenProject(projectKey);
        setTimeout(() => setOpeningKey(null), 260);
      },
      isLightweight ? 160 : 460
    );
  };

  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">📖</span>
          <span>ANKIT&apos;S JOURNEY • HARDCOVER VOLUMES</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="Featured" /> <span className="highlight-burgundy"><WaterText text="Projects" /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="Click any Closed Project Book to open its cover and read its full architecture spread." />
        </p>
      </div>

      <div className="projects-filter-bar">
        {[
          { key: 'all', label: 'All Volumes (6)' },
          { key: 'winner', label: 'Award Winners 🏆' },
          { key: 'fullstack', label: 'Full-Stack & Node' },
          { key: 'campus', label: 'IIT Roorkee Apps' }
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
            onClick={() => {
              audioEngine.playFilterSwitch();
              setFilter(tab.key);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="books-shelf-grid">
        {visibleProjects.map((proj) => {
          const isOpen = openingKey === proj.key;
          return (
            <div
              key={proj.key}
              id={proj.domId}
              className={`luxury-book-slot ${isOpen ? 'book-opening' : ''}`}
            >
              <button
                type="button"
                className="luxury-book-trigger"
                onMouseEnter={() => audioEngine.playHover()}
                onClick={() => handleOpenBook(proj.key)}
                aria-label={`Open book: ${proj.title}`}
              >
                {/* Interior Revealed Page When Hardcover Swings Open */}
                <div className="lb-inside-page">
                  <span className="lb-inside-vol">{proj.volNum}</span>
                  <strong className="lb-inside-title">Opening Chapters...</strong>
                  <span className="lb-inside-sub">Preparing Architecture Spread</span>
                </div>

                {/* Realistic Stacked Book Pages Edges (Right + Bottom) */}
                <div className="lb-pages-right" aria-hidden="true" />
                <div className="lb-pages-bottom" aria-hidden="true" />

                {/* Closed Front Hardcover (Project Badge & Title Cleanly at Top!) */}
                <div className="lb-front-cover">
                  <div className="lb-spine-left" aria-hidden="true">
                    <span className="lbs-band" />
                    <span className="lbs-num">{proj.shortSpine}</span>
                    <span className="lbs-brand">IITR</span>
                    <span className="lbs-band" />
                  </div>

                  <div className="lb-cover-body">
                    <div className="lbc-top-header">
                      <div className="lbc-meta-line">
                        <span className={`pc-badge ${proj.badgeType}`}>{proj.badgeText}</span>
                        <span className="lbc-vol-tag">{proj.volNum}</span>
                      </div>
                      <h3 className="lbc-project-title">{proj.title}</h3>
                      <div className="lbc-title-rule" />
                    </div>

                    {proj.showCoverPhoto && proj.previewImage && (
                      <div className="lbc-cover-thumb-wrap">
                        <img src={proj.previewImage} alt={proj.title} className="lbc-cover-thumb" />
                      </div>
                    )}

                    <p className="lbc-snippet">{proj.snippet}</p>

                    <div className="lbc-bottom-footer">
                      <div className="pc-tech">
                        {proj.stack.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                      <div className="lbc-clasp-cta">
                        <span>{proj.websiteLabel ? `🌐 ${proj.websiteLabel}` : 'Open Book'}</span>
                        <span className="clasp-arrow">↗</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
              {proj.websiteUrl && (
                <a
                  href={proj.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="lbc-external-pill"
                  onClick={() => audioEngine.playClick()}
                >
                  <span>Visit {proj.websiteLabel} ↗</span>
                </a>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
