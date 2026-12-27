import { FlaskConical, Info } from 'lucide-react';
import TimeDilationCalculator from '@/components/lab/TimeDilationCalculator';
import CurvatureVisualizer from '@/components/lab/CurvatureVisualizer';

export default function LabPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      <header className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10">
          <FlaskConical className="h-8 w-8 text-emerald-400" />
        </div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-emerald-400">Laboratory</p>
        <h1 className="font-display text-4xl font-bold text-white glow-text sm:text-5xl">Interactive Physics Lab</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Two experiments, no equations required. Fly a ship near light speed and sculpt spacetime
          with your own hands — every result is computed from the real formulas.
        </p>
      </header>

      <div className="mt-12 space-y-10">
        <TimeDilationCalculator />
        <CurvatureVisualizer />
      </div>

      <aside className="mt-10 flex items-start gap-3 rounded-2xl border border-space-700/60 bg-space-850/50 p-5">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric-400" />
        <p className="text-sm leading-relaxed text-slate-400">
          Both experiments use exactly the math from the chapters: the Lorentz factor
          γ = 1/√(1 − v²/c²) for time dilation, and the mass–curvature relationship from Einstein's
          field equations for the grid. Nothing is faked — push the slider to 99.99% and see the
          universe freeze.
        </p>
      </aside>
    </div>
  );
}
