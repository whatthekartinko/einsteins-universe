import { Rocket, Timer, Ruler, Zap, ArrowRight } from 'lucide-react';

interface Concept {
  icon: typeof Rocket;
  title: string;
  body: string;
}

const concepts: Concept[] = [
  {
    icon: Rocket,
    title: 'The Two Postulates',
    body: 'Special relativity rests on just two ideas. First, the laws of physics are identical for everyone moving at constant velocity — there is no experiment that can tell you you are "truly still". Second, light in a vacuum travels at exactly 299,792,458 m/s for every observer, no matter how fast they or the source are moving. Those two simple statements force us to give up common sense about time and space.',
  },
  {
    icon: Timer,
    title: "Time Dilation: Moving Clocks Run Slow",
    body: 'Because light speed is fixed, a "light clock" on a moving spaceship — a pulse bouncing between two mirrors — traces a longer diagonal path as seen from the ground. Since light never speeds up, each tick takes longer. This is not an illusion or a mechanical quirk: time itself genuinely passes more slowly for the traveler. GPS satellites must correct for this daily, or your maps would drift by kilometers.',
  },
  {
    icon: Ruler,
    title: 'Length Contraction',
    body: 'Space stretches and squeezes too. A spaceship flying past you appears shortened along its direction of motion — and to the pilot, it is your cities that look compressed. There is nothing "wrong" with either viewpoint; length is simply not absolute. At 87% of light speed, objects shrink to half their resting length.',
  },
  {
    icon: Zap,
    title: "E = mc²: The World's Most Famous Equation",
    body: 'Energy equals mass times the speed of light squared. The squaring of that enormous number means a tiny pinch of mass holds a staggering amount of energy — about 9 × 10¹⁶ joules per kilogram. It powers the Sun, which converts millions of tons of mass into light every second, and it explains why nuclear reactions release so much more energy than chemical ones.',
  },
];

export default function SpecialRelativityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      {/* Header */}
      <header className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-electric-500/40 bg-electric-500/10">
          <Rocket className="h-8 w-8 text-electric-400" />
        </div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-electric-400">Chapter 01</p>
        <h1 className="font-display text-4xl font-bold text-white glow-text sm:text-5xl">Special Relativity</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Published in 1905 — Einstein's "miracle year" — special relativity overthrew Newton's
          absolute space and time. Here is what it says, in plain language.
        </p>
      </header>

      {/* Concepts */}
      <div className="mt-14 space-y-6">
        {concepts.map(({ icon: Icon, title, body }, i) => (
          <article
            key={title}
            className="glass-panel group p-7 transition-all duration-300 hover:border-electric-500/40 sm:p-8"
          >
            <div className="flex items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-electric-500/30 bg-electric-500/10 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6 text-electric-400" />
              </span>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm text-electric-500/70">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">{title}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Light clock illustration */}
      <section className="glass-panel mt-10 p-7 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-white">The Light Clock, Visualized</h2>
        <p className="mt-2 text-sm text-slate-400">
          A photon bounces between mirrors. Left: at rest, the path is vertical. Right: from the
          ground, the moving clock's photon travels a longer diagonal path — so each tick lasts
          longer. Time dilation, in one picture.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <figure className="rounded-xl border border-space-700/50 bg-space-900/50 p-4">
            <svg viewBox="0 0 200 220" className="mx-auto w-full max-w-[220px]">
              <defs>
                <linearGradient id="photon1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <rect x="70" y="30" width="60" height="10" rx="3" fill="#274086" stroke="#38bdf8" strokeOpacity="0.6" />
              <rect x="70" y="180" width="60" height="10" rx="3" fill="#274086" stroke="#38bdf8" strokeOpacity="0.6" />
              <line x1="100" y1="40" x2="100" y2="180" stroke="url(#photon1)" strokeWidth="2.5" strokeDasharray="6 5" />
              <circle cx="100" cy="60" r="5" fill="#fbbf24">
                <animate attributeName="cy" values="60;160;60" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x="100" y="212" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">Clock at rest</text>
            </svg>
          </figure>
          <figure className="rounded-xl border border-space-700/50 bg-space-900/50 p-4">
            <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[240px]">
              <rect x="30" y="30" width="60" height="10" rx="3" fill="#274086" stroke="#38bdf8" strokeOpacity="0.6" />
              <rect x="30" y="180" width="60" height="10" rx="3" fill="#274086" stroke="#38bdf8" strokeOpacity="0.6" />
              <rect x="120" y="30" width="60" height="10" rx="3" fill="#274086" stroke="#7c3aed" strokeOpacity="0.6" />
              <rect x="120" y="180" width="60" height="10" rx="3" fill="#274086" stroke="#7c3aed" strokeOpacity="0.6" />
              <line x1="60" y1="40" x2="60" y2="180" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="6 5" />
              <line x1="150" y1="40" x2="150" y2="180" stroke="#a78bfa" strokeWidth="2" strokeDasharray="6 5" opacity="0.25" />
              <line x1="60" y1="40" x2="150" y2="180" stroke="#a78bfa" strokeWidth="2.5" strokeDasharray="6 5" />
              <circle cx="60" cy="60" r="5" fill="#fbbf24">
                <animate attributeName="cy" values="60;160;60" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle r="5" fill="#fbbf24">
                <animate attributeName="cx" values="60;150" dur="1s" repeatCount="indefinite" />
                <animate attributeName="cy" values="60;160" dur="1s" repeatCount="indefinite" />
              </circle>
              <text x="105" y="212" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">Rest vs. moving observer</text>
            </svg>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <div className="mt-12 text-center">
       <a href="/physics-lab/" className="btn-primary">
          Try the Time Dilation Calculator <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
