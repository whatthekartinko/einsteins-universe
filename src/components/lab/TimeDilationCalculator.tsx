import { useState } from 'react';
import { Timer, Gauge, Sparkles, RotateCcw, Clock, Info } from 'lucide-react';

const C_KMS = 299792.458; // speed of light, km/s

function gamma(vFraction: number): number {
  return 1 / Math.sqrt(1 - vFraction * vFraction);
}

function formatDuration(hours: number): string {
  if (hours < 1) return `${(hours * 60).toFixed(1)} minutes`;
  if (hours < 48) return `${hours.toFixed(1)} hours`;
  if (hours < 24 * 365) return `${(hours / 24).toFixed(1)} days`;
  return `${(hours / (24 * 365)).toFixed(1)} years`;
}

interface Preset {
  label: string;
  fraction: number;
  note: string;
}

const presets: Preset[] = [
  { label: 'Airliner', fraction: 900 / C_KMS, note: '~900 km/h cruise' },
  { label: 'ISS', fraction: 7.66 / C_KMS, note: 'orbital speed' },
  { label: '0.5 c', fraction: 0.5, note: 'half light speed' },
  { label: '0.99 c', fraction: 0.99, note: 'relativistic' },
];

export default function TimeDilationCalculator() {
  const [fraction, setFraction] = useState(0.5);
  const [travelHours, setTravelHours] = useState(24);

  const g = gamma(fraction);
  const shipTime = travelHours / g;
  const gained = travelHours - shipTime;
  const percent = Math.min(100, fraction * 100);

  return (
    <section className="glass-panel p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric-500/30 bg-electric-500/10">
          <Timer className="h-5 w-5 text-electric-400" />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold text-white">Time Dilation Calculator</h2>
          <p className="text-xs text-slate-400">Drag the slider — watch time slow down.</p>
        </div>
      </div>

      {/* Slider */}
      <div className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <label htmlFor="velocity" className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Gauge className="h-4 w-4 text-electric-400" />
            Spaceship velocity
          </label>
          <span className="font-mono text-sm font-semibold text-electric-300">
            {(fraction * 100).toFixed(fraction < 0.001 ? 4 : 2)}% of light speed
          </span>
        </div>
        <input
          id="velocity"
          type="range"
          min={0}
          max={0.9999}
          step={0.0001}
          value={fraction}
          onChange={(e) => setFraction(parseFloat(e.target.value))}
          className="lab-slider"
        />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-500">
          <span>0 — at rest</span>
          <span>c — light speed</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => setFraction(p.fraction)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                Math.abs(p.fraction - fraction) < 1e-6
                  ? 'border-electric-400/60 bg-electric-500/20 text-electric-300'
                  : 'border-space-600/60 bg-space-800/40 text-slate-400 hover:border-electric-500/40 hover:text-slate-200'
              }`}
            >
              {p.label}
              <span className="ml-1.5 text-slate-500">{p.note}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trip duration */}
      <div className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <label htmlFor="trip" className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Clock className="h-4 w-4 text-electric-400" />
            Trip duration (measured on Earth)
          </label>
          <span className="font-mono text-sm font-semibold text-electric-300">{formatDuration(travelHours)}</span>
        </div>
        <input
          id="trip"
          type="range"
          min={1}
          max={87600}
          step={1}
          value={travelHours}
          onChange={(e) => setTravelHours(parseFloat(e.target.value))}
          className="lab-slider"
        />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-500">
          <span>1 hour</span>
          <span>10 years</span>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-space-700/60 bg-space-900/50 p-4 text-center">
          <div className="text-xs uppercase tracking-wider text-slate-500">Time on Earth</div>
          <div className="mt-2 font-mono text-lg font-semibold text-white sm:text-xl">{formatDuration(travelHours)}</div>
        </div>
        <div className="rounded-xl border border-electric-500/30 bg-electric-500/5 p-4 text-center shadow-[0_0_30px_rgba(56,189,248,0.08)]">
          <div className="text-xs uppercase tracking-wider text-electric-400">Time on Ship</div>
          <div className="mt-2 font-mono text-lg font-semibold text-electric-300 sm:text-xl">{formatDuration(shipTime)}</div>
        </div>
        <div className="rounded-xl border border-nebula-500/30 bg-nebula-500/5 p-4 text-center">
          <div className="text-xs uppercase tracking-wider text-nebula-400">Time Gained</div>
          <div className="mt-2 font-mono text-lg font-semibold text-nebula-300 sm:text-xl">{formatDuration(gained)}</div>
        </div>
      </div>

      {/* Comparison bar */}
      <div className="mt-6">
        <div className="flex justify-between text-[11px] font-medium text-slate-500">
          <span>Earth twin ages</span>
          <span>Ship twin ages</span>
        </div>
        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-space-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-electric-400 to-nebula-500 transition-all duration-300"
            style={{ width: `${Math.max(0.5, (shipTime / travelHours) * 100)}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          The bar shows what fraction of Earth time the ship experiences at this speed.
        </p>
      </div>

      {/* Lorentz factor + equation */}
      <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border border-space-700/60 bg-space-900/50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 shrink-0 text-amber-300" />
          <div>
            <div className="font-mono text-lg text-white">γ = {g.toFixed(g < 10 ? 4 : 2)}</div>
            <div className="text-xs text-slate-500">Lorentz factor: the slowdown multiplier</div>
          </div>
        </div>
        <code className="rounded-lg bg-space-800/80 px-4 py-2 font-mono text-sm text-electric-300">
          Δt′ = Δt × √(1 − v²/c²)
        </code>
      </div>

      {gained > 0.1 && (
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <p className="text-sm leading-relaxed text-slate-300">
            Traveling for {formatDuration(travelHours)} at {percent.toFixed(2)}% of light speed, the
            crew returns <strong className="text-amber-200">{formatDuration(gained)}</strong> younger
            than everyone who stayed home. This is real physics — atomic clocks flown around the
            world in 1971 measured exactly this effect.
          </p>
        </div>
      )}

      <button
        onClick={() => {
          setFraction(0.5);
          setTravelHours(24);
        }}
        className="btn-ghost mt-6 !px-4 !py-2 text-sm"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reset
      </button>
    </section>
  );
}
