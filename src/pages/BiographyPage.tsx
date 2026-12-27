import { useEffect, useRef, useState } from 'react';
import { User, Calendar, Award, Quote, FlaskConical, Globe, XCircle } from 'lucide-react';

interface TimelineEvent {
  year: string;
  title: string;
  body: string;
}

const timeline: TimelineEvent[] = [
  {
    year: '1879',
    title: 'A Late-Talking Boy in Ulm',
    body: 'Albert Einstein is born in Ulm, Germany, on March 14. He speaks late and dislikes rote schoolwork, but a compass given to him at age five sparks a lifelong wonder about invisible forces.',
  },
  {
    year: '1905',
    title: 'The Miracle Year',
    body: 'Working as a patent clerk in Bern, 26-year-old Einstein publishes four papers that each change physics: the photoelectric effect (helping launch quantum theory), Brownian motion (proving atoms exist), special relativity, and E = mc².',
  },
  {
    year: '1915',
    title: 'General Relativity',
    body: 'After a decade of struggle and false starts, Einstein presents his theory of gravity as curved spacetime to the Prussian Academy of Sciences — a feat rivaling anything Newton accomplished.',
  },
  {
    year: '1919',
    title: 'Eclipse Makes Him Famous',
    body: 'Arthur Eddington photographs stars near the eclipsed Sun and finds their light bent exactly as Einstein predicted. Headlines worldwide declare a "revolution in science" and Einstein becomes a global celebrity.',
  },
  {
    year: '1921',
    title: 'The Nobel Prize',
    body: 'Einstein wins the Nobel Prize in Physics — notably awarded for the photoelectric effect, not relativity, which some on the committee still found too controversial.',
  },
  {
    year: '1933',
    title: 'Flight from Germany',
    body: 'As the Nazis rise to power, Einstein — Jewish and outspoken — never returns home. He settles at Princeton\'s Institute for Advanced Study in New Jersey and becomes an American citizen in 1940.',
  },
  {
    year: '1939',
    title: 'The Letter to Roosevelt',
    body: 'Warned that Nazi Germany might build an atomic bomb, Einstein signs a letter to President Roosevelt that helps spark the Manhattan Project — though Einstein himself, a committed pacifist, never worked on it. After the war he called it his "one great mistake."',
  },
  {
    year: '1955',
    title: 'An Unfinished Symphony',
    body: 'Einstein dies on April 18 in Princeton, still working on a unified theory of everything. On his desk: pages of equations, unfinished. Asked earlier what he wanted to know, he had answered simply: "Why is it that I have to be me?"',
  },
];

const quotes = [
  'Imagination is more important than knowledge.',
  'Life is like riding a bicycle. To keep your balance, you must keep moving.',
  'The most beautiful thing we can experience is the mysterious.',
  'Try not to become a man of success, but rather try to become a man of value.',
];

interface Myth {
  myth: string;
  truth: string;
}

const myths: Myth[] = [
  {
    myth: 'He failed math at school.',
    truth: 'A myth. Einstein mastered calculus by 15 and excelled in mathematics and physics. The rumor came from a grading-system change that made top marks look like failures.',
  },
  {
    myth: 'Relativity means "everything is relative."',
    truth: 'The opposite: relativity says the laws of physics and the speed of light are absolute — the same for everyone. It is space and time that bend to make that possible.',
  },
  {
    myth: 'He was a lone genius.',
    truth: 'Einstein built on the work of many mathematicians and physicists, discussed ideas constantly with friends like Michele Besso, and needed help with the math of general relativity from Marcel Grossmann.',
  },
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function TimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`relative pl-10 transition-all duration-700 sm:pl-12 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-electric-500/50 bg-space-900">
        <span className="h-2 w-2 rounded-full bg-electric-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
      </span>
      <div className="font-mono text-sm font-semibold text-electric-400">{event.year}</div>
      <h3 className="mt-1 font-display text-lg font-semibold text-white">{event.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{event.body}</p>
    </div>
  );
}

export default function BiographyPage() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setQuoteIndex((i) => (i + 1) % quotes.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-36">
      <header className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/10">
          <User className="h-8 w-8 text-amber-300" />
        </div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-amber-300">1879 — 1955</p>
        <h1 className="font-display text-4xl font-bold text-white glow-text sm:text-5xl">Albert Einstein</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          The patent clerk who rewrote physics — a story of curiosity, persistence, and a sense of
          wonder that never aged.
        </p>
      </header>

      {/* Rotating quotes */}
      <section className="glass-panel mt-12 flex min-h-[140px] flex-col items-center justify-center p-8 text-center">
        <Quote className="mb-4 h-6 w-6 text-amber-300/70" />
        <blockquote
          key={quoteIndex}
          className="font-display text-lg italic leading-relaxed text-slate-200 transition-opacity duration-500 sm:text-xl"
        >
          "{quotes[quoteIndex]}"
        </blockquote>
        <div className="mt-5 flex gap-2">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setQuoteIndex(i)}
              aria-label={`Quote ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === quoteIndex ? 'w-6 bg-amber-300' : 'w-1.5 bg-slate-600 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-14">
        <div className="mb-8 flex items-center gap-3">
          <Calendar className="h-5 w-5 text-electric-400" />
          <h2 className="font-display text-2xl font-semibold text-white">A Life in Moments</h2>
        </div>
        <div className="relative space-y-10 border-l border-space-700/70 pl-6 sm:pl-8">
          {timeline.map((event, i) => (
            <TimelineItem key={event.year} event={event} index={i} />
          ))}
        </div>
      </section>

      {/* Personality */}
      <section className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          { icon: FlaskConical, title: 'The Thought Experimenter', body: 'Einstein did his greatest work in his head, imagining riding light beams and falling elevators. He trusted imagination as a scientific instrument.' },
          { icon: Globe, title: 'Citizen of the World', body: 'He spoke out for civil rights, pacifism, and a world government, turning his fame into a platform for justice.' },
          { icon: Award, title: 'Reluctant Icon', body: 'He found celebrity absurd but accepted it gracefully, using it to champion science, peace, and the idea that questions matter more than answers.' },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="glass-panel p-6 transition-all duration-300 hover:border-amber-500/40">
            <Icon className="mb-4 h-6 w-6 text-amber-300" />
            <h3 className="font-display text-base font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
          </div>
        ))}
      </section>

      {/* Myth busting */}
      <section className="mt-14">
        <div className="mb-8 flex items-center gap-3">
          <XCircle className="h-5 w-5 text-rose-400" />
          <h2 className="font-display text-2xl font-semibold text-white">Myths, Busted</h2>
        </div>
        <div className="space-y-4">
          {myths.map((m) => (
            <div key={m.myth} className="glass-panel p-6">
              <p className="font-medium text-rose-300">Myth: {m.myth}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                <span className="font-semibold text-emerald-300">Truth: </span>
                {m.truth}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
