import { Orbit, Globe, Star, Waves, ArrowRight, CircleDot } from 'lucide-react';

interface Concept {
  icon: typeof Orbit;
  title: string;
  body: string;
}

const concepts: Concept[] = [
  {
    icon: Orbit,
    title: 'From Special to General',
    body: 'Special relativity only covers motion at constant velocity — it says nothing about gravity or acceleration. Einstein spent ten years hunting for a theory that would. His breakthrough came from a thought experiment he called "the happiest thought of my life": a person falling off a roof feels their own weight vanish. Free fall and the absence of gravity are locally indistinguishable.',
  },
  {
    icon: Globe,
    title: 'The Equivalence Principle',
    body: 'Imagine a windowless elevator. If it accelerates "upward" at 9.8 m/s², you feel pressed to the floor exactly as you would in Earth\'s gravity — and a light beam crossing it would appear to bend downward. Einstein\'s leap: if acceleration bends light, gravity must bend light too. Gravity and acceleration are, at their core, the same thing.',
  },
  {
    icon: Star,
    title: 'Spacetime: A Fabric, Not a Stage',
    body: 'General relativity treats space and time as a single four-dimensional fabric that can stretch, sag, and ripple. Mass and energy warp this fabric — a star dimples it like a bowling ball on a trampoline. Planets are not being "pulled"; they simply follow the straightest possible path through curved spacetime. As physicist John Wheeler put it: matter tells spacetime how to curve, and spacetime tells matter how to move.',
  },
  {
    icon: Waves,
    title: 'Proof Written in the Sky',
    body: 'The theory explained a puzzle Mercury\'s orbit had posed for decades, predicted that starlight bends around the Sun (confirmed during the 1919 eclipse, making Einstein world-famous), and forecast gravitational waves — ripples in spacetime — detected a century later in 2015 when two black holes collided a billion light-years away. Every GPS fix you take is corrected by both special and general relativity.',
  },
];

export default function GeneralRelativityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      <header className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-nebula-500/40 bg-nebula-500/10">
          <Orbit className="h-8 w-8 text-nebula-400" />
        </div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-nebula-400">Chapter 02</p>
        <h1 className="font-display text-4xl font-bold text-white glow-text sm:text-5xl">General Relativity</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          In 1915 Einstein redefined gravity — not a force reaching across space, but the very shape
          of space and time. Here is the idea, step by step.
        </p>
      </header>

      <div className="mt-14 space-y-6">
        {concepts.map(({ icon: Icon, title, body }, i) => (
          <article
            key={title}
            className="glass-panel group p-7 transition-all duration-300 hover:border-nebula-500/40 sm:p-8"
          >
            <div className="flex items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-nebula-500/30 bg-nebula-500/10 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6 text-nebula-400" />
              </span>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm text-nebula-500/70">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">{title}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Trampoline illustration */}
      <section className="glass-panel mt-10 p-7 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-white">The Cosmic Trampoline</h2>
        <p className="mt-2 text-sm text-slate-400">
          A heavy ball sags a stretched sheet; a marble rolling nearby curves inward — not because
          it is pulled, but because the sheet guides its path. That sag is spacetime curvature.
        </p>
        <figure className="mt-6 rounded-xl border border-space-700/50 bg-space-900/50 p-4">
          <svg viewBox="0 0 420 200" className="mx-auto w-full max-w-[440px]">
            {/* Grid sheet */}
            <g stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1" fill="none">
              {[0, 1, 2, 3, 4].map((i) => (
                <path
                  key={`h${i}`}
                  d={`M 20 ${30 + i * 35} Q 210 ${30 + i * 35 + (i === 2 ? 55 : i === 1 || i === 3 ? 28 : 8)} 400 ${30 + i * 35}`}
                />
              ))}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const x = 20 + i * 60;
                const sag = Math.abs(i - 3) <= 1 ? (i === 3 ? 45 : 22) : 4;
                return <path key={`v${i}`} d={`M ${x} 30 Q ${x} 100 ${x - (3 - i) * 6} ${165 + sag * 0.2}`} />;
              })}
            </g>
            {/* Central star */}
            <circle cx="210" cy="118" r="26" fill="#fbbf24" opacity="0.9" />
            <circle cx="210" cy="118" r="38" fill="#fbbf24" opacity="0.2" />
            <circle cx="210" cy="118" r="48" fill="#fbbf24" opacity="0.08" />
            {/* Orbiting planet */}
            <circle r="8" fill="#38bdf8">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                path="M 210 60 C 320 60 330 118 210 118 C 90 118 100 60 210 60 Z"
              />
            </circle>
            <text x="210" y="192" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
              Mass curves spacetime; planets follow the curve
            </text>
          </svg>
        </figure>
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-electric-500/20 bg-electric-500/5 p-4">
          <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
          <p className="text-sm leading-relaxed text-slate-300">
            The trampoline is only an analogy — real spacetime curves in four dimensions, including
            time. Near Earth, the curvature of <em>time</em> (clocks lower down tick slower) is what
            pulls you toward the ground.
          </p>
        </div>
      </section>

      <div className="mt-12 text-center">
       <a href="/physics-lab/" className="btn-primary">
          Sculpt Spacetime Yourself <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
