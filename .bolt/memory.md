# Project memory

## Product intent & audience

- Dual-purpose app: developer portfolio for **Karthik Piriyar Senthilkumar** (primary landing page) plus the preserved "Einstein's Universe" educational experience (relativity + Einstein's life for beginners).
- Portfolio is software-development-focused: About Me (beginner developer, learns by building), skill cards (JavaScript/TypeScript, React, Tailwind, Node.js, Vite, SQL), featured-project section, tech stack section.
- Audience shifted: homepage targets recruiters/visitors evaluating the developer; physics pages retain general-public/student audience.

## Brand personality & voice

- Developer-forward voice on landing page (code-stats strip, "Live & fully functional" badge); physics pages keep the awe-inspired, beginner-friendly but rigorous science tone.
- Everything free — no paid services, subscriptions, or APIs.

## Visual design & UX direction

- Dark navy space theme with blue/purple accents, star animations, nebula glows — consistently applied across portfolio and physics pages.
- SPA with hash routing (`#/page`); portfolio is root `#/`, physics home moved to `#/universe`.
- In-page anchor links conflict with hash routing — implement section scrolling (e.g. playground) via JS scroll, not `#anchor` hrefs.
- Coding Playground extracted into a shared reusable component, embedded on both portfolio homepage and its standalone page.
- Top nav pattern (desktop): five primary items always visible (Portfolio, Einstein's Universe, Special Relativity, General Relativity, Physics Lab) + a "More" dropdown for secondary items (Coding Playground, Einstein's Biography, Knowledge Quiz). Dropdown closes on selection and outside click; "More" button shows active highlight when on one of its pages. Mobile uses the existing collapsible hamburger listing all sections. This pattern solves label truncation on MacBook screens; preserve icons, colors, pill links, active highlights when touching nav.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; per `.bolt/prompt`: `@/` imports, lucide-react icons, no extra UI packages.
- All client-side, in-memory state; no auth, database, or external services.
- Playground runs JS in-browser (no sandbox); errors caught and shown inline in red; 4 preloaded examples (hello world, sunlight travel time, time dilation/Lorentz factor, planet light-distances).
- No existing pages/features removed; nav relabeled so "Einstein's Universe" points to `#/universe`. Typecheck and production build pass.
- Navigation-only changes are preferred for layout fixes — user explicitly scoped a nav redesign; all eight destinations kept intact and route-verified.

## Open questions & assumptions

- Eval-based execution lacks sandbox isolation — fine for trusted demo content; reconsider if user-supplied code sharing is added.
- Quiz content (10 questions, 3 difficulty tiers) is author-written; should be reviewed/expanded.
- Mobile behavior of visualizers, star animations, and code editor untested beyond responsive defaults; nav dropdown behavior on mobile unverified (mobile uses hamburger instead).
- Possible additions: more lab simulations (length contraction, E=mc²), larger quiz bank, more playground examples, more portfolio projects.