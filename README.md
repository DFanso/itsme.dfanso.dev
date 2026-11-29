# itsme.dfanso.dev

Leo Felcianas's portfolio, drawn as a transit map. Each line is a company, each stop a role, and the lines still running end at Today. Tap a stop to see what I did there.

Live at [itsme.dfanso.dev](https://itsme.dfanso.dev). The résumé is at [/resume](https://itsme.dfanso.dev/resume) and as a PDF at [/resume.pdf](https://itsme.dfanso.dev/resume.pdf).

## What's on the page

- **The career map.** Nine lines (CD Extreme OPC, Empite, KlexD, CodeXeed, GameXeed, Fiverr, Melstasoft, FOSS Community NSBM, University) and 17 stops. The time axis is compressed before 2024 and stretched after, like a real transit map. On phones it turns vertical: time runs down the screen and each company becomes a column.
- **Stop cards.** Every stop is a button (mouse, touch or keyboard). Its card shows the company, dates, role and what I did. Esc, a click elsewhere, or the same stop again closes it.
- **Things I've built, Companies I run, education and certifications**, then contact details.

Everything comes from one data file, `src/data/portfolio.ts`, which also feeds the résumé page and the PDF.

## Development

Requires Node.js 18+ and Yarn 1.

```bash
yarn install
yarn dev          # http://localhost:3000
```

| Command | Action |
|---------|--------|
| `yarn dev` | Vite dev server |
| `yarn build` | Generate `public/resume.pdf`, then build and prerender `/` and `/resume` into `.output/` |
| `yarn start` | Serve the production build (`node .output/server/index.mjs`) |
| `yarn test` | Vitest (`yarn test run` for one pass) |
| `yarn generate:cv` | Regenerate `public/resume.pdf` only |

No environment variables are needed.

## Stack

[TanStack Start](https://tanstack.com/start) (React 19, file routes, prerendered through [Nitro](https://nitro.build/)), Vite, plain CSS on top of Tailwind v4's reset, [Overpass](https://fontsource.org/fonts/overpass) self-hosted via Fontsource, [`@react-pdf/renderer`](https://react-pdf.org/) for the PDF, Vitest with Testing Library, deployed on Vercel.

## License

MIT. See [LICENSE](LICENSE).
