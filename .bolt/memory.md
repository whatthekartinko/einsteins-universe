# Project memory

## Product intent & audience

- "Einstein's Universe": educational web app teaching special/general relativity and Einstein's life to beginners, with interactive physics tools.
- Six pages: Home, Special Relativity, General Relativity, Interactive Physics Lab, Biography, Knowledge Quiz.
- Audience: general public / students with no physics background; explanations must be scientifically accurate yet accessible.

## Brand personality & voice

- Premium, futuristic, awe-inspired science tone; playful but rigorous ("mind-blowing facts", "myths, busted" framing).
- Beginner-friendly explanations paired with accurate physics (real Lorentz-factor math, real dates 1879–1955).

## Visual design & UX direction

- Dark navy space background; electric blue and purple accents; twinkling stars, shooting stars, drifting nebula glows.
- Custom animated SVG scientific illustrations: photon light-clock (time dilation), "cosmic trampoline" (curved grid with orbiting planet), orbiting electrons in hero.
- SPA with hash-based routing (`#/page`), shared nav + shell components; scroll-animated timeline on Biography page.
- Interactive components: sliders for velocity/mass, live-computed results, presets (airliner, ISS, near-light speeds), rotating Einstein quotes, quiz with difficulty levels, instant feedback, answer review, restart.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Tailwind; per `.bolt/prompt`: `@/` imports, lucide-react icons only, no extra UI packages.
- All state in-memory; no database, no auth, no paid/external services — keeps app lightweight and fully client-side.
- Quiz and calculator results computed live in-browser (Lorentz factor, mass-slider-driven grid curvature and probe orbit speed).
- Build and typecheck pass; first complete version delivered.

## Open questions & assumptions

- Assumed hash routing suffices (no server/router lib); may switch to react-router if deep links/SEO matter.
- Quiz content (10 questions, 3 difficulty tiers) is author-written; accuracy should be reviewed/expanded.
- Mobile behavior of visualizers and star animations untested beyond responsive layout defaults.
- Possible future additions: more lab simulations (length contraction, E=mc²), quiz question bank growth.