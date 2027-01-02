import React, { useEffect, useRef, useState } from 'react';
import { SKILLS_UNIVERSE_NODES } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

/**
 * Interactive 3D Technology Universe
 * - Connected orbital 3D node constellation rendered in Ice Silver (#d9e1e8) & Burgundy (#8a0c24 / #d82b52)
 * - Hovering any node illuminates connected edges and expands rich skill details live
 */
export default function SkillsUniverse() {
  const [activeCluster, setActiveCluster] = useState('All');
  const [hoveredNode, setHoveredNode] = useState(SKILLS_UNIVERSE_NODES[0]);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);
  const rotRef = useRef(0);

  const visibleNodes = SKILLS_UNIVERSE_NODES.filter(
    (n) => activeCluster === 'All' || n.cluster === activeCluster
  );

  // Draw glowing 3D connected node lattice behind interactive pills
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animId = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      animId = requestAnimationFrame(draw);
      rotRef.current += 0.004;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const angle = rotRef.current + mouseTilt.x * 0.45;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const projected = visibleNodes.map((n) => {
        const rx = n.x * cosA - n.z * sinA;
        const rz = n.x * sinA + n.z * cosA;
        const depth = 1.6 / (2.2 - rz);
        return {
          ...n,
          sx: w * 0.5 + rx * (w * 0.34) * depth,
          sy: h * 0.5 + (n.y + mouseTilt.y * 0.12) * (h * 0.34) * depth,
          depth
        };
      });

      // Draw connecting constellation edges
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < Math.min(w, h) * 0.55) {
            const isHighlighted =
              hoveredNode && (hoveredNode.id === a.id || hoveredNode.id === b.id);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = isHighlighted
              ? 'rgba(216, 43, 82, 0.72)'
              : 'rgba(217, 225, 232, 0.18)';
            ctx.lineWidth = isHighlighted ? 1.8 : 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      projected.forEach((p) => {
        const isActive = hoveredNode && hoveredNode.id === p.id;
        const r = (isActive ? 7.5 : 4.2) * Math.max(0.75, p.depth * 0.75);
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? '#d82b52' : '#d9e1e8';
        ctx.shadowBlur = isActive ? 18 : 8;
        ctx.shadowColor = isActive ? '#d82b52' : '#d9e1e8';
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [visibleNodes, hoveredNode, mouseTilt]);

  return (
    <div
      className="skills-universe-stage"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setMouseTilt({
          x: ((e.clientX - r.left) / r.width - 0.5) * 2,
          y: ((e.clientY - r.top) / r.height - 0.5) * 2
        });
      }}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
    >
      <div className="su-filter-row">
        {['All', 'Frontend', 'Backend', 'Database', 'Other & Core'].map((cl) => (
          <button
            key={cl}
            type="button"
            className={`filter-tab ${activeCluster === cl ? 'active' : ''}`}
            onClick={() => {
              audioEngine.playFilterSwitch();
              setActiveCluster(cl);
            }}
          >
            {cl}
          </button>
        ))}
      </div>

      <div className="su-constellation-shell">
        <canvas ref={canvasRef} className="su-webgl-canvas" aria-hidden="true" />

        <div className="su-nodes-cloud">
          {visibleNodes.map((node, idx) => {
            const isSelected = hoveredNode && hoveredNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                className={`su-node-pill ${isSelected ? 'is-expanded' : ''}`}
                onMouseEnter={() => {
                  audioEngine.playSkillShimmer(idx);
                  setHoveredNode(node);
                }}
                onFocus={() => setHoveredNode(node)}
                onClick={() => {
                  audioEngine.playSkillShimmer(idx);
                  setHoveredNode(node);
                }}
              >
                <span className="sun-dot" />
                <span className="sun-label">{node.label}</span>
              </button>
            );
          })}
        </div>

        {hoveredNode && (
          <div className="su-inspector-hud" aria-live="polite">
            <div className="sui-meta">
              <span className="sui-cluster">{hoveredNode.cluster}</span>
              <span className="sui-pulse">ACTIVE NODE</span>
            </div>
            <h4 className="sui-title">{hoveredNode.label}</h4>
            <p className="sui-desc">{hoveredNode.summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
