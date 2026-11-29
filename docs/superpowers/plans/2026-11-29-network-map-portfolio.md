# Network Map Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the terminal portfolio with a one-page site built around a clickable career network map, and restyle `/resume` and the PDF to match.

**Architecture:** All content lives in `src/data/portfolio.ts`. Pure functions in `src/lib/network-map/` turn it into map geometry (horizontal for desktop, vertical for phones) and check that no labels overlap. A `NetworkMap` React component renders that geometry as SVG, with stop buttons, a detail card, a hint and a one-time pulse. The home route composes the map with plain sections. The TanStack Start app, prerendering and the build-time PDF stay; the terminal and everything only it used are deleted.

**Tech Stack:** TanStack Start + React 19, Vite, Vitest (+ jsdom, Testing Library), Tailwind v4 import (styles written as plain CSS in `app.css`), `@fontsource/overpass`, `@react-pdf/renderer`.

**Spec:** `docs/superpowers/specs/2026-11-29-network-map-portfolio-design.md`. Read it first. The reference mockup it names is gitignored and may not exist in your worktree; this plan carries every value you need from it.

## Global Constraints

- Work on branch `feat/network-map` (create it from `main` in Task 1). Commit messages carry **no** `Co-Authored-By` or other Claude attribution (user rule).
- Package manager is Yarn 1 (`yarn add`, `yarn remove`). Commands: `yarn test run`, `npx tsc --noEmit`, `yarn build`.
- Expected typecheck noise: exactly one pre-existing error, the bare `process` in `scripts/generate-pdf.tsx`. Nothing else may error.
- Colours: paper `#ffffff`, ink `#000000`, rule `#e3e5e7`, muted `#5b6066`. Line colours: CD Extreme `#e4002b`, Empite `#f2a900`, KlexD `#00965e`, CodeXeed `#0057b8`, GameXeed `#c6007e`, Fiverr `#6f2c91`, Melstasoft `#a45a2a`, FOSS `#00a3ad`, University `#8a8d8f`. Line colours are used only on the map, the card's top bar, and the company bars in "Companies I run" (plus a thin mark per company on the résumé/PDF).
- Type: Overpass only (weights 400/600/800/900), self-hosted via `@fontsource/overpass`, tabular figures. No Google Fonts requests anywhere.
- Copy rules: sentence case; no ALL-CAPS labels; no "A · B · C" meta strings; no `→` appended to links; no pill tech tags; no em-dash labels. No invented claims. "Usually a reply within a day" must not appear. "coc-attack-bot" must not appear anywhere in `src/` or `scripts/`.
- Light theme only.
- Map: no label may overlap another label, a stop, or a line segment, in either orientation; enforced by `findOverlaps()` tests.
- Supported widths, screenshot-checked for overlaps: 360, 390, 768, 1024, 1280, 1440px. Breakpoint between vertical and horizontal map: 820px.
- Public email `leogavin123@outlook.com`. "Start a project with us" href: `mailto:leogavin123@outlook.com?subject=Project%20enquiry`.

## Review Focus

1. **Time passes without a redeploy:** Today moves to 2027 or later. Ongoing lines must stretch to the new Today with no overlaps, and nothing may be clipped. Pinned by the `today: '2027-12'` overlap cases in Tasks 3 and 4.
2. **Keyboard-only visitor:** Tab reaches every stop, Enter/Space opens its card, Esc closes it and focus returns to that stop. Pinned in Task 5's jsdom test.
3. **A 360px phone:** the vertical map fits with no horizontal scroll, and its columns stay wide enough to tap. Pinned in Task 4 (`width <= 360`, column pitch `>= 32`).
4. **A stop near the right or bottom edge:** its card flips or clamps so it stays inside the map area. Pinned in Task 5's `placeCard` tests.
5. **Reduced motion:** no pulse rings render, and the hint still shows. Pinned in Task 5 with a `matchMedia` mock.

---

## File map

| File | Responsibility |
|---|---|
| `src/data/portfolio.ts` | All content: profile, companies/roles (with map dates, stop labels, card highlights), education, graduation milestone, certifications, skills, projects |
| `src/lib/dates.ts` | `YearMonth` helpers and period formatting |
| `src/lib/network-map/lines.ts` | Portfolio data → `MapLineData[]` (runs, stops, ongoing, branch) |
| `src/lib/network-map/scale.ts` | Piecewise time scale |
| `src/lib/network-map/layout-horizontal.ts` | `MapLineData[]` → desktop `MapLayout` |
| `src/lib/network-map/layout-vertical.ts` | `MapLineData[]` → phone `MapLayout` |
| `src/lib/network-map/overlap.ts` | Label box estimation, `findOverlaps()` |
| `src/lib/network-map/details.ts` | Stop id → card content |
| `src/lib/network-map/place.ts` | Card placement next to a stop |
| `src/lib/network-map/types.ts` | Shared types |
| `src/lib/useToday.ts` | Build month first, real month after hydration |
| `src/components/map/NetworkMap.tsx`, `MapSvg.tsx`, `StopCard.tsx` | The interactive map |
| `src/components/home/*.tsx` | Hero, Built, Companies, Credentials, SiteFooter |
| `src/routes/index.tsx`, `__root.tsx`, `resume.tsx` | Pages and document head |
| `src/styles/app.css` | Design tokens and all page styles |
| `scripts/generate-pdf.tsx` | PDF restyle |

---

### Task 1: Remove the terminal

**Files:**
- Delete: `src/components/terminal/`, `src/components/outputs/`, `src/components/effects/`, `src/lib/commands.tsx`, `src/lib/terminal-reducer.ts`, `src/lib/useTerminal.ts`, `src/lib/input-helpers.ts`, `src/lib/syntax-highlight.ts`, `src/lib/useBootSequence.ts`, `src/lib/useIdleTimer.ts`, `src/lib/useOutputReveal.ts`, `src/lib/github-fetch.ts`, `src/lib/github-server-fn.ts`, all of `src/lib/__tests__/`
- Modify: `src/routes/index.tsx`, `src/routes/__root.tsx` (drop `CrtOverlay` import/usage; body classes → `min-h-screen`), `vite.config.ts` (remove `unplugin-icons` plugin; update the `/resume` prerender comment to say it is listed explicitly as a safety net), `tsconfig.json` (`types` → `["vite/client"]`), `package.json`

- [ ] **Step 1: Branch.** Run `git switch -c feat/network-map`. Expected: `Switched to a new branch 'feat/network-map'`.
- [ ] **Step 2: Delete the files listed above.** Then replace `src/routes/index.tsx` with a placeholder route rendering `<main><h1>Leo Felcianas</h1></main>` (Task 6 replaces it).
- [ ] **Step 3: Remove dependencies.** Run `yarn remove animejs @types/animejs unplugin-icons @iconify-json/lucide @iconify-json/mdi @iconify-json/simple-icons @svgr/core @svgr/plugin-jsx`. First check with `grep -rn "animejs\|~icons\|@svgr" src scripts`: expected no output. If `unplugin-icons` isn't in `package.json` under that name, remove whatever package provides `unplugin-icons/vite`.
- [ ] **Step 4: Verify.** Run `npx tsc --noEmit`: only the known `process` error. Run `yarn test run`: passes with no test files. Run `yarn build`: completes and prerenders `/` and `/resume`.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "chore: remove terminal UI, effects and GitHub stats"`

---

### Task 2: Data model and content

**Files:**
- Create: `src/lib/dates.ts`, `src/lib/__tests__/dates.test.ts`, `src/data/__tests__/portfolio.test.ts`
- Modify: `src/data/portfolio.ts` (rewrite), `src/routes/resume.tsx` and `scripts/generate-pdf.tsx` (only enough to compile against the new shape; restyle is Task 7)

**Interfaces:**
- Produces (`src/lib/dates.ts`):
  - `type YearMonth = string` (format `'YYYY-MM'`)
  - `monthIndex(ym: YearMonth): number` (months since `2000-01`)
  - `formatMonth(ym): string` (`'Aug 2025'`)
  - `formatRange(start: YearMonth, end: YearMonth | null, style: 'card' | 'resume'): string`
  - `currentYearMonth(date?: Date): YearMonth`
- Produces (`src/data/portfolio.ts`):

```ts
export type LineId = 'cdx' | 'empite' | 'klexd' | 'codexeed' | 'gamexeed' | 'fiverr' | 'melsta' | 'foss' | 'uni'
export type RoleKind = 'job' | 'intern' | 'founder' | 'freelance' | 'video' | 'volunteer'
export interface Role {
  id: string; title: string; kind: RoleKind
  stopLabel: string | null          // text under the stop; null = no label
  start: YearMonth; end: YearMonth | null   // null = present
  endStop?: boolean                 // also draw a dot at the role's end (Fiverr SWE only)
  highlights: string[]              // map card, 1 to 5 bullets
  responsibilities: string[]        // résumé/PDF bullets
  tech: string[]
}
export interface Company {
  line: LineId; company: string; color: string
  url?: string; pitch?: string; branchesFrom?: LineId
  roles: Role[]
}
export interface Education {
  id: string; degree: string; institution: string; grade: string; location: string
  start: YearMonth; end: YearMonth; stopLabel: string; highlights: string[]
}
export const profile: { name; title; location; email; linkedin; linkedinHandle; github; githubHandle; portfolio; portfolioHandle; lede; summary }
export const LINE_ORDER: LineId[]   // ['cdx','empite','klexd','codexeed','gamexeed','fiverr','melsta','foss','uni']
export const UNI_LINE: { line: 'uni'; name: 'University'; color: '#8a8d8f' }
export const companies: Company[]
export const education: Education[]
export const graduation: { id: 'grad'; date: '2024-12'; stopLabel: 'First class honours'; title: 'First class honours'; institution: 'University of Plymouth'; highlights: string[] }
export const certifications   // unchanged shape and values
export const skillGroups      // unchanged
export const projects: { name: string; blurb: string; url: string }[]
```

**Content to encode.** Copy it exactly. Résumé `responsibilities` and `tech` come from the current `portfolio.ts` role of the same title (tech as names only). For GameXeed, reuse its highlights as responsibilities.

- `profile`:
  - `title: 'Co-founder | Solution Architect'`
  - `github: 'https://github.com/DFanso'`, `githubHandle: 'github.com/DFanso'`
  - `lede: 'Solution architect and co-founder in Colombo. I design, build and run cloud platforms. Below is the network so far: each line is a company, each stop a role.'`
  - `summary: 'Solution architect and co-founder in Colombo. I design, build and run cloud platforms: Senior Software Engineer at CD Extreme OPC, DevOps Engineer at Empite, and co-founder of CodeXeed, KlexD and GameXeed. First class honours in Software Engineering from the University of Plymouth.'`
  - Other fields: unchanged.
- **CD Extreme OPC** (`cdx`, `#e4002b`): role `cdx`, "Senior Software Engineer", job, stopLabel "Senior engineer", 2026-03 to present.
  - Highlights:
    - "Built the KYC platform for 747Live: document checks and face matching"
    - "Trained and tuned Python models for identity checks and fraud detection"
    - "Load-balanced, auto-scaling infrastructure across Cloudflare and Azure"
    - "Azure DevOps pipelines for the platform and for shipping the ML models"
    - ".NET Core with Clean Architecture, CQRS and EF Core on PostgreSQL"
- **Empite** (`empite`, `#f2a900`):
  - Role `intern`, "Software Engineer Intern", intern, "Intern", 2024-07 to 2024-10. Highlights:
    - "NestJS microservices with Next.js frontends"
    - "Refactored core services to cut latency"
    - "Helped containerise services and improve CI/CD before launch"
  - Role `assoc`, "Associate DevOps Engineer", job, "Associate", 2024-11 to 2025-07. Highlights:
    - "Moved a 13-year-old app onto Docker and ECS; infrastructure cost fell 3×"
    - "Azure infrastructure as code with Terraform and Bash; provisioning 60% faster"
    - "Rescued a project the previous DevOps team dropped and shipped it to production"
    - "Containerised every service with the developers and handled end-of-life upgrades"
  - Role `devops`, "DevOps Engineer", job, "DevOps engineer", 2025-08 to present. Highlights:
    - "Moved a compliance-heavy app from Azure to AWS in one week"
    - "Auto-scaling that cut cost 20% without losing availability"
    - "Load tests with Artillery found Terraform limits; infra now scales 70% further"
    - "Disaster recovery and a move to immutable infrastructure with Terraform"
    - "Faster CI/CD and containerised services"
- **KlexD** (`klexd`, `#00965e`): `url: 'https://klexd.com'`.
  - Pitch: "Custom software, mobile apps and AI automation for startups. Assistants that take repetitive work off your team, and APIs that connect the tools you already use."
  - Role `klexd`, "Co-founder & CTO", founder, "Co-founder, CTO", 2024-10 to present. Highlights:
    - "AI assistants and workflow automation with Python, OpenAI and LangChain"
    - "Mobile and web apps with React Native and Next.js"
    - "REST, GraphQL and ETL pipelines that connect business tools"
    - "Set the team standard: QA, Docker and continuous deployment"
- **CodeXeed** (`codexeed`, `#0057b8`): `url: 'https://codexeed.com'`.
  - Pitch: "Web platforms and security for businesses. We take projects from first workshop to production, and rebuild old Angular and PHP systems as modern services."
  - Role `codexeed`, "Co-founder & CTO", founder, "Co-founder, CTO", 2025-06 to present. Highlights:
    - "Sets the stack and architecture for client projects, discovery to deployment"
    - "Next.js, NestJS and PostgreSQL apps built for 99.9% uptime"
    - "Rebuilds old Angular and PHP systems as modern services"
    - "SEO-ready builds with security designed in"
- **GameXeed** (`gamexeed`, `#c6007e`): `url: 'https://gamexeed.com'`, `branchesFrom: 'codexeed'`.
  - Pitch: "Original Steam games and PSN cards for Sri Lankan gamers, delivered as official gifts with pay-later options. Built and run on CodeXeed's engineering."
  - Role `gamexeed`, "Co-founder", founder, stopLabel `null`, 2026-02 to present. Highlights:
    - "A marketplace for original Steam games and PSN cards in Sri Lanka"
    - "Games arrive as official Steam gifts, so nobody hands over a password"
    - "Pay in instalments with Koko or Payzy"
    - "Runs on CodeXeed engineering; featured by Startup Sri Lanka"
- **Fiverr** (`fiverr`, `#6f2c91`):
  - Role `fiverr-video`, "Video Editor", video, "Video editor", 2020-01 to 2021-05. Highlights:
    - "Edited video for international clients, from raw footage to delivery"
    - "Premiere Pro and After Effects"
  - Role `fiverr-swe`, "Software Engineer", freelance, "Software engineer", 2023-05 to 2025-05, `endStop: true`. Highlights:
    - "Web and mobile apps for clients, requirements to deployment"
    - "Go and Node.js backends, Next.js frontends, on AWS"
- **Melstasoft** (`melsta`, `#a45a2a`): role `melsta`, "Software Engineer Intern", intern, "Intern", 2022-06 to 2022-08. Highlights:
  - "ASP.NET applications in C#"
  - "Queries and data models on MSSQL"
  - "Shipped production features with the senior engineers"
- **FOSS Community NSBM** (`foss`, `#00a3ad`):
  - Role `foss-vol`, "Volunteer", volunteer, "Volunteer", 2020-06 to 2021-06. Highlights:
    - "Helped run community events and open-source initiatives"
  - Role `foss-council`, "Council Member", volunteer, "Council", 2021-06 to 2023-03. Highlights:
    - "Drove open-source initiatives and grew the community"
    - "Organised workshops, events and hackathons"
  - Role `foss-mkt`, "Digital Marketing Team Lead", volunteer, "Marketing lead", 2022-02 to 2023-03. Highlights:
    - "Led the digital marketing team: campaigns and outreach"
    - "Lined up marketing with the council's events"
- **education**:
  - `nsbm`: "Foundation Programme for Bachelor's Degree", NSBM Green University, grade "", Sri Lanka, 2020-03 to 2021-04, stopLabel "Foundation, NSBM". Highlights:
    - "Foundation year leading into the bachelor's degree"
  - `uni`: "BSc in Computer Software Engineering", University of Plymouth, "First Class Honours", "Plymouth, United Kingdom", 2021-06 to 2024-12, stopLabel "BSc, Plymouth". Highlights:
    - "Creative director at the Music Club"
    - "Co-assistant editor at the Media Club"
    - "Digital marketing lead at the FOSS Community"
- **graduation** highlights: "Graduated with first class honours in Computer Software Engineering".
- **projects**:
  - kv: "Keeps API keys away from AI coding agents. Rust, works with any MCP client." `https://github.com/DFanso/key-vault-for-llm`
  - GameXeed: "Steam games and PSN cards for Sri Lankan gamers, with pay-later." `https://gamexeed.com`
  - commit-msg: "Writes your git commit messages from the diff, in the terminal." `https://github.com/DFanso/commit-msg`
  - QuickQuest: "Finds nearby workers for a job and lets you chat with them live." `https://quick-quest.dfanso.dev`

- [ ] **Step 1: Write the failing tests.**
  - `dates.test.ts`:
    - `formatRange('2025-08', null, 'card')` → `'Aug 2025 to today'`
    - `formatRange('2024-12', '2024-12', 'card')` → `'Dec 2024'`
    - `formatRange('2024-11', '2025-07', 'resume')` → `'Nov 2024 – Jul 2025'`
    - `formatRange('2025-08', null, 'resume')` → `'Aug 2025 – Present'`
    - `monthIndex('2001-02') - monthIndex('2000-01')` → `13`
    - `currentYearMonth(new Date(2026, 10, 29))` → `'2026-11'`
  - `portfolio.test.ts`:
    - `LINE_ORDER` equals the nine ids in order.
    - Every company's `line` is in `LINE_ORDER`, and `companies.length === 8`.
    - All role ids, education ids and `'grad'` are unique, and there are exactly 16 of them.
    - Every role and education entry has 1 to 5 highlights.
    - Every `start <= end` when `end` is set.
    - Roles still running are exactly `cdx`, `devops`, `klexd`, `codexeed` and `gamexeed`.
    - `JSON.stringify` of all exports doesn't contain `'coc-attack-bot'` or `'within a day'`.
    - `profile.title === 'Co-founder | Solution Architect'` and `profile.github === 'https://github.com/DFanso'`.
    - The GameXeed company has `branchesFrom: 'codexeed'`.
- [ ] **Step 2: Run them to see them fail.** `yarn test run src/lib src/data`. Expected: FAIL (module/exports missing).
- [ ] **Step 3: Implement `src/lib/dates.ts` and rewrite `src/data/portfolio.ts`** with the content above. Then adapt `resume.tsx` and `generate-pdf.tsx` to compile:
  - Derive each role's period with `formatRange(start, end, 'resume')`.
  - Derive each company's total period from its earliest start and latest end.
  - Use `tech` as strings and drop `typeColor` and icons.
  - The PDF filters out the `video` and `volunteer` kinds.
- [ ] **Step 4: Run the tests and typecheck.** `yarn test run`: PASS. `npx tsc --noEmit`: only the known `process` error.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: new portfolio data model with map dates and card highlights"`

---

### Task 3: Map lines, time scale, horizontal layout, overlap checker

**Files:**
- Create: `src/lib/network-map/types.ts`, `lines.ts`, `scale.ts`, `layout-horizontal.ts`, `overlap.ts`, `details.ts`
- Test: `src/lib/network-map/__tests__/lines.test.ts`, `layout-horizontal.test.ts`, `details.test.ts`

**Interfaces:**
- Consumes: Task 2's `companies`, `education`, `graduation`, `LINE_ORDER`, `UNI_LINE`, `formatRange`, `monthIndex`.
- Produces:

```ts
// types.ts
export interface Box { x: number; y: number; w: number; h: number }
export interface MapLabel { text: string; x: number; y: number; anchor: 'start' | 'middle' | 'end'; size: number; weight: 400 | 600 | 800; rotate?: -90 }
export interface MapRun { start: YearMonth; end: YearMonth | null; dotted: boolean }   // end null = ongoing
export interface MapLineData {
  line: LineId; name: string; color: string; ongoing: boolean; branchesFrom?: LineId
  runs: MapRun[]
  stops: { id: string; detailsId: string; date: YearMonth; label: string | null; interchange: boolean }[]
}
export interface MapStop { id: string; detailsId: string; line: LineId; x: number; y: number; r: number; interchange: boolean; label: MapLabel | null; order: number }
export interface MapSegment { line: LineId; color: string; d: string; dotted: boolean; boxes: Box[] }
export interface MapLayout {
  orientation: 'horizontal' | 'vertical'; width: number; height: number
  segments: MapSegment[]; stops: MapStop[]; lineLabels: MapLabel[]
  ticks: MapLabel[]; gridlines: { x1: number; y1: number; x2: number; y2: number }[]
  today: { x1: number; y1: number; x2: number; y2: number; label: MapLabel }
}
// lines.ts
export function buildMapLines(): MapLineData[]          // ordered by LINE_ORDER
// scale.ts
export function makeTimeScale(o: { start: YearMonth; knee: YearMonth; end: YearMonth; p0: number; pKnee: number; p1: number }): (ym: YearMonth) => number
// layout-horizontal.ts
export function layoutHorizontal(lines: MapLineData[], today: YearMonth): MapLayout
// overlap.ts
export function labelBox(l: MapLabel): Box
export function findOverlaps(layout: MapLayout): string[]   // human-readable descriptions; [] = clean
// details.ts
export interface StopDetails { id: string; color: string; where: string; title: string; highlights: string[] }
export function getStopDetails(id: string): StopDetails | undefined
```

**Rules `buildMapLines` must implement:**
- One `MapLineData` per company, plus University built from `education` and `graduation`.
- Runs:
  - Sort roles by start and merge overlapping or touching roles into one solid run.
  - A gap longer than 3 months between consecutive roles becomes a `dotted: true` run.
  - A line is `ongoing` when any role's `end` is `null`; its last run has `end: null`.
- Stops:
  - One stop per role (or education entry) at its start date, `detailsId` = role id, and `label` = `stopLabel`.
  - Fiverr SWE's `endStop` adds a second stop at its end with the same `detailsId`, the id `fiverr-swe-end`, and `label: null`.
  - University adds the `grad` stop at `2024-12`.
  - GameXeed's stop is `interchange: true`.
- Name: the company name; `'University'` for `uni`; `'FOSS Community NSBM'` for `foss`.

**Rules `layoutHorizontal` must implement:**
- Time scale:
  - `start: '2020-01'`, `knee: '2024-01'`, `end` = today plus 1 month.
  - The 2020 to 2023 band takes about 40% of the plot width; the rest goes to the knee-to-today band.
- Lanes:
  - One lane per line in `LINE_ORDER`, top to bottom.
  - The branch line (GameXeed) leaves its parent's lane at its first stop with a 45° diagonal, then runs horizontally on its own lane.
- Line names:
  - Ongoing lines: name at the right of the Today line (`anchor: 'start'`, vertically centred on the lane, size 16, weight 800).
  - Finished lines: name above the first stop (`anchor: 'start'`, size 16, weight 800).
- Stop labels: below the stop (size 13, weight 400, `anchor: 'middle'`, or `'start'` when the stop sits at the plot's left edge).
- Stops: radius 7; the interchange is radius 12.
- Today: a vertical line with the label `'Today'` above the plot (size 14, weight 800).
- Ticks: one per January, labelled with the year (size 14, weight 600).
- `order` numbers the stops chronologically by date, starting from 0.
- `width` and `height` give the viewBox; everything, labels included, sits inside it.
- Start from these known-legible values:
  - plot x from 60 to Today ≈ 1143 with `viewBox 0 0 1330 600`
  - lane y: cdx 70, empite 130, klexd 200, codexeed 265, gamexeed 315, fiverr 380, melsta 430, foss 480, uni 550
  - The Melstasoft name goes to the left of its stop (`anchor: 'end'`) because its line is only 2 months long.
  - Adjust only as the overlap tests require.

**Rules `labelBox`/`findOverlaps` must implement:**
- Box width = `text.length × size × k`, with k = 0.56 for weight 400/600 and 0.62 for 800. Box height = `size × 1.2`, with the baseline at 80% of the height.
- Swap width and height for `rotate: -90`.
- Report every pair that intersects: label/label, label/stop circle (as a square box), and label/segment.
- Exception: a label may touch the stop it belongs to, within the 4px gap between label and stop.
- Report any label outside `0..width × 0..height`.

- [ ] **Step 1: Write the failing tests.**
  - `lines.test.ts`:
    - Nine lines in `LINE_ORDER` order.
    - Fiverr has runs `[{2020-01..2021-05 solid}, {2021-05..2023-05 dotted}, {2023-05..2025-05 solid}]`.
    - Empite is one solid run from 2024-07 that is ongoing.
    - Ongoing lines are exactly `cdx`, `empite`, `klexd`, `codexeed` and `gamexeed`.
    - GameXeed has `branchesFrom: 'codexeed'` and its stop is `interchange: true`.
    - There are 17 stops in total, and every stop's `detailsId` resolves through `getStopDetails`.
  - `details.test.ts`:
    - `getStopDetails('devops')` → `{ where: 'Empite, Aug 2025 to today', title: 'DevOps Engineer', color: '#f2a900' }` plus 5 highlights.
    - `getStopDetails('grad').where` → `'University of Plymouth, Dec 2024'`.
    - `getStopDetails('nope')` → `undefined`.
  - `layout-horizontal.test.ts`:
    - For `today` in `['2026-11', '2027-12']`: `findOverlaps(layoutHorizontal(buildMapLines(), today))` equals `[]`.
    - At `today: '2026-11'`, the CD Extreme name label's x is greater than `today.x1`, and the Fiverr name label's x is at most the x of Fiverr's first stop.
    - `stops.length === 17`.
    - `order` values are a permutation of 0..16, ascending with date.
    - A deliberately overlapping fixture (two labels at the same point) makes `findOverlaps` return a non-empty array.
- [ ] **Step 2: Run them to see them fail.** `yarn test run src/lib/network-map`. Expected: FAIL (modules missing).
- [ ] **Step 3: Implement `types.ts`, `lines.ts`, `scale.ts`, `details.ts`, `overlap.ts` and `layout-horizontal.ts`** to the signatures and rules above. `details.ts` builds `where` as `${company}, ${formatRange(start, end, 'card')}`. For `grad` it uses `formatMonth`. The title is the role title, the education degree, or the graduation title.
- [ ] **Step 4: Run them to see them pass.** `yarn test run src/lib/network-map`. Expected: PASS.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: network map line data, horizontal layout and overlap checks"`

---

### Task 4: Vertical (phone) layout

**Files:**
- Create: `src/lib/network-map/layout-vertical.ts`
- Test: `src/lib/network-map/__tests__/layout-vertical.test.ts`

**Interfaces:**
- Consumes: Task 3's types, `makeTimeScale`, `buildMapLines`, `findOverlaps`.
- Produces: `layoutVertical(lines: MapLineData[], today: YearMonth): MapLayout` (`orientation: 'vertical'`)

**Rules:**
- Time runs down the screen: same scale breakpoints as horizontal, mapped to y, with 2020 at the top and Today at the bottom.
- One column per line in `LINE_ORDER`, left to right, after a year gutter of 36px. Column pitch is at least 32px, and `width <= 360`.
- Branch: GameXeed leaves the CodeXeed column at its first stop with a 45° diagonal.
- Line names sit in a header band at the top, rotated `-90`, one centred on each column (size 13, weight 800).
- Stop labels are `null` (the card carries the role name).
- Ticks sit in the left gutter (size 12, weight 600). Today is a horizontal line at the bottom, labelled `'Today'` in the gutter.

- [ ] **Step 1: Write the failing tests.**
  - For `today` in `['2026-11', '2027-12']`: `findOverlaps(layoutVertical(buildMapLines(), today))` equals `[]`.
  - `layout.width <= 360`.
  - The minimum horizontal distance between distinct column x values is at least `32`.
  - Every stop's `label === null`.
  - Every line label has `rotate: -90`.
  - Stop y increases with date (each `order` maps to a y no less than the previous one).
- [ ] **Step 2: Run it to see it fail.** `yarn test run src/lib/network-map/__tests__/layout-vertical.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement `layoutVertical`.**
- [ ] **Step 4: Run it to see it pass.** Same command. Expected: PASS.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: vertical network map layout for phones"`

---

### Task 5: The interactive `NetworkMap` component

**Files:**
- Create:
  - `src/lib/network-map/place.ts`
  - `src/lib/useToday.ts`
  - `src/components/map/MapSvg.tsx`, `StopCard.tsx`, `NetworkMap.tsx`
  - `src/globals.d.ts` (`declare const __BUILD_MONTH__: string`)
- Modify: `vite.config.ts` (add `define: { __BUILD_MONTH__: JSON.stringify(<current 'YYYY-MM'>) }`, computed from `new Date()` at config load)
- Test: `src/lib/network-map/__tests__/place.test.ts`, `src/components/map/__tests__/network-map.test.tsx` (`// @vitest-environment jsdom`)

**Interfaces:**
- Consumes: `layoutHorizontal`, `layoutVertical`, `buildMapLines`, `getStopDetails`, `MapLayout`, `MapStop`.
- Produces:
  - `placeCard(o: { stopX: number; stopY: number; areaW: number; areaH: number; cardW: number; cardH: number; gap?: number }): { left: number; top: number }`. Placement order:
    1. Prefer the right of the stop: `left = stopX + gap` (gap 18) and `top = stopY - 24`.
    2. If that overflows `areaW`, use the left of the stop: `stopX - gap - cardW`.
    3. If that is negative, clamp `left` into `[0, areaW - cardW]`.
    4. Clamp `top` into `[0, max(0, areaH - cardH)]`.
  - `useToday(): YearMonth`: returns `__BUILD_MONTH__` on the first render, then `currentYearMonth()` after mount.
  - `MapSvg(props: { layout: MapLayout; activeId: string | null; pulse: boolean; onStop: (stop: MapStop, el: SVGGElement) => void; className: string })`. It renders:
    - gridlines, ticks, segments (8px stroke, round caps; dotted runs `stroke-dasharray="1 14"` at 6px), labels, Today
    - stops as `<g role="button" tabindex="0" data-stop={id} aria-label={`${title}, ${where}`}>` containing:
      - a transparent hit circle, r 18
      - when `pulse` is set, a ring circle with class `ring` and `--d` = `0.4 + order/16 × 1.4` seconds
      - the dot: white fill, 3px black stroke, filled black when active
  - `StopCard(props: { details: StopDetails; style: CSSProperties; onClose: () => void })`. It's a `role="dialog"` with `aria-labelledby` pointing at its title. It contains the colour bar, `where`, an `<h3>` title, and a `<ul>` of highlights.
  - `NetworkMap()`:
    - Renders `<div class="mapwrap">` containing two `MapSvg`s: `className="map map-h"` from `layoutHorizontal` and `className="map map-v"` from `layoutVertical`, both using `useToday()`.
    - Keeps one open card at a time, positioned with `placeCard` using measured rects.
    - Shows the hint chip "Tap any stop to see what I did there", positioned left of the first Empite stop (`data-stop="intern"`) in the horizontal map, vertically centred, with an arrow pointing right. It appears after 2.1s, or immediately under reduced motion, and is removed after the first stop is opened.
    - Phones get a static caption above the map with the same text.
    - Sets `pulse = !matchMedia('(prefers-reduced-motion: reduce)').matches`.
    - Esc, a click outside the card, or a second activation of the same stop closes the card, and focus returns to the stop.
    - Enter or Space on a focused stop opens it.

- [ ] **Step 1: Write the failing tests.**
  - `place.test.ts`:
    - `placeCard({stopX:100, stopY:100, areaW:1000, areaH:600, cardW:340, cardH:200})` → `{left:118, top:76}`.
    - `stopX: 900` → `left: 900 - 18 - 340 = 542`.
    - `stopX: 200, areaW: 400` → `left: 60` (both sides overflow, so it clamps).
    - `stopY: 590, cardH: 200, areaH: 600` → `top: 400`.
  - `network-map.test.tsx`, rendering `<NetworkMap />` with `matchMedia` mocked to `matches: false` unless stated:
    1. Within `.map-h` there are 17 elements with `[data-stop]` and `role="button"`.
    2. `fireEvent.click` on `.map-h [data-stop="devops"]` shows a dialog containing `'DevOps Engineer'` and `'Moved a compliance-heavy app from Azure to AWS in one week'`.
    3. After that, `fireEvent.keyDown(document, {key: 'Escape'})` removes the dialog, and `document.activeElement` is that stop.
    4. Focusing `[data-stop="cdx"]` and pressing Enter opens `'Senior Software Engineer'`.
    5. Clicking `[data-stop="fiverr-swe-end"]` opens the same card as `fiverr-swe`.
    6. With `matchMedia` returning `matches: true`, no `.ring` elements render.
    7. The hint text is in the document before any stop is clicked, and gone after the first click (use `vi.useFakeTimers()` and advance 2100ms).
- [ ] **Step 2: Run them to see them fail.** `yarn test run src/lib/network-map/__tests__/place.test.ts src/components/map`. Expected: FAIL.
- [ ] **Step 3: Implement `place.ts`, `useToday.ts`, `globals.d.ts`, the `vite.config.ts` define, `MapSvg.tsx`, `StopCard.tsx` and `NetworkMap.tsx`** to the interfaces above. jsdom has no layout, so position code must tolerate zero-size rects.
- [ ] **Step 4: Run them to see them pass.** Same command, then `yarn test run`. Expected: all PASS.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: interactive network map with stop cards, hint and pulse"`

---

### Task 6: Home page, document head and styles

**Files:**
- Create: `src/components/home/Hero.tsx`, `Built.tsx`, `Companies.tsx`, `Credentials.tsx`, `SiteFooter.tsx`
- Modify:
  - `src/routes/index.tsx`
  - `src/routes/__root.tsx`
  - `src/styles/app.css` (rewrite)
  - `src/components/NotFound.tsx`
  - `public/manifest.json` (`name: 'Leo Felcianas'`, `theme_color` and `background_color: '#ffffff'`)
  - `package.json` (`yarn add @fontsource/overpass`)
- Test: `src/components/home/__tests__/home.test.tsx` (jsdom)

**Interfaces:**
- Consumes: `profile`, `projects`, `companies` (the three with `pitch`: CodeXeed, KlexD, GameXeed, in that order), `education`, `certifications`, `NetworkMap`.
- Produces: the composed `/` route. Section order follows the spec's page structure. Element contents:
  - **Hero:** `<h1>` with the name; `<p>` with `profile.lede`; `<a class="btn primary" href="/resume.pdf">Download résumé</a>` and `<a class="btn" href={mailto}>Start a project with us</a>`.
  - **Built:** heading "Things I've built"; a two-column list of `projects`, each an `<a>` to its url with a bold name and the blurb.
  - **Companies:**
    - `<h2>` "Companies I run" with the intro "Building a product or need your infrastructure sorted? These are the teams I lead. You work with me directly."
    - Three columns, each with: a colour bar in the company colour; the name; a role line (`'Co-founder and CTO, since 2025'` style, from the role title and start year: "Co-founder and CTO" for CTO roles, "Co-founder" for GameXeed); the pitch; and a link whose text is the url without `https://`.
    - The CTA button "Start a project with us". No reply-time line.
  - **Credentials:** "Education" (degree, then "institution, start to end year. grade.") and "Certifications" (name, then "issuer, year. Valid to YYYY." when it has an expiry).
  - **SiteFooter:** large `mailto` email link; GitHub, LinkedIn and Résumé (`/resume`) links; "Colombo, Sri Lanka."
- `__root.tsx`:
  - `TITLE = 'Leo Felcianas | Co-founder & Solution Architect'`
  - `DESCRIPTION = 'Solution architect and co-founder in Colombo. I design, build and run cloud platforms. Senior Software Engineer at CD Extreme OPC, DevOps Engineer at Empite, co-founder of CodeXeed, KlexD and GameXeed.'`
  - `theme-color` and `msapplication-TileColor` → `#ffffff`
  - Remove the Google Fonts links and preconnects, and import `@fontsource/overpass/{400,600,800,900}.css`.
  - Favicon SVG text `fill='%23000000'` with `font-family='Overpass'`.
  - JSON-LD Person: `jobTitle: 'Co-founder & Solution Architect'`, `sameAs: ['https://github.com/DFanso', 'https://www.linkedin.com/in/leogavin/']`, `knowsAbout` adds `'Solution Architecture'` and `'Azure'` and `'AWS'`.
  - Body: `className="min-h-screen"` only. Keep `Analytics` and `SpeedInsights`. Leave `og:image` untouched.
- `app.css`: keep `@import 'tailwindcss'`. Write the tokens (Global Constraints values) on `:root`, `body` (paper background, ink, Overpass, `font-variant-numeric: tabular-nums`), and all page/map/card/hint styles. Port the measurements:
  - Sheet: max-width 1280px; padding 48px 40px 64px, or 28px 16px under 820px.
  - h1: `clamp(44px,7vw,92px)`, weight 900, line-height .9, letter-spacing -.035em.
  - Lede: 19px/1.45, max 56ch.
  - Buttons: 2.5px ink border, pill radius, 15px 18px 13px padding, weight 600 16px; primary is filled ink.
  - Section rules: 3px ink top border, 72px top margin.
  - Card: width 340px, 2.5px ink border, radius 14px, `box-shadow: 6px 6px 0 #000`, 8px colour bar.
  - Hint: ink background, white 14px/600 text, pill, arrow via `::after`.
  - Ring keyframes: scale 1 → 2.8, opacity .9 → 0, over 1.1s.
  - Under 820px: `.map-h` hidden and `.map-v` shown (and the reverse above it); the card is `position: fixed`, 8px from the left, right and bottom, with `max-height: 70vh; overflow:auto`; all grids drop to one column.
  - A visible `:focus-visible` style on links, buttons and stops (5px stroke on the stop dot).
- `NotFound`: `<h1>404</h1>`, "This page isn't on the map.", and a link "Back to the map" to `/`, in the same type and colours.

- [ ] **Step 1: Write the failing test** `home.test.tsx`. Render the index route's component and assert:
  - The text `'Things I've built'`, `'Companies I run'`, `'Education'` and `'Certifications'` is present.
  - Links named `codexeed.com`, `klexd.com` and `gamexeed.com` exist with those hrefs.
  - Every `Start a project with us` link has the href `mailto:leogavin123@outlook.com?subject=Project%20enquiry`.
  - The text `'within a day'` and `'coc-attack-bot'` is absent.
  - The `Download résumé` href is `/resume.pdf`.
- [ ] **Step 2: Run it to see it fail.** `yarn test run src/components/home`. Expected: FAIL.
- [ ] **Step 3: Implement** the sections, route, root, CSS, NotFound and manifest as specified.
- [ ] **Step 4: Run it to see it pass.** `yarn test run`: PASS. `npx tsc --noEmit`: only the known error.
- [ ] **Step 5: Check it visually at every supported width.**
  - Run `yarn build && yarn start` and open the served URL in the browser.
  - At 360, 390, 768, 1024, 1280 and 1440px wide, screenshot the hero and map, open a stop card near the right edge (`cdx`) and one near the bottom (`grad`), and scroll to the footer.
  - Expected: no overlapping text anywhere, no horizontal scrollbar, the card fully visible, the vertical map below 820px, and the hint chip covering nothing.
  - Fix anything that fails and re-check.
- [ ] **Step 6: Commit.** `git add -A && git commit -m "feat: network map home page, head metadata and new visual system"`

---

### Task 7: Résumé page and PDF restyle

**Files:**
- Modify: `src/routes/resume.tsx`, `scripts/generate-pdf.tsx`

**Interfaces:**
- Consumes: Task 2's data, `formatRange`, and the line colours on `companies[].color`.

**Rules for both outputs:**
- Overpass only, black on white, and an A4 print layout. The web page keeps its `@page`/print CSS scoped under `.resume-page`.
- Header: name and `profile.title`; contact with plain-text labels (email, LinkedIn, portfolio, GitHub). No emoji.
- Experience: ordered as in `companies`, excluding the `video` and `volunteer` kinds. Each company has a 3px-tall, 24px-wide bar in its colour before its name, and roles show title, period (`formatRange` with `'resume'`), responsibilities, and tech as one comma-separated muted line (no tags).
- Sidebar: summary, skills (group name and a comma-separated line), certifications and education. The grade is plain text, without the trophy emoji.
- The PDF registers Overpass from `@fontsource/overpass/files/overpass-latin-{400,600,800}-normal.woff` via `Font.register({ family: 'Overpass', fonts: [...] })`, resolved with `createRequire(import.meta.url).resolve(...)`. Its text stays selectable.
- `/resume` loads Overpass through the same `@fontsource` CSS imports as the root, not Google Fonts, and drops its own Google Fonts links.

- [ ] **Step 1: Generate the PDF and confirm the font.** Run `yarn generate:cv`. Expected: `public/resume.pdf` is written. Then run `grep -c "Overpass" public/resume.pdf`. Expected: at least `1`, meaning the font is embedded.
- [ ] **Step 2: Implement the restyle** for `resume.tsx` and `generate-pdf.tsx` to the rules above, then re-run Step 1. The PDF should show "Co-founder | Solution Architect", Empite "Aug 2025 – Present", and GameXeed. Open `public/resume.pdf` and check for one or two pages, no overflowing text, and the colour bars present.
- [ ] **Step 3: Check the web page.** Run `yarn build && yarn start`, open `/resume`, and use the browser's print preview (A4). Expected: the same content, no Google Fonts requests in the network panel, and no emoji.
- [ ] **Step 4: Run all checks.** `yarn test run` and `npx tsc --noEmit`. Expected: PASS, with only the known error.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: restyle résumé page and PDF to the network map identity"`

---

### Task 8: Docs and final verification

**Files:**
- Modify: `CLAUDE.md` (Architecture section), `README.md`

- [ ] **Step 1: Update `CLAUDE.md`.** Replace the "Command registry" and "Server functions" subsections with:
  - the data flow `portfolio.ts → src/lib/network-map/* (pure, tested) → components/map → routes`
  - the overlap-check rule
  - `__BUILD_MONTH__` / `useToday`
  - Overpass via `@fontsource`
  - Also remove mentions of `unplugin-icons` and `GITHUB_TOKEN`, and update the Styling section: new tokens, no Tokyo Night.
- [ ] **Step 2: Update `README.md`.** Describe the site as the network-map portfolio and remove terminal command lists.
- [ ] **Step 3: Run final verification.**
  - `yarn test run`: all pass.
  - `npx tsc --noEmit`: only the known `process` error.
  - `yarn build`: succeeds and prerenders `/` and `/resume`.
  - `grep -rn "coc-attack-bot\|within a day\|fonts.googleapis" src scripts`: no output.
- [ ] **Step 4: Commit.** `git add -A && git commit -m "docs: describe the network map architecture"`
