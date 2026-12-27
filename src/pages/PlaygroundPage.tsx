import { useRef, useState } from 'react';
import { Code2, Play, Eraser, Terminal, FlaskConical, Lightbulb, Info, Zap, Timer, Rocket } from 'lucide-react';

interface Example {
  id: string;
  title: string;
  description: string;
  icon: typeof Zap;
  code: string;
}

const examples: Example[] = [
  {
    id: 'hello-space',
    title: 'Hello, Universe!',
    description: 'Your first program: print messages to the output panel using console.log.',
    icon: Rocket,
    code: `// Welcome to the Coding Playground!
// console.log() prints a message to the output panel.

console.log("Hello, Universe!");

const astronaut = "Einstein";
console.log("Greetings from " + astronaut + "!");

// Try changing the text above, then press Run Code.`,
  },
  {
    id: 'light-speed',
    title: 'How Long Does Sunlight Take to Reach Earth?',
    description: 'Use the real speed of light to compute light\'s travel time from the Sun.',
    icon: Zap,
    code: `// The speed of light in kilometers per second
const SPEED_OF_LIGHT = 299792.458; // km/s

// Average distance from Earth to the Sun
const distanceToSun = 149600000; // km

// time = distance / speed
const travelTimeSeconds = distanceToSun / SPEED_OF_LIGHT;
const travelTimeMinutes = travelTimeSeconds / 60;

console.log("Distance to the Sun: " + distanceToSun.toLocaleString() + " km");
console.log("Travel time: " + travelTimeSeconds.toFixed(1) + " seconds");
console.log("That is about " + travelTimeMinutes.toFixed(2) + " minutes.");

// Try it for the Moon (384,400 km away)!`,
  },
  {
    id: 'time-dilation',
    title: 'Time Dilation Machine',
    description: 'Compute how much a fast spaceship slows time, using the Lorentz factor.',
    icon: Timer,
    code: `// Time dilation: a moving clock runs slow.
// The Lorentz factor: gamma = 1 / sqrt(1 - v^2/c^2)

const C = 299792.458; // speed of light in km/s

function timeDilation(speedKmS, earthYears) {
  const fraction = speedKmS / C;
  const gamma = 1 / Math.sqrt(1 - fraction * fraction);
  const shipYears = earthYears / gamma;
  return { gamma, shipYears };
}

// A ship at 99% of light speed, traveling for 10 Earth years
const result = timeDilation(0.99 * C, 10);

console.log("Lorentz factor: " + result.gamma.toFixed(3));
console.log("Earth years passed: 10");
console.log("Years felt on the ship: " + result.shipYears.toFixed(2));

// Try raising the speed to 0.999 * C and run again!`,
  },
  {
    id: 'photon-echo',
    title: 'Light Distances Table',
    description: 'Use a loop to print how long light takes to reach each planet in the Solar System.',
    icon: Lightbulb,
    code: `// How many minutes does sunlight take to reach each planet?
const SPEED_OF_LIGHT = 299792.458; // km/s

const planets = [
  { name: "Mercury", distanceKm: 57900000 },
  { name: "Venus",   distanceKm: 108200000 },
  { name: "Earth",   distanceKm: 149600000 },
  { name: "Mars",    distanceKm: 227900000 },
  { name: "Jupiter", distanceKm: 778500000 },
];

for (const planet of planets) {
  const minutes = (planet.distanceKm / SPEED_OF_LIGHT) / 60;
  console.log(planet.name.padEnd(8) + " : " + minutes.toFixed(1) + " light-minutes from the Sun");
}

console.log("All of these are just a few hours at light speed.");
console.log("The nearest star? Over 4 years of travel at the SAME speed!");`,
  },
];

// Run user code in this page with a captured console.
// Runs synchronously via new Function; errors are caught and shown in the output.
function executeUserCode(source: string): string[] {
  const lines: string[] = [];
  const format = (value: unknown): string => {
    if (typeof value === 'string') return value;
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  };
  const sandboxConsole = {
    log: (...args: unknown[]) => lines.push(args.map(format).join(' ')),
    warn: (...args: unknown[]) => lines.push('⚠ ' + args.map(format).join(' ')),
    error: (...args: unknown[]) => lines.push('✖ ' + args.map(format).join(' ')),
    info: (...args: unknown[]) => lines.push(args.map(format).join(' ')),
  };

  try {
    const fn = new Function('console', '"use strict";\n' + source);
    fn(sandboxConsole);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    lines.push(`✖ Error: ${message}`);
  }

  return lines;
}

export default function PlaygroundPage() {
  const [code, setCode] = useState(examples[0].code);
  const [output, setOutput] = useState<string[]>([]);
  const [activeExample, setActiveExample] = useState<string>(examples[0].id);
  const [hasRun, setHasRun] = useState(false);
  const outputRef = useRef<HTMLDivElement | null>(null);

  const handleRun = () => {
    const lines = executeUserCode(code);
    setOutput(lines.length > 0 ? lines : ['(No output — add a console.log to print something!)']);
    setHasRun(true);
    requestAnimationFrame(() => {
      outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
    });
  };

  const handleClear = () => {
    setOutput([]);
    setHasRun(false);
  };

  const loadExample = (example: Example) => {
    setCode(example.code);
    setActiveExample(example.id);
    setOutput([]);
    setHasRun(false);
  };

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

      {/* Example programs */}
      <section className="mt-12">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-white">
          <FlaskConical className="h-5 w-5 text-electric-400" />
          Example Programs
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {examples.map(({ id, title, description, icon: Icon }) => (
            <button
              key={id}
              onClick={() => loadExample({ id, title, description, icon: Icon, code: examples.find((e) => e.id === id)!.code })}
              className={`glass-panel group p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-electric-500/50 ${
                activeExample === id ? '!border-electric-500/60 shadow-lg shadow-electric-500/10' : ''
              }`}
            >
              <Icon className={`mb-3 h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${activeExample === id ? 'text-electric-300' : 'text-slate-400'}`} />
              <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Editor + Output */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Editor */}
        <div className="glass-panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-space-700/50 bg-space-900/60 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 font-mono text-xs text-slate-400">mission.js</span>
            </div>
            <Code2 className="h-4 w-4 text-slate-500" />
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            aria-label="JavaScript code editor"
            className="h-[380px] w-full resize-none bg-transparent p-5 font-mono text-sm leading-relaxed text-slate-200 outline-none placeholder:text-slate-600"
            placeholder="// Type your JavaScript here..."
          />
          <div className="flex flex-wrap gap-3 border-t border-space-700/50 bg-space-900/60 px-5 py-4">
            <button onClick={handleRun} className="btn-primary !px-5 !py-2.5 text-sm">
              <Play className="h-4 w-4" /> Run Code
            </button>
            <button onClick={handleClear} className="btn-ghost !px-5 !py-2.5 text-sm">
              <Eraser className="h-4 w-4" /> Clear
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="glass-panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-space-700/50 bg-space-900/60 px-5 py-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-xs text-slate-400">Output</span>
            </div>
            {hasRun && <span className="font-mono text-[11px] text-emerald-400/80">ran successfully</span>}
          </div>
          <div ref={outputRef} className="h-[380px] overflow-y-auto p-5">
            {output.length === 0 ? (
              <p className="font-mono text-sm text-slate-600">
                Press "Run Code" and your results will appear here...
              </p>
            ) : (
              <div className="space-y-1.5">
                {output.map((line, i) => (
                  <p
                    key={i}
                    className={`break-words font-mono text-sm leading-relaxed ${
                      line.startsWith('✖') ? 'text-rose-300' : line.startsWith('⚠') ? 'text-amber-300' : 'text-emerald-300/90'
                    }`}
                  >
                    <span className="mr-2 select-none text-slate-600">{String(i + 1).padStart(2, '0')}</span>
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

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
