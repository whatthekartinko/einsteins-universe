import { useMemo, useState } from 'react';
import { Brain, CheckCircle2, XCircle, RotateCcw, ChevronRight, Award } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  level: 'Beginner' | 'Explorer' | 'Expert';
}

const QUESTIONS: Question[] = [
  {
    question: 'How fast does light travel in a vacuum?',
    options: ['About 300,000 km per second', 'About 150,000 km per second', 'About 1 million km per second', 'It depends on the observer'],
    answerIndex: 0,
    explanation: 'Light travels at exactly 299,792,458 m/s — about 300,000 km/s — and every observer measures the same value, no matter how they move.',
    level: 'Beginner',
  },
  {
    question: 'According to special relativity, what happens to a clock on a very fast spaceship compared with one on Earth?',
    options: ['It runs faster', 'It runs slower', 'It stays the same', 'It stops entirely'],
    answerIndex: 1,
    explanation: 'Moving clocks run slower (time dilation). The crew ages less than people on Earth — a real, measured effect.',
    level: 'Beginner',
  },
  {
    question: 'What does E = mc² tell us?',
    options: [
      'Energy can turn into mass and vice versa',
      'Electrons orbit the nucleus',
      'Everything is relative',
      'Energy always stays constant',
    ],
    answerIndex: 0,
    explanation: 'Mass and energy are interchangeable. The c² factor means even a tiny mass contains an enormous amount of energy.',
    level: 'Beginner',
  },
  {
    question: 'In general relativity, what is gravity?',
    options: ['A force pulling objects together', 'A magnetic field from stars', 'The curvature of spacetime', 'A type of radiation'],
    answerIndex: 2,
    explanation: 'Mass curves spacetime, and objects simply follow the straightest paths through that curved geometry. No pulling required.',
    level: 'Explorer',
  },
  {
    question: 'Which event in 1919 made Einstein world-famous?',
    options: [
      'He won the Nobel Prize',
      'A solar eclipse confirmed starlight bends around the Sun',
      'He published E = mc²',
      'The first atomic energy experiment',
    ],
    answerIndex: 1,
    explanation: 'During a total eclipse, Arthur Eddington measured starlight bending near the Sun, matching Einstein\'s prediction and making headlines worldwide.',
    level: 'Explorer',
  },
  {
    question: 'What is the "equivalence principle"?',
    options: [
      'All energies are equal',
      'Acceleration and gravity are locally indistinguishable',
      'Mass equals weight everywhere',
      'Time flows equally for everyone',
    ],
    answerIndex: 1,
    explanation: 'In a windowless elevator you cannot tell whether you feel gravity or acceleration. Einstein built general relativity on this insight.',
    level: 'Explorer',
  },
  {
    question: 'Why must GPS satellites correct for relativity?',
    options: [
      'Their clocks tick at different rates than clocks on Earth',
      'Radio waves get tired',
      'Spacecraft vibrate',
      'They do not need any correction',
    ],
    answerIndex: 0,
    explanation: 'GPS satellites move fast (clocks slow, −7 μs/day) and feel weaker gravity (clocks fast, +45 μs/day). Without corrections, positions would drift by kilometers each day.',
    level: 'Explorer',
  },
  {
    question: 'What are gravitational waves?',
    options: ['Radio signals from pulsars', 'Ripples in spacetime itself', 'Ocean tides from the Moon', 'Solar wind gusts'],
    answerIndex: 1,
    explanation: 'Accelerating masses ripple spacetime. LIGO first detected them in 2015 from two colliding black holes over a billion light-years away.',
    level: 'Expert',
  },
  {
    question: 'If you flew to a distant star at 99.9% of light speed and back, what would your friends notice?',
    options: [
      'You aged the same as them',
      'You aged more',
      'You aged much less than them',
      'You would never return',
    ],
    answerIndex: 2,
    explanation: 'At 0.99c the Lorentz factor is about 7, so the crew ages roughly 7 times less. A 70-year round trip for Earth means about 10 years for the crew.',
    level: 'Expert',
  },
  {
    question: 'What problem with Mercury\'s orbit did general relativity solve?',
    options: [
      'Mercury spins too fast',
      'Mercury\'s orbit precesses more than Newton predicted',
      'Mercury has no moons',
      'Mercury is losing mass',
    ],
    answerIndex: 1,
    explanation: 'Mercury\'s closest point to the Sun drifts by 43 arcseconds per century more than Newton\'s laws allow. Einstein\'s curved spacetime explained the excess exactly.',
    level: 'Expert',
  },
];

interface Answered {
  selected: number;
  correct: boolean;
}

const levelColors: Record<Question['level'], string> = {
  Beginner: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
  Explorer: 'text-electric-300 border-electric-500/40 bg-electric-500/10',
  Expert: 'text-rose-300 border-rose-500/40 bg-rose-500/10',
};

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answered[]>([]);
  const [finished, setFinished] = useState(false);

  const question = QUESTIONS[current];
  const score = useMemo(() => answers.filter((a) => a.correct).length, [answers]);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setAnswers((prev) => [...prev, { selected: index, correct: index === question.answerIndex }]);
  };

  const handleNext = () => {
    if (current + 1 >= QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  };

  const scoreMessage = () => {
    const pct = score / QUESTIONS.length;
    if (pct === 1) return { title: 'Perfect — Nobel-worthy!', body: 'A flawless run. Even the patent clerk of Bern would be impressed.' };
    if (pct >= 0.7) return { title: 'Relativistic genius territory', body: 'You have a firm grip on spacetime. A few ripples left to smooth out.' };
    if (pct >= 0.4) return { title: 'Solid orbital velocity', body: 'Good foundation! Revisit the chapters and the lab, then try again.' };
    return { title: 'Welcome to the beginner\'s orbit', body: 'Every physicist starts somewhere. Read the chapters and come back — the universe rewards curiosity.' };
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-28 min-w-0 sm:px-6 lg:px-8 lg:pt-36">
      <header className="min-w-0 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/40 bg-rose-500/10 sm:h-16 sm:w-16">
          <Brain className="h-7 w-7 text-rose-300 sm:h-8 sm:w-8" />
        </div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-rose-300">Final Challenge</p>
        <h1 className="break-words font-display text-3xl font-bold text-white glow-text sm:text-5xl">Knowledge Quiz</h1>
        <p className="mx-auto mt-5 max-w-2xl break-words text-sm leading-relaxed text-slate-400 sm:text-base sm:text-lg">
          Ten questions, three difficulty levels, instant explanations. No time pressure — the
          universe is patient.
        </p>
      </header>

      {!finished ? (
        <section className="glass-panel mt-10 w-full min-w-0 overflow-hidden p-4 sm:mt-12 sm:p-6 md:p-8">
          {/* Progress */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-mono">
              Question {current + 1} / {QUESTIONS.length}
            </span>
            <span className="font-mono">Score: {score}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-space-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-electric-400 to-nebula-500 transition-all duration-500"
              style={{ width: `${((current + (selected !== null ? 1 : 0)) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          {/* Question */}
          <div className="mt-7 flex items-center gap-3">
            <span className={`rounded-full border px-3 py-1 text-[11px] font-medium ${levelColors[question.level]}`}>
              {question.level}
            </span>
          </div>
          <h2 className="mt-4 break-words font-display text-lg font-semibold leading-snug text-white sm:text-2xl">
            {question.question}
          </h2>

          {/* Options */}
          <div className="mt-6 space-y-3">
            {question.options.map((option, i) => {
              const isAnswer = i === question.answerIndex;
              const isChosen = selected === i;
              let cls = 'border-space-600/60 bg-space-800/40 hover:border-electric-500/50 hover:bg-space-800/70';
              if (selected !== null) {
                if (isAnswer) cls = 'border-emerald-500/60 bg-emerald-500/10';
                else if (isChosen) cls = 'border-rose-500/60 bg-rose-500/10';
                else cls = 'border-space-700/50 bg-space-800/20 opacity-60';
              }
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={selected !== null}
                  className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm transition-all duration-200 sm:gap-4 sm:p-4 sm:text-base ${cls} ${selected === null ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <span className="flex min-w-0 items-start gap-3 text-slate-200">
                    <span className="mt-0.5 shrink-0 font-mono text-xs text-slate-500">{String.fromCharCode(65 + i)}</span>
                    <span className="min-w-0 break-words leading-relaxed">{option}</span>
                  </span>
                  {selected !== null && isAnswer && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />}
                  {selected !== null && isChosen && !isAnswer && <XCircle className="h-5 w-5 shrink-0 text-rose-400" />}
                </button>
              );
            })}
          </div>

          {/* Explanation + next */}
          {selected !== null && (
            <div className="mt-6">
              <div className="rounded-xl border border-electric-500/20 bg-electric-500/5 p-4">
                <p className="break-words text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-electric-300">Why: </span>
                  {question.explanation}
                </p>
              </div>
              <div className="mt-5 flex justify-end">
                <button onClick={handleNext} className="btn-primary w-full justify-center !px-5 !py-2.5 text-sm sm:w-auto">
                  {current + 1 >= QUESTIONS.length ? 'See results' : 'Next question'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="glass-panel mt-10 w-full min-w-0 overflow-hidden p-5 text-center sm:mt-12 sm:p-8 md:p-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-electric-500/40 bg-electric-500/10 sm:h-24 sm:w-24">
            <Award className="h-9 w-9 text-electric-300 sm:h-10 sm:w-10" />
          </div>
          <div className="mt-6 break-words font-mono text-4xl font-semibold text-white sm:text-5xl">
            {score}
            <span className="text-2xl text-slate-500">/{QUESTIONS.length}</span>
          </div>
          <h2 className="mt-4 break-words font-display text-xl font-semibold text-white sm:text-2xl">{scoreMessage().title}</h2>
          <p className="mx-auto mt-3 max-w-md break-words text-sm leading-relaxed text-slate-400 sm:text-base">
            {scoreMessage().body}
          </p>

          {/* Per-question review */}
          <div className="mt-8 space-y-2 text-left">
            {QUESTIONS.map((q, i) => {
              const a = answers[i];
              return (
                <div
                  key={i}
                  className={`flex min-w-0 items-start gap-3 rounded-xl border p-3.5 text-sm ${
                    a.correct ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-rose-500/30 bg-rose-500/5'
                  }`}
                >
                  {a.correct ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <div className="min-w-0">
                    <p className="break-words leading-relaxed text-slate-200">{q.question}</p>
                    {!a.correct && (
                      <p className="mt-1 break-words text-xs leading-relaxed text-slate-400">
                        Correct answer: <span className="text-emerald-300">{q.options[q.answerIndex]}</span>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={handleRestart} className="btn-primary mt-8 w-full justify-center sm:w-auto">
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
        </section>
      )}
    </div>
  );
}
