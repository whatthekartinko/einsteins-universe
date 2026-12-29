import { useEffect, useRef, useState } from 'react';
import { Atom, Menu, X, Rocket, Orbit, FlaskConical, User, Brain, Code2, Briefcase, MoreHorizontal, ChevronDown } from 'lucide-react';

export const NAV_ITEMS = [
  { path: '/', label: 'Portfolio', icon: Briefcase },
  { path: '/universe', label: "Einstein's Universe", icon: Atom },
  { path: '/special-relativity', label: 'Special Relativity', icon: Rocket },
  { path: '/general-relativity', label: 'General Relativity', icon: Orbit },
  { path: '/lab', label: 'Physics Lab', icon: FlaskConical },
  { path: '/playground', label: 'Coding Playground', icon: Code2 },
  { path: '/biography', label: "Einstein's Biography", icon: User },
  { path: '/quiz', label: 'Knowledge Quiz', icon: Brain },
];

const PRIMARY_ITEMS = NAV_ITEMS.slice(0, 5);
const MORE_ITEMS = NAV_ITEMS.slice(5);

interface NavigationProps {
  currentPath: string;
}

const linkBase =
  'flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-300';

function linkStyle(isActive: boolean): string {
  return isActive
    ? `${linkBase} bg-electric-500/15 text-electric-300 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.4)]`
    : `${linkBase} text-slate-400 hover:bg-space-800/60 hover:text-slate-100`;
}

export default function Navigation({ currentPath }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  const isActive = (path: string) =>
    path === '/' ? currentPath === '/' : currentPath.startsWith(path);

  const moreActive = MORE_ITEMS.some(({ path }) => isActive(path));

  // Close the More dropdown when clicking outside or navigating
  useEffect(() => {
    if (!moreOpen) return;
    const onClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [moreOpen]);

  useEffect(() => {
    setMoreOpen(false);
  }, [currentPath]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-space-700/40 bg-space-950/75 backdrop-blur-xl">
      <p className="whitespace-nowrap border-b border-space-700/40 px-4 py-1 text-right font-mono text-[10px] leading-4 tracking-wide text-slate-300 sm:text-xs sm:leading-4">
        DEVELOPER: KARTHIK PIRIYAR SENTHILKUMAR
      </p>
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 min-w-0 sm:px-6 lg:px-4 xl:px-6">
        <a href="#/universe" className="group flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric-500/20 to-nebula-500/20 border border-electric-500/40">
            <Atom className="h-5 w-5 text-electric-400 animate-spin-slow" />
          </span>
          <span className="hidden font-display text-sm font-bold tracking-widest uppercase md:inline">
            <span className="text-white">Einstein's</span> <span className="accent-gradient">Universe</span>
          </span>
        </a>

        {/* Desktop: five primary items + More dropdown */}
        <nav className="hidden min-w-0 items-center gap-1 lg:flex" aria-label="Primary">
          {PRIMARY_ITEMS.map(({ path, label, icon: Icon }) => (
            <a key={path} href={`#${path}`} className={linkStyle(isActive(path))}>
              <Icon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">{label}</span>
            </a>
          ))}

          <div ref={moreRef} className="relative shrink-0">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              className={moreActive ? linkBase + ' bg-electric-500/15 text-electric-300 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.4)]' : linkBase}
            >
              <MoreHorizontal className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">More</span>
              <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-space-700/60 bg-space-950/95 shadow-xl shadow-space-950/60 backdrop-blur-xl"
              >
                {MORE_ITEMS.map(({ path, label, icon: Icon }) => (
                  <a
                    key={path}
                    href={`#${path}`}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className={`flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors ${
                      isActive(path)
                        ? 'bg-electric-500/15 text-electric-300'
                        : 'text-slate-300 hover:bg-space-800/70 hover:text-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap">{label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <button
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-space-600/60 text-slate-300 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="max-h-[calc(100vh-6.5rem)] overflow-y-auto border-t border-space-700/40 bg-space-950/95 px-4 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <a
              key={path}
              href={`#${path}`}
              onClick={() => setOpen(false)}
              className={`mt-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive(path)
                  ? 'bg-electric-500/15 text-electric-300'
                  : 'text-slate-300 hover:bg-space-800/60'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
