import { useRef, useState } from 'react';
import { Play, Eraser, Terminal, Code2, FlaskConical } from 'lucide-react';
import { executeUserCode, type Example } from '@/lib/playground';

interface CodePlaygroundProps {
  examples: Example[];
  editorHeight?: string;
}

export default function CodePlayground({ examples, editorHeight = 'h-[380px]' }: CodePlaygroundProps) {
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
    <div>
      {/* Example programs */}
      <section>
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-white">
          <FlaskConical className="h-5 w-5 text-electric-400" />
          Example Programs
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {examples.map((example) => (
            <button
              key={example.id}
              onClick={() => loadExample(example)}
              className={`glass-panel group p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-electric-500/50 ${
                activeExample === example.id ? '!border-electric-500/60 shadow-lg shadow-electric-500/10' : ''
              }`}
            >
              <h3 className="font-display text-sm font-semibold text-white">{example.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{example.description}</p>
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
            className={`${editorHeight} w-full resize-none bg-transparent p-5 font-mono text-sm leading-relaxed text-slate-200 outline-none placeholder:text-slate-600`}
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
          <div ref={outputRef} className={`${editorHeight} overflow-y-auto p-5`}>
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
    </div>
  );
}
