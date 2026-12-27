import { useState } from 'react';
import { Orbit, RotateCcw, MousePointerClick, Zap } from 'lucide-react';

/**
 * Visualizes spacetime curvature as an interactive deformable grid.
 * Physics: the grid sags proportionally to mass (schematic, like the classic
 * trampoline analogy — depth scaled for visibility, not to real scale).
 */
export default function CurvatureVisualizer() {
  const [mass, setMass] = useState(5); // 1..10
  const [orbiting, setOrbiting] = useState(true);

  // Sag depth in SVG units, grows with mass
  const sag = (mass / 10) * 90;
  const center = { x: 210, y: 105 };

  const gridLines = [0, 1, 2, 3, 4, 5, 6]; // 7 horizontal lines
  const verticalLines = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // 9 vertical lines

  const horizontalPath = (row: number) => {
    const baseY = 25 + row * 32;
    const proximity = 1 - Math.abs(baseY - center.y) / 140;
    const localSag = Math.max(0, proximity) * sag;
    return `M 20 ${baseY} Q 210 ${baseY + localSag} 400 ${baseY}`;
  };

  const verticalPath = (col: number) => {
    const baseX = 20 + col * 45;
    return `M ${baseX} 20 Q ${baseX} 105 ${baseX} 190`;
  };

  const starRadius = 8 + mass * 1.6;
  const glowRadius = starRadius * 2.1;

  return (
    <section className="glass-panel p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-nebula-500/30 bg-nebula-500/10">
          <Orbit className="h-5 w-5 text-nebula-400" />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold text-white">Spacetime Curvature Visualizer</h2>
          <p className="text-xs text-slate-400">Add mass — watch the fabric of space bend.</p>
        </div>
      </div>

      {/* Mass control */}
      <div className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <label htmlFor="mass" className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Zap className="h-4 w-4 text-nebula-400" />
            Central mass
          </label>
          <span className="font-mono text-sm font-semibold text-nebula-300">
            {mass.toFixed(1)} solar masses
          </span>
        </div>
        <input
          id="mass"
          type="range"
          min={1}
          max={10}
          step={0.5}
          value={mass}
          onChange={(e) => setMass(parseFloat(e.target.value))}
          className="lab-slider"
        />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-500">
          <span>1 — small star</span>
          <span>10 — massive star</span>
        </div>
      </div>

      {/* Visualization */}
      <figure className="mt-6 overflow-hidden rounded-xl border border-space-700/50 bg-space-950/70 p-2">
        <svg viewBox="0 0 420 210" className="mx-auto w-full" role="img" aria-label="Deformable spacetime grid with a central star">
          <defs>
            <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="wellShade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Curvature shading under the mass */}
          <ellipse cx={center.x} cy={center.y + sag * 0.5} rx={90 + sag} ry={sag * 0.9 + 18} fill="url(#wellShade)" />

          {/* Grid */}
          <g stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1" fill="none">
            {gridLines.map((r) => (
              <path key={`h${r}`} d={horizontalPath(r)} />
            ))}
            {verticalLines.map((c) => (
              <path key={`v${c}`} d={verticalPath(c)} />
            ))}
          </g>

          {/* Photon deflected by curvature, when orbiting is toggled off */}
          {!orbiting && (
            <path d={`M 20 40 Q 210 ${40 + sag * 0.9} 400 40`} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="5 4" fill="none" opacity="0.7" />
          )}

          {/* Central mass */}
          <circle cx={center.x} cy={center.y + sag * 0.5} r={glowRadius} fill="url(#starGlow)" />
          <circle
            cx={center.x}
            cy={center.y + sag * 0.5}
            r={starRadius}
            fill="#fbbf24"
            className="transition-all duration-300"
          />

          {/* Orbiting probe */}
          {orbiting && (
            <circle r="6" fill="#7dd3fc">
              <animateMotion
                dur={`${Math.max(4, 11 - mass * 0.6)}s`}
                repeatCount="indefinite"
                path={`M 210 45 C ${210 + 150} 45 ${210 + 150} ${105 + sag * 0.5} 210 ${105 + sag * 0.5} C ${210 - 150} ${105 + sag * 0.5} ${210 - 150} 45 210 45 Z`}
              />
            </circle>
          )}

          <text x="210" y="204" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            {orbiting ? 'A probe follows the curve — the straightest path in bent spacetime' : 'A light ray bends as it passes the mass'}
          </text>
        </svg>
      </figure>

      {/* Controls */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setOrbiting((v) => !v)}
          className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
            orbiting
              ? 'border-electric-400/60 bg-electric-500/15 text-electric-300'
              : 'border-space-600/60 bg-space-800/40 text-slate-400 hover:text-slate-200'
          }`}
        >
          {orbiting ? 'Probe: orbiting' : 'Mode: light ray'}
        </button>
        <button onClick={() => setMass(5)} className="btn-ghost !px-4 !py-2 text-xs">
          <RotateCcw className="h-3.5 w-3.5" /> Reset mass
        </button>
        <span className="ml-auto hidden items-center gap-1.5 text-xs text-slate-500 sm:flex">
          <MousePointerClick className="h-3.5 w-3.5" /> Drag the slider to change mass
        </span>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-nebula-500/20 bg-nebula-500/5 p-4">
        <Orbit className="mt-0.5 h-4 w-4 shrink-0 text-nebula-400" />
        <p className="text-sm leading-relaxed text-slate-300">
          What you see is the classic "rubber sheet" picture: heavier objects deform the grid more,
          and moving objects follow that deformation. In full general relativity the sheet is
          four-dimensional and time is curved too — that time curvature is what actually pulls
          objects together. The depths here are exaggerated for visibility.
        </p>
      </div>
    </section>
  );
}
