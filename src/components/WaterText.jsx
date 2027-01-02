import React from 'react';

/**
 * Splits prose/titles into interactive water-buoyant words or characters.
 * Hovering gently lifts & ripples each word as if suspended on water.
 */
export default function WaterText({ text = '', mode = 'word', className = '' }) {
  if (!text) return null;

  if (mode === 'char') {
    const chars = Array.from(text);
    return (
      <span className={`water-text-group ${className}`}>
        {chars.map((ch, idx) =>
          ch === ' ' ? (
            <span key={idx} className="water-space">
              {' '}
            </span>
          ) : (
            <span
              key={idx}
              className="water-char"
              style={{ '--wd': `${(idx % 6) * 40}ms` }}
            >
              {ch}
            </span>
          )
        )}
      </span>
    );
  }

  const words = text.split(' ');
  return (
    <span className={`water-text-group ${className}`}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <span
            className="water-word"
            style={{ '--wd': `${(idx % 5) * 35}ms` }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
}
