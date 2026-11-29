# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

TanStack Start (file-based routing + SSR) on React 19, built with Vite and served by Nitro. Tailwind v4 is imported only for its reset (`@import 'tailwindcss'` in `src/styles/app.css`); page styles are plain CSS in that file. Font is Overpass, self-hosted via `@fontsource/overpass` (imported in `__root.tsx`; the PDF registers the `.woff` files directly). Package manager is Yarn (`packageManager` field pins it).

There is no Astro and no terminal UI in this repo anymore: the Astro site became a TanStack Start terminal, which was then replaced by the network-map portfolio (spec: `docs/superpowers/specs/2026-11-29-network-map-portfolio-design.md`). Older commit diffs are history, not a map of `src/`.

## Commands

- `yarn dev` — Vite dev server.
- `yarn build` — chains `tsx scripts/generate-pdf.tsx` (regenerates `public/resume.pdf` from `src/data/portfolio.ts` via `@react-pdf/renderer`, no browser needed) then `vite build` (client + SSR + Nitro build, plus prerendering `/` and `/resume`). `public/resume.pdf` is gitignored/generated — always produced fresh at build time, never committed. The prerender `filter` in `vite.config.ts` skips paths with a file extension: the crawler follows the hero's `/resume.pdf` link and would otherwise re-save the binary PDF as text, corrupting it.
- `yarn start` — serves the built app from `.output/server/index.mjs` (run `yarn build` first).
- `yarn test` / `yarn test run` — Vitest. Default environment is `node` (see `vite.config.ts`'s `test.environment`); tests that need a DOM opt in per-file with a `// @vitest-environment jsdom` pragma at the top (see `src/components/map/__tests__/network-map.test.tsx`). Only files under `src/**/__tests__/**/*.test.{ts,tsx}` are picked up.
- `npx tsc --noEmit` — typecheck. One pre-existing error is expected: `scripts/generate-pdf.tsx` references a bare `process` (no `@types/node`, which is also why that script resolves files with `new URL(..., import.meta.url)` instead of `createRequire`).

## Architecture

### Data flow

`src/data/portfolio.ts` → `src/lib/network-map/*` (pure, tested) → `src/components/map/*` → `src/routes/*`.

- `portfolio.ts` is the only place content lives: `profile`, `companies[]` (each a map line with `color`, optional `pitch`/`url`/`branchesFrom`, and `roles[]` with map `start`/`end`, `stopLabel`, card `highlights`, résumé `responsibilities` and `tech`), `education`, `graduation`, `certifications`, `skillGroups`, `projects`. Edit content here, never in components or the PDF script.
- `src/lib/network-map/`: `lines.ts` turns companies into lines/runs/stops (gaps over 3 months become dotted runs); `scale.ts` is the piecewise time scale (2020–2023 compressed, a fixed 18 units per month after the 2024 knee, and the stretch from 6 months past the newest stop to Today squeezed into 72 units so the drawing — and its rendered text size — stays bounded however long ago the last deploy was; `layout-horizontal.test.ts` caps the width at 1344 for every month to 2031); `layout-horizontal.ts` / `layout-vertical.ts` produce a `MapLayout` (segments, stops, labels, ticks, Today) for desktop and phones; `details.ts` gives a stop's card content; `place.ts` positions the card beside a stop (flips left at the right edge); `motion.ts` times the load sequence (lines draw in date order via CSS `stroke-dashoffset` on `pathLength=1` paths, stops ping as the draw reaches them, then the hint at `DRAW.hintMs`). It's CSS-only so it plays before hydration, and is skipped under `prefers-reduced-motion`.
- `src/components/map/`: `MapSvg` draws one `MapLayout` (stops are `role="button"` `<g>`s with a 18px hit circle and the one-time load pulse); `StopCard` is the dialog; `NetworkMap` renders both orientations (CSS shows one), owns the open card, the hint chip and Esc/outside-click/focus-return.
- `src/components/home/` holds the other page sections; `HomePage.tsx` composes them (kept out of the route file so the router can code-split it).
- `src/lib/resume.ts` (`resumeExperience`, `resumeYear`) is shared by `src/routes/resume.tsx` and `scripts/generate-pdf.tsx` so the page and the PDF list the same roles in the same order (no video/volunteer roles, newest first).

### The overlap rule

Text overlapping text, stops or lines on the map is the failure the owner flagged most. `overlap.ts`'s `findOverlaps(layout)` estimates label boxes (Overpass ~0.56em per glyph, 0.62em at weight 800) and must return `[]`; the layout tests run it for both orientations at a current and a future Today. Any change to labels, lanes, the scale or data needs those tests green.

### Today: `__BUILD_MONTH__` and `useToday`

`vite.config.ts` defines `__BUILD_MONTH__` ('YYYY-MM' at build; declared in `src/globals.d.ts`). `useToday()` renders with it first (so prerendered HTML hydrates without a mismatch), then switches to the visitor's real month after mount. Ongoing lines extend to Today.

### File routes: `src/routes/`

`__root.tsx` (document shell, `<head>` meta/OG/JSON-LD, Fontsource imports), `index.tsx` (renders `HomePage`), `resume.tsx` (print-ready HTML résumé with styles scoped under `.resume-page`). `src/routeTree.gen.ts` is generated by the TanStack Router Vite plugin — don't hand-edit it.

### Styling

`src/styles/app.css`: tokens on `:root` (`--paper #ffffff`, `--ink #000000`, `--rule #e3e5e7`, `--muted #5b6066`); company line colours come from `companies[].color` and appear only on the map, the "Companies I run" bars, the stop card bar and the résumé bars. Light only. Under 1000px the horizontal map is hidden and the vertical one shown (its labels would otherwise render under ~9px), and the stop card becomes a bottom sheet; the page grids collapse to one column under 820px. Element selectors are scoped (`.sheet h1`, not `h1`) so they don't leak into `/resume`. Copy is sentence case: no ALL CAPS labels, no `·` meta strings, no `→` on links, no pill tags.

### SEO

- `sitemap.xml` is generated at build by TanStack Start (`sitemap` + `pages` in `vite.config.ts`); don't add one to `public/`. `/resume` is `noindex`, so it and `/resume.pdf` are excluded.
- `public/og-image.png` (1200×630) is a static screenshot of the map with the name and title above it. Social networks don't render SVG, so keep it a PNG; re-shoot it when the map changes noticeably (new company or role).
- Favicon: `public/favicon.svg` (an interchange stop on a red line) with PNG/ICO/touch-icon fallbacks rendered from the same geometry.
- Twitter tags use `name=`; JSON-LD has a Person (with `worksFor`) and a plain WebSite. `src/routes/__tests__/head.test.ts` pins these.

## Deployment

Deploys to Vercel; `vercel.json` sets the build/install commands and cache/security headers (no Vercel-specific Nitro preset is configured — the build uses Nitro's default `node-server` preset). Canonical/OG URLs are computed per-route in `__root.tsx`'s `head()` from `SITE_URL = 'https://itsme.dfanso.dev/'`.
