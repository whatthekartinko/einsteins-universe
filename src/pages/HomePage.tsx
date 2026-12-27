import { Atom, Rocket, Orbit, FlaskConical, User, Brain, ArrowRight, Timer, Waves, Scale, Compass, Lightbulb } from 'lucide-react';

const explorations = [
  {
    href: '/special-relativity',
    icon: Rocket,
    title: 'Special Relativity',
    desc: 'Discover how space and time bend to keep the speed of light constant for everyone — and why moving clocks tick slower.',
    tint: 'from-electric-500/20 to-electric-500/5 border-electric-500/30',
  },
  {
    href: '/general-relativity',
    icon: Orbit,
    title: 'General Relativity',
    desc: 'Gravity is not a force but the curvature of spacetime itself. Mass tells spacetime how to bend; spacetime tells mass how to move.',
    tint: 'from-nebula-500/20 to-nebula-500/5 border-nebula-500/30',
  },
  {
    href: '/lab',
    icon: FlaskConical,
    title: 'Interactive Physics Lab',
    desc: 'Fly a spaceship near light speed with the time dilation calculator and sculpt spacetime with the curvature visualizer.',
    tint: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
  },
  {
    href: '/biography',
    icon: User,
    title: "Einstein's Biography",
    desc: 'From a patent clerk in Bern to the most famous scientist alive — the life, the breakthroughs, and the legacy.',
    tint: 'from-amber-500/20 to-amber-500/5 border-amber-500/30',
  },
  {
    href: '/quiz',
    icon: Brain,
    title: 'Knowledge Quiz',
    desc: 'Ten questions from beginner to expert. How well do you know the universe Einstein revealed?',
    tint: 'from-rose-500/20 to-rose-500/5 border-rose-500/30',
  },
];

const facts = [
  { icon: Timer, value: '299,792,458 m/s', label: 'The speed of light — the cosmic speed limit nothing can exceed.' },
  { icon: Waves, value: '1915', label: 'The year Einstein published General Relativity, rewriting gravity.' },
  { icon: Scale, value: 'E = mc²', label: 'Mass and energy are two faces of the same thing.' },
  { icon: Compass, value: '1919', label: 'A solar eclipse proved starlight bends around the Sun.' },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-36 text-center sm:px-6 lg:px-8 lg:pt-44">
        <div className="mb-8 animate-float-y">
          <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
            <div className="absolute inset-0 rounded-full border border-electric-500/30 animate-spin-slow" style={{ animationDuration: '12s' }}>
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-electric-400 shadow-[0_0_14px_rgba(56,189,248,0.9)]" />
            </div>
            <div className="absolute inset-4 rounded-full border border-nebula-500/40 animate-spin-slow" style={{ animationDuration: '8s', animationDirection: 'reverse' }}>
              <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-nebula-400 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
            </div>
            <div className="absolute inset-0 rounded-full bg-electric-500/10 blur-2xl animate-pulse-glow" />
            <Atom className="h-16 w-16 text-electric-300 sm:h-20 sm:w-20" />
          </div>
        </div>

        <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-electric-400 sm:text-sm">
          An interactive journey through space &amp; time
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight text-white glow-text sm:text-6xl lg:text-7xl">
          EINSTEIN'S <span className="accent-gradient">UNIVERSE</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Step into the mind of the physicist who reimagined reality itself. Learn relativity from
          zero, play with the equations in a hands-on lab, and test your knowledge among the stars.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#/lab" className="btn-primary">
            Enter the Physics Lab <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#/special-relativity" className="btn-ghost">
            Start Learning
          </a>
        </div>
      </section>

      {/* Facts strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, value, label }) => (
            <div key={value} className="glass-panel group p-6 transition-all duration-300 hover:border-electric-500/50 hover:shadow-lg hover:shadow-electric-500/10">
              <Icon className="mb-3 h-6 w-6 text-electric-400 transition-transform duration-300 group-hover:scale-110" />
              <div className="font-mono text-lg font-semibold text-white">{value}</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Exploration cards */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Chart Your <span className="accent-gradient">Course</span>
          </h2>
          <p className="mt-3 text-slate-400">Five destinations, one universe. No physics background required.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {explorations.map(({ href, icon: Icon, title, desc, tint }) => (
            <a
              key={href}
              href={`#${href}`}
              className={`glass-panel group flex flex-col bg-gradient-to-br p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-electric-500/10 ${tint}`}
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-space-900/60">
                <Icon className="h-6 w-6 text-slate-100 transition-transform duration-300 group-hover:scale-110" />
              </span>
              <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-electric-300">
                Explore <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          ))}

          {/* Quote card */}
          <div className="glass-panel flex flex-col justify-center bg-gradient-to-br from-space-800/40 to-space-900/40 p-7">
            <Lightbulb className="mb-4 h-6 w-6 text-amber-300" />
            <blockquote className="font-display text-lg italic leading-relaxed text-slate-200">
              "The important thing is not to stop questioning. Curiosity has its own reason for existing."
            </blockquote>
            <cite className="mt-4 font-mono text-xs uppercase tracking-widest text-slate-500 not-italic">
              — Albert Einstein
            </cite>
          </div>
        </div>
      </section>
    </div>
  );
}
