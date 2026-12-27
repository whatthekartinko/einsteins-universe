import { Code2, Info } from 'lucide-react';
import CodePlayground from '@/components/playground/CodePlayground';
import { playgroundExamples } from '@/lib/playground';

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      {/* Header */}
      <header className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-electric-500/40 bg-electric-500/10">
          <Code2 className="h-8 w-8 text-electric-400" />
        </div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-electric-400">Laboratory Extension</p>
        <h1 className="font-display text-4xl font-bold text-white glow-text sm:text-5xl">Coding Playground</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Write real JavaScript, run it instantly, and see the result. No setup, no sign-up — just
          code, the same language that powers the calculators in this app.
        </p>
      </header>

      <div className="mt-12">
        <CodePlayground examples={playgroundExamples} />
      </div>

      {/* How JavaScript powers the experiments */}
      <section className="glass-panel mt-10 p-7 sm:p-8">
        <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-white">
          <Info className="h-5 w-5 text-nebula-400" />
          How JavaScript Powers the Experiments
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Every interactive tool on this website — the time dilation slider, the spacetime grid,
          the quiz scoring — is JavaScript running right in your browser. The math you just played
          with is the same math behind them:
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Read the input',
              body: 'When you drag a slider, JavaScript reads the number you chose — a velocity, a mass, a distance.',
            },
            {
              step: '02',
              title: 'Compute the physics',
              body: 'It applies the real formulas, like γ = 1/√(1 − v²/c²), in a few lines just like the Time Dilation Machine example above.',
            },
            {
              step: '03',
              title: 'Update the screen',
              body: 'The result is written back to the page: the numbers change, the grid bends, the probe speeds up — instantly, with no server involved.',
            },
          ].map(({ step, title, body }) => (
            <div key={step} className="rounded-xl border border-space-700/60 bg-space-900/50 p-5">
              <div className="font-mono text-xs text-nebula-400">{step}</div>
              <h3 className="mt-2 font-display text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-start gap-3 rounded-xl border border-electric-500/20 bg-electric-500/5 p-4 text-sm leading-relaxed text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
          <span>
            Everything runs locally on your device — your code never leaves the page. Change an
            example, break it, fix it: that is exactly how physicists experiment too.
          </span>
        </p>
      </section>
    </div>
  );
}
