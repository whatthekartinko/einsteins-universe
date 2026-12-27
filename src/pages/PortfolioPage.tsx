import { Atom, ArrowRight, Braces, Code2, Cpu, Database, Github, Layers, Linkedin, Mail, Rocket, Server, Sparkles, TerminalSquare } from 'lucide-react';
import CodePlayground from '@/components/playground/CodePlayground';
import { playgroundExamples } from '@/lib/playground';

const skills = [
  { icon: Braces, name: 'JavaScript / TypeScript', note: 'the language behind this site' },
  { icon: Code2, name: 'React', note: 'interactive user interfaces' },
  { icon: Layers, name: 'Tailwind CSS', note: 'design systems & styling' },
  { icon: Server, name: 'Node.js', note: 'learning server-side basics' },
  { icon: Cpu, name: 'Vite', note: 'fast modern builds' },
  { icon: Database, name: 'SQL', note: 'databases — currently learning' },
];

const techStack = [
  { icon: Code2, name: 'React 18', role: 'Builds every page and interactive tool as reusable pieces.' },
  { icon: Braces, name: 'TypeScript', role: 'Catches mistakes before the site ever reaches your browser.' },
  { icon: Layers, name: 'Tailwind CSS', role: 'The dark space theme, glass panels, and responsive layout.' },
  { icon: Rocket, name: 'Vite', role: 'Bundles the whole experience into a fast-loading site.' },
  { icon: TerminalSquare, name: 'Vanilla JS Runner', role: 'Powers the Coding Playground — your code runs safely in the page.' },
  { icon: Atom, name: 'SVG + CSS Animation', role: 'The starfields, photon light-clock, and curved spacetime grid.' },
];

const codeStats = [
  { label: 'Pages built', value: '7' },
  { label: 'Interactive tools', value: '5+' },
  { label: 'Lines of code', value: '3k+' },
  { label: 'External services', value: '0' },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      {/* Hero */}
      <section className="flex flex-col items-center text-center">
        <div className="mb-8 animate-float-y">
          <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
            <div className="absolute inset-0 rounded-full border border-electric-500/30 animate-spin-slow" style={{ animationDuration: '12s' }}>
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-electric-400 shadow-[0_0_14px_rgba(56,189,248,0.9)]" />
            </div>
            <div className="absolute inset-4 rounded-full border border-nebula-500/40 animate-spin-slow" style={{ animationDuration: '8s', animationDirection: 'reverse' }}>
              <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-nebula-400 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
            </div>
            <div className="absolute inset-0 rounded-full bg-electric-500/10 blur-2xl animate-pulse-glow" />
            <Code2 className="h-14 w-14 text-electric-300 sm:h-16 sm:w-16" />
          </div>
        </div>

        <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-electric-400 sm:text-sm">
          Hello, I'm
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight text-white glow-text sm:text-6xl">
          Karthik Piriyar <span className="accent-gradient">Senthilkumar</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Beginner software developer building interactive web experiences — like this very site, a
          fully hand-coded journey through Einstein's universe.
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Try the Coding Playground <ArrowRight className="h-4 w-4" />
          </button>
          <a href="#/explore" className="btn-ghost">
            Explore the Physics Experience
          </a>
        </div>

        {/* Code stats */}
        <div className="mt-14 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {codeStats.map(({ label, value }) => (
            <div key={label} className="glass-panel p-5">
              <div className="font-mono text-2xl font-semibold text-electric-300">{value}</div>
              <div className="mt-1 text-xs text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="mt-24">
        <h2 className="font-display text-3xl font-bold text-white">
          About <span className="accent-gradient">Me</span>
        </h2>
        <div className="glass-panel mt-6 p-7 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto]">
            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                I'm a beginner software developer at the start of my journey into coding. I got
                hooked on programming by a simple question: how does a website <em>do</em> things?
                Not just show text — but calculate, animate, and respond.
              </p>
              <p>
                To answer it, I built <strong className="text-white">Einstein's Universe</strong> —
                a complete educational web application about relativity, with real physics
                calculators, animated scientific illustrations, and a live JavaScript playground.
                Every line of it is hand-written React and TypeScript.
              </p>
              <p>
                I learn by building: picking something I don't understand yet, figuring it out
                piece by piece, and shipping it. This portfolio and the app it lives inside are
                exactly that — proof of work, not just theory.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3 border-space-700/50 lg:border-l lg:pl-8">
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-space-700/60 bg-space-900/50 px-5 py-3.5 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-electric-500/50 hover:text-electric-300">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-space-700/60 bg-space-900/50 px-5 py-3.5 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-electric-500/50 hover:text-electric-300">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href="mailto:hello@example.com" className="flex items-center gap-3 rounded-xl border border-space-700/60 bg-space-900/50 px-5 py-3.5 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-nebula-500/50 hover:text-nebula-300">
                <Mail className="h-4 w-4" /> Contact me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-16">
        <h2 className="font-display text-3xl font-bold text-white">
          What I <span className="accent-gradient">Work With</span>
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ icon: Icon, name, note }) => (
            <div key={name} className="glass-panel group flex items-center gap-4 p-5 transition-all duration-300 hover:border-electric-500/40">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric-500/30 bg-electric-500/10 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5 text-electric-400" />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-white">{name}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-16">
        <h2 className="font-display text-3xl font-bold text-white">
          Featured <span className="accent-gradient">Project</span>
        </h2>
        <div className="glass-panel mt-6 overflow-hidden">
          <div className="relative bg-gradient-to-br from-electric-500/10 via-space-900/60 to-nebula-500/10 p-7 sm:p-10">
            <div className="absolute right-6 top-6 hidden sm:block">
              <Atom className="h-24 w-24 text-electric-500/20 animate-spin-slow" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
              <Sparkles className="h-3 w-3" /> Live & fully functional
            </span>
            <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">Einstein's Universe</h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              An interactive educational web app that teaches special and general relativity to
              complete beginners — and doubles as a demonstration of what one developer can build
              with modern web technology.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Relativity chapters', body: 'Beginner-friendly explanations with animated SVG illustrations, from photon light-clocks to curved spacetime.' },
                { title: 'Interactive Physics Lab', body: 'A time dilation calculator and spacetime visualizer computing real Lorentz-factor math live.' },
                { title: 'Coding Playground', body: 'A working JavaScript editor and terminal-style output, running entirely in the browser.' },
                { title: 'Knowledge Quiz', body: 'Ten questions across three difficulty levels with instant feedback and scoring.' },
              ].map(({ title, body }) => (
                <div key={title} className="rounded-xl border border-space-700/60 bg-space-950/50 p-4">
                  <h4 className="font-display text-sm font-semibold text-electric-300">{title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{body}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#/explore" className="btn-primary !px-5 !py-2.5 text-sm">
                Open the app <ArrowRight className="h-4 w-4" />
              </a>
              <button onClick={() => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' })} className="btn-ghost !px-5 !py-2.5 text-sm">
                See the code playground
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded playground */}
      <section id="playground" className="mt-16 scroll-mt-24">
        <h2 className="font-display text-3xl font-bold text-white">
          Code <span className="accent-gradient">Right Here</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          This is the real playground, embedded on the homepage. Pick an example, edit the code,
          press Run — the same engine that powers the full page.
        </p>
        <div className="mt-6">
          <CodePlayground examples={playgroundExamples} editorHeight="h-[300px]" />
        </div>
      </section>

      {/* Tech stack */}
      <section className="mt-16">
        <h2 className="font-display text-3xl font-bold text-white">
          Built <span className="accent-gradient">With</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          The exact technology behind Einstein's Universe — all free and open source.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map(({ icon: Icon, name, role }) => (
            <div key={name} className="glass-panel p-5 transition-all duration-300 hover:border-nebula-500/40">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-nebula-400" />
                <h3 className="font-display text-sm font-semibold text-white">{name}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explore CTA */}
      <section className="glass-panel mt-16 bg-gradient-to-br from-electric-500/10 via-transparent to-nebula-500/10 p-8 text-center sm:p-12">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Explore the <span className="accent-gradient">Physics Experience</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Everything you just read about is one click away. Fly a spaceship near light speed, bend
          spacetime with your own hands, and test your knowledge among the stars.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: '/special-relativity', label: 'Special Relativity' },
            { href: '/general-relativity', label: 'General Relativity' },
            { href: '/lab', label: 'Physics Lab' },
            { href: '/quiz', label: 'Knowledge Quiz' },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={`#${href}`}
              className="group flex items-center justify-between rounded-xl border border-space-700/60 bg-space-900/50 px-5 py-4 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-electric-500/50 hover:text-electric-300"
            >
              {label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
