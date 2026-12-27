# Project memory

## Product intent & audience

- "Einstein's Universe": educational web app teaching special/general relativity and Einstein's life to beginners, with interactive physics tools.
- Seven pages: Home, Special Relativity, General Relativity, Interactive Physics Lab, Biography, Knowledge Quiz, and Coding Playground (new).
- Audience: general public / students with no physics background; explanations must be scientifically accurate yet accessible.

## Brand personality & voice

- Premium, futuristic, awe-inspired science tone; playful but rigorous ("mind-blowing facts", "myths, busted" framing).
- Beginner-friendly explanations paired with accurate physics (real Lorentz-factor math, dates 1879–1955, light-speed calculations).

## Visual design & UX direction

- Dark navy space background; electric blue and purple accents; twinkling stars, shooting stars, drifting nebula glows.
- Custom animated SVG scientific illustrations: photon light-clock (time dilation), "cosmic trampoline" (curved grid with orbiting planet), orbiting electrons in hero.
- SPA with hash-based routing (`#/page`), shared nav + shell components; scroll-animated timeline on Biography page.
- Interactive components: sliders for velocity/mass, live-computed results, presets, rotating Einstein quotes, quiz with difficulty levels, instant feedback, answer review, restart.
- Coding Playground: monospace editor panel ("mission.js"), terminal-style output panel with line numbers, red readable error messages, one-click example loader buttons — all matching the space theme.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Tailwind; per `.bolt/prompt`: `@/` imports, lucide-react icons only, no extra UI packages.
- All state in-memory; no database, no auth, no paid/external services — fully client-side.
- Coding Playground executes JavaScript in-browser (no sandbox/eval service); errors caught and displayed inline. Includes 4 preloaded examples: Hello Universe, sunlight travel time (light-speed math), time dilation (Lorentz factor), planet light-distances table — plus an explainer of how JS powers the physics.
- Existing pages preserved; playground added without redesigning prior sections. Typecheck and production build pass.

## Open questions & assumptions

- Assumed hash routing suffices; may switch to react-router if deep links/SEO matter.
- Code execution is plain in-browser eval — no sandbox isolation; fine for trusted demo content but a consideration if user-supplied code is shared.
- Quiz content (10 questions, 3 difficulty tiers) is author-written; accuracy should be reviewed/expanded.
- Mobile behavior of visualizers, star animations, and the code editor untested beyond responsive layout defaults.
- Possible future additions: more lab simulations (length contraction, E=mc²), larger quiz bank, more playground examples.