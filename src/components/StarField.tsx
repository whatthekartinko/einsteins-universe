import { useMemo } from 'react';

interface Star {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function StarField({ count = 90 }: { count?: number }) {
  const stars = useMemo<Star[]>(() => {
    const rand = seededRandom(42);
    return Array.from({ length: count }, () => ({
      left: `${(rand() * 100).toFixed(2)}%`,
      top: `${(rand() * 100).toFixed(2)}%`,
      size: rand() > 0.85 ? 3 : rand() > 0.5 ? 2 : 1.4,
      delay: `${(rand() * 4).toFixed(2)}s`,
      duration: `${(2.5 + rand() * 3.5).toFixed(2)}s`,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep space gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(39,64,134,0.35),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(124,58,237,0.18),transparent_55%)]" />

      {/* Twinkling stars */}
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
            boxShadow: star.size > 2 ? '0 0 8px rgba(255,255,255,0.8)' : undefined,
          }}
        />
      ))}

      {/* Shooting stars */}
      <div
        className="absolute h-px w-40 bg-gradient-to-r from-transparent via-electric-300 to-transparent"
        style={{ top: '18%', left: '-10%', transform: 'rotate(18deg)', animation: 'shoot 9s ease-in infinite 2s' }}
      />
      <div
        className="absolute h-px w-32 bg-gradient-to-r from-transparent via-nebula-300 to-transparent"
        style={{ top: '55%', left: '-8%', transform: 'rotate(14deg)', animation: 'shoot 13s ease-in infinite 7s' }}
      />

      {/* Drifting nebula orbs */}
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-nebula-600/10 blur-3xl animate-float-y" />
      <div className="absolute -right-24 top-2/3 h-80 w-80 rounded-full bg-electric-500/10 blur-3xl animate-float-y" style={{ animationDelay: '2s' }} />
    </div>
  );
}
