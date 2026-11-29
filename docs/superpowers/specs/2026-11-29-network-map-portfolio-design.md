# Portfolio rewrite: the career network map

Date: 2026-11-29
Status: draft for approval
Reference mockup: `.superpowers/brainstorm/1376-1795922963/content/network-map-v11.html` (gitignored; open it in a browser). Its layout, copy and stop data are the starting point. Where this doc and the mockup disagree, this doc wins.

## Intent

Replace the terminal-style portfolio at itsme.dfanso.dev with a one-page site that works for **two visitors at once**:

1. **Someone hiring Leo** (recruiter, engineering manager). They skim for: current role, title, results with numbers, résumé.
2. **Someone hiring Leo's companies** (founder, business owner). They look for: what he has shipped, which companies he runs, how to start a project.

Why now: the old terminal site hides everything behind typed commands (a skimmer sees an ASCII logo and a name), and its content has drifted from reality. LinkedIn now presents Leo as "Co-Founder | Solution Architect"; he co-founded GameXeed, launched kv, and holds five concurrent roles. A full rewrite is approved.

## The idea

The page's centrepiece is a **career network map** drawn like a transit map: each company is a coloured line running left to right through time, each role is a stop. It shows what a normal vertical timeline mangles: Leo is on five lines at once (CD Extreme OPC, Empite, KlexD, CodeXeed, GameXeed). A network diagram is also the native drawing of a solution architect, so the site's look comes from his work, not from portfolio templates.

## Goals

- A recruiter can tell within a few seconds: current roles, title, and where the résumé is.
- A client can reach "Companies I run" and a contact action without hunting.
- Every role's detail (what Leo did there) is one tap away on the map.
- Site, `/resume` page and downloadable PDF stay in sync from one data file.
- Distinctive: nothing about it reads as a template or as AI-generated.

## Non-goals

- No blog/writing section (none exists yet).
- No CMS; content lives in `src/data/portfolio.ts`.
- No dark mode (see "Calls made by Claude").
- No live GitHub stats widget.

## Anti-goals (failure even if it works)

- Any text overlapping other text or lines on the map, at any supported width. Leo flagged overlaps three times during design; this is the most visible failure mode.
- Template tells: dark cards with thin borders, pill tech tags, gradient washes, big-number stat tiles, ALL-CAPS eyebrow labels, "A · B · C" meta strings, `→` appended to links, a green "available" dot.
- Visitors not realising the map stops are clickable.
- Claims that aren't true. Copy must come from LinkedIn/portfolio data Leo has confirmed; no invented metrics or promises (e.g. "Usually a reply within a day" was explicitly dropped).

## Content (confirmed with Leo)

**Identity:** Leo Felcianas, Colombo, Sri Lanka. Lede: "Solution architect and co-founder in Colombo. I design, build and run cloud platforms. Below is the network so far: each line is a company, each stop a role."

**Current roles (all five run to "Today"):**
- CD Extreme OPC: Senior Software Engineer, Mar 2026 to present. Keep it; it is public.
- Empite: DevOps Engineer, Aug 2025 to present (still employed; the old data's "ended Mar 2026" is wrong). Earlier: Associate DevOps Engineer Nov 2024 to Jul 2025, Software Engineer Intern Jul to Oct 2024.
- KlexD: Co-founder & CTO, Oct 2024 to present.
- CodeXeed: Co-founder & CTO, Jun 2025 to present.
- GameXeed: Co-founder, Feb 2026 to present. Branches off the CodeXeed line (it runs on CodeXeed engineering).

**Past lines:** Fiverr (video editor Jan 2020 to May 2021; gap; freelance software engineer May 2023 to May 2025), Melstasoft (intern Jun to Aug 2022), FOSS Community NSBM (volunteer Jun 2020, council Jun 2021, digital marketing lead Feb 2022, to Mar 2023), University (NSBM foundation Mar 2020 to Apr 2021; University of Plymouth BSc Jun 2021 to Dec 2024; first class honours Dec 2024).

**Stops (authoritative list, 17 dots, 16 distinct role entries).** Bullet text per stop is in the mockup's `STOPS` object (sourced from LinkedIn and `portfolio.ts`); move it into `portfolio.ts`.

| Line | Stop label | Date | Details id |
|---|---|---|---|
| CD Extreme OPC | Senior engineer | Mar 2026 | `cdx` |
| Empite | Intern | Jul 2024 | `intern` |
| Empite | Associate | Nov 2024 | `assoc` |
| Empite | DevOps engineer | Aug 2025 | `devops` |
| KlexD | Co-founder, CTO | Oct 2024 | `klexd` |
| CodeXeed | Co-founder, CTO | Jun 2025 | `codexeed` |
| GameXeed (interchange on CodeXeed) | (none; line named at right) | Feb 2026 | `gamexeed` |
| Fiverr | Video editor | Jan 2020 | `fiverr-video` |
| Fiverr | Software engineer | May 2023 | `fiverr-swe` |
| Fiverr | (end of line, no label) | May 2025 | `fiverr-swe` (same card: the terminus of that role) |
| Melstasoft | Intern | Jun 2022 | `melsta` |
| FOSS Community NSBM | Volunteer | Jun 2020 | `foss-vol` |
| FOSS Community NSBM | Council | Jun 2021 | `foss-council` |
| FOSS Community NSBM | Marketing lead | Feb 2022 | `foss-mkt` |
| University | Foundation, NSBM | Mar 2020 | `nsbm` |
| University | BSc, Plymouth | Jun 2021 | `uni` |
| University | First class honours | Dec 2024 | `grad` |

Fiverr is one line with two roles: solid while a role runs, dotted through the May 2021 to May 2023 gap. Mockup glitches (duplicate DOM ids, `href="#"`, the "Mockup" footnote, "Usually a reply within a day") are not part of the design.

**Things I've built:** kv (repo `key-vault-for-llm`), GameXeed, commit-msg, QuickQuest. **coc-attack-bot must not appear anywhere on the site.**

**Companies I run:** CodeXeed (`codexeed.com`), KlexD (`klexd.com`), GameXeed (`gamexeed.com`); one short client-facing paragraph each, as in the mockup. One "Start a project with us" button (mailto).

**Education / certifications:** Plymouth BSc first class (2021 to 2024), NSBM foundation (2020 to 2021); Aviatrix Multicloud Network Associate (2025, valid to 2028), AWS Cloud Practitioner Essentials (2025).

**Contact:** public email `leogavin123@outlook.com`; links to GitHub, LinkedIn (`linkedin.com/in/leogavin`), Résumé.

## Page structure

```
┌──────────────────────────────────────────────────────────────┐
│ Leo Felcianas (huge)                       [Download résumé] │
│ one-sentence lede                          (Start a project) │
├━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┤
│ 2020 2021 2022 2023 2024 │   2025    │    2026      ┊Today    │
│                                         ●━━━━━━━━━━━┊ CD Ext. │
│                 hint ▸ ○━━○━━━━━○━━━━━━━━━━━━━━━━━━━┊ Empite  │
│                           ○━━━━━━━━━━━━━━━━━━━━━━━━━┊ KlexD   │
│                                  ○━━━━━━◯━━━━━━━━━━━┊ CodeX.  │
│                                          ╲━━━━━━━━━━┊ GameX.  │
│ ○━━━━━ · · · · · ○━━━━━━━━━━━○                      ┊         │
│ (Melstasoft, FOSS, University lines below)          ┊         │
├──────────────────────────────────────────────────────────────┤
│ Things I've built (2-column list)                            │
├━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┤
│ Companies I run: 3 columns, colour bar matches map line      │
│ [Start a project with us]                                    │
├━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┤
│ Education          │ Certifications                          │
├━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┤
│ leogavin123@outlook.com (large)        GitHub LinkedIn Résumé │
└──────────────────────────────────────────────────────────────┘
```

Left-aligned throughout. Max content width about 1280px.

## Visual system

- **Colour:** white paper `#ffffff`, black ink `#000000`, rule grey `#e3e5e7`, muted text `#5b6066`. Line colours encode company and appear nowhere else (except the matching bar on each company in "Companies I run" and the card's top bar): CD Extreme `#e4002b`, Empite `#f2a900`, KlexD `#00965e`, CodeXeed `#0057b8`, GameXeed `#c6007e`, Fiverr `#6f2c91`, Melstasoft `#a45a2a`, FOSS `#00a3ad`, University `#8a8d8f`.
- **Type:** one family, Overpass (Google Fonts; highway-signage lineage), weights 400/600/800/900, tabular figures. Sentence case everywhere, like transit signage. Name set very large (clamp ~44 to 92px, weight 900, tight tracking).
- **One bold element:** the map. Everything else is quiet: thick black rules between sections, plain lists, no cards except the stop popover.

## Map rules

- **Time axis is not to scale** (like a real transit map): 2020 to 2023 compressed, 2024 to today stretched, because that's where the density is. Year gridlines faint; a dashed "Today" line at the current month.
- **Lines:** 8px, round caps. A gap in a role (Fiverr 2021 to 2023) is a dotted segment. GameXeed branches from CodeXeed at Feb 2026 with a 45° bend.
- **Stops:** white circles, black stroke. Interchange (the GameXeed branch point) is a larger ring.
- **Labels:**
  - Lines still running get their company name **at the right end, past Today**. That column doubles as "where Leo is now".
  - Finished lines get their name **above their start**.
  - Stop names sit **below** each stop, short ("Intern", "Associate", "Co-founder, CTO").
  - No label may overlap another label, a line or a stop. Verify by screenshot at each supported width.
- **Data-driven:** stop positions come from dates in `portfolio.ts` through one time-scale function; lane order is fixed (CD Extreme, Empite, KlexD, CodeXeed, GameXeed, Fiverr, Melstasoft, FOSS, University).

## Interaction

- **Every stop is a button** (keyboard focusable, Enter/Space opens, visible focus ring, generous hit area around the dot).
- Tapping a stop opens a **card beside it**: company-colour bar on top, "Company, dates", role title, 1 to 5 bullets of what Leo did. Flips to the left side when there's no room on the right. Esc, tapping elsewhere, or tapping the same stop closes it; focus returns to the stop.
- **Discoverability:**
  - On load, each stop gives **one** ripple pulse, staggered oldest to newest (the page's only autonomous motion).
  - Then a black hint chip, "Tap any stop to see what I did there", appears in empty space and points at the first Empite stop. It disappears after the first tap.
  - With `prefers-reduced-motion`, skip the pulse and show the hint without fading.
- **Mobile (below ~820px):**
  - The map turns **vertical**: time runs down the screen (newest at the bottom, by Today), each of the 9 lines becomes a column, all fitting the width with **no horizontal scroll** down to 360px (about 32 to 36px per column).
  - Line names sit at the head of each column, rotated 90° to read bottom-to-top. Stop labels are hidden; the stop card carries the role name. Year labels sit in a narrow left gutter.
  - The stop card becomes a sheet fixed to the bottom of the screen.
  - The rest of the page stacks into one column.
  - Build it as its own SVG layout from the same data, not a CSS rotation of the desktop map.
- **Supported widths, each screenshot-checked for overlaps:** 360, 390, 768, 1024, 1280, 1440px.
- **Today:** prerendering freezes the build date, so the map renders with the build month, then recomputes Today on the client after hydration. Ongoing lines extend to it.
- **Mail action:** "Start a project with us" is `mailto:leogavin123@outlook.com?subject=Project enquiry`.

## Résumé page and PDF

- `/resume` (print-styled HTML) and `public/resume.pdf` (generated at build by `scripts/generate-pdf.tsx`) both stay and keep reading from `portfolio.ts`.
- Restyle both to match the new identity: Overpass, black/white, company colour as a thin mark per company. Keep them print-friendly, and keep the PDF's text selectable for applicant-tracking systems.
- Their content follows the corrected data: current headline, Empite still current, GameXeed added, no coc-attack-bot.

## Data changes in `src/data/portfolio.ts`

- `profile.title` → "Co-founder | Solution Architect" (matches LinkedIn).
- `profile.summary` rewritten to match the new lede.
- `profile.github` → `https://github.com/DFanso` (the active account again; kv and the other repos live there).
- Empite DevOps period → "August 2025 - Present"; company `totalPeriod` updated.
- Add GameXeed (co-founder, Feb 2026 to present) as its **own** `companies[]` entry with its own colour, declaring `branchesFrom: 'CodeXeed'` for the map. On the résumé/PDF it is a normal company.
- Add per-company line colour and per-role stop label + date fields the map needs; add `projects` (the four built items) and `ventures` (the three company blurbs and URLs).
- Keep `skillGroups` for the résumé/PDF only.

## What gets removed

The terminal, all of it:
- `src/components/terminal/*`, `src/components/outputs/*`, `src/components/effects/*`
- `src/lib/commands.tsx`, `terminal-reducer.ts`, `useTerminal.ts`, `input-helpers.ts`, `syntax-highlight.ts`, `useBootSequence.ts`, `useIdleTimer.ts`, `useOutputReveal.ts`, plus their tests
- `github-fetch.ts` and `github-server-fn.ts` (no live stats anymore) and their tests
- Unused dependencies (`animejs`, icon collections if no longer used)

Update `CLAUDE.md`'s architecture section to describe the new structure.

## Approaches considered

1. **Rebuild the page inside the existing TanStack Start app (chosen).** Hosting on Vercel, prerendering of `/` and `/resume`, the build-time PDF and the shared data file already work. Only the UI layer changes.
2. **Move to a static generator (Astro/Eleventy).** This page is nearly static so it would fit, but the repo just migrated off Astro and the PDF pipeline, routing and deploy config would all be redone for no visitor-visible gain.
3. **Separate sites for "hire me" and "hire my company".** Rejected: Leo wants both audiences served, and one page with two clear actions avoids making either visitor choose a door.

## Calls made by Claude (Leo to check)

- **Light only, no dark mode.** The design is a printed transit map; a dark version would be a second design to maintain.
- **No profile photo on the page.** The map is the identity; the photo stays in the search-engine profile data (JSON-LD).
- **Skills list appears only on the résumé/PDF**, not on the page. Roles' cards carry the substance; a skills cloud is a template trope.
- **No live GitHub stats.** It added a server function and a token for little value.
- **GitHub link points to `DFanso`.**
- **Meta title/description and JSON-LD** in `__root.tsx` updated to the new title ("Co-founder | Solution Architect"), with `sameAs` pointing to `github.com/DFanso` and LinkedIn. The social-share image (`public/og-image.svg`) and the JSON-LD photo (`src/assets/profile.webp`) stay as they are.
- **Self-hosted Overpass:** `@fontsource/overpass` for the web pages; the TTFs it ships (or vendored copies) registered with `@react-pdf/renderer` for the PDF. No Google Fonts request.
- **Mobile map geometry** (vertical columns, rotated names, hidden stop labels, no horizontal scroll) as described under Interaction.
- **Today computed on the client** after hydration so the map never looks stale between deploys.

## Left to the builder

- Component breakdown, file layout, and whether the map is hand-written SVG in React or generated from data (data-driven is required; how is not).
- The exact time-scale breakpoints, lane spacing and viewBox. The mockup's coordinates are a proven-legible starting point, not binding, as long as the label rules hold at every supported width.
- Which icon packages remain (audit usage; remove `unplugin-icons` and its collections if nothing uses them).
- Tests: unit-test the pure parts (time scale, label placement or overlap checks, data integrity such as "every stop has details" and "no coc-attack-bot"); at least one jsdom test for the stop popover open/close/keyboard behaviour.
- Exact restyle of `/resume` and the PDF within the visual system above.
