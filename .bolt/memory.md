# Project memory

## Product intent & audience

- Dual-purpose app: developer portfolio for **Karthik Piriyar Senthilkumar** (root page) plus the preserved "Einstein's Universe" educational experience (relativity + Einstein's life for beginners).
- Portfolio is software-development-focused: About Me, skill cards (JavaScript/TypeScript, React, Tailwind, Node.js, Vite, SQL), featured projects, tech stack.
- Two audiences: recruiters/visitors on the homepage; general-public/students on physics pages.
- Everything free — no paid services, subscriptions, or APIs.

## Brand personality & voice

- Developer-forward voice on landing page (code-stats strip, "Live & fully functional" badge); physics pages keep an awe-inspired, beginner-friendly but rigorous science tone.

## Visual design & UX direction

- Dark navy space theme with blue/purple accents, star animations, nebula glows — consistent across portfolio and physics pages.
- Top nav (desktop): five primary items (Portfolio, Einstein's Universe, Special Relativity, General Relativity, Physics Lab) + "More" dropdown (Coding Playground, Einstein's Biography, Knowledge Quiz). Dropdown closes on selection/outside click; "More" highlights active. Mobile uses collapsible hamburger. Preserve icons, colors, pill links, active highlights when touching nav.
- Coding Playground is a shared reusable component embedded on homepage and standalone page.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; per `.bolt/prompt`: `@/` imports, lucide-react icons, no extra UI packages.
- All client-side, in-memory state; no auth, database, or external services.
- Hash routing (`#/page`); portfolio at `#/`, physics home at `#/universe`. No hash-anchor hrefs — section scrolling done via JS.
- Playground runs JS via eval (no sandbox); errors shown inline in red; 4 preloaded examples.
- No pages/features removed; typecheck and production build pass.
- **SEO migration (plan approved pending user confirmation, no files edited yet):**
  - Hash routing blocks per-page indexing; chosen approach is **build-time prerendering** (`vite-plugin-prerender`/`prerender-plugin`, or dependency-free custom script as fallback) — avoids `vite-ssg` restructuring; keeps runtime app unchanged; Cloudflare Pages needs no config changes.
  - Phase 1: prerender real HTML at clean URLs (`/special-relativity/`, `/general-relativity/`, `/quiz/`, `/lab/`) with per-route title/description/canonical/OG tags plus an inline redirect shim to the hash URL. All existing `#/` links keep working untouched.
  - Phase 2 (optional, later): migrate to History API routing + Cloudflare `_redirects` (`/* /index.html 200`); replace `#` prefixes via one shared link helper.
  - `sitemap.xml` generated at build from the same route list as the app (single source of truth), clean URLs only; add `robots.txt`.
  - User constraints: no redesign, no feature removal, don't break Cloudflare Pages deployment, preserve hash nav until migration is approved.

## Open questions & assumptions

- Canonical domain unresolved: `einsteins-universe.pages.dev` (referenced in `og:url`) vs a Netlify URL — must confirm before generating sitemap/canonicals.
- Awaiting user confirmation on: Puppeteer as build-time dev dependency vs dependency-free prerender script; whether clean URLs live at domain root.
- Eval-based execution lacks sandbox isolation — fine for trusted demo content; reconsider if user-supplied code sharing is added.
- Quiz content (10 questions, 3 difficulty tiers) is author-written; should be reviewed/expanded.
- Mobile behavior of visualizers, star animations, and code editor untested beyond responsive defaults; nav dropdown on mobile unverified.
- Possible additions: more lab simulations (length contraction, E=mc²), larger quiz bank, more playground examples, more portfolio projects.
- `vite.config.ts` sets `base: '/einsteins-universe/'` on GitHub Actions — must not leak into Cloudflare environment (root `base: '/'` expected there).