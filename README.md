# India Cybercrime Observatory

An interactive, research-focused dashboard built from the supplied `india_cybercrime_2016_2024.csv` file.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

**Do not open `index.html` or `dist/index.html` by double-clicking it.** This is a Vite React app: the browser needs Vite to transform the TypeScript/JSX modules and serve the root-relative assets. Opening the file with `file://` skips that server and results in a blank page.

```bash
npm install
npm run dev
```

Vite prints the local address (usually `http://localhost:5173`). The CSV is parsed once from the bundled source file; no API key or external data service is required.

To view the production build locally instead, first run `npm run build`, then run `npm run preview` and open the local address it prints.

## Checks and production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production site is written to `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, import that repository.
3. Keep the detected Vite settings, or set **Build Command** to `npm run build` and **Output Directory** to `dist`.
4. Deploy. `vercel.json` rewrites browser routes to `index.html` so direct links to dashboard sections work.

The supplied CSV is bundled by Vite, so it is part of the static frontend build. The project includes no credentials or server-side API calls.

## Project files

- `src/App.tsx` — dashboard routes, filters, charts, statistics, and explorer.
- `src/data.ts` — parsing and calculations over the original CSV.
- `src/styles.css` — responsive dashboard styling.
- `ANALYSIS_REPORT.md` — EDA, findings, caveats, and the dashboard plan.
- `vercel.json` — single-page application route fallback.

## Data interpretation

The dashboard keeps the supplied state-year records intact. It distinguishes reported counts, investigation workload, charge-sheeting, court outcomes, and year-end pending stocks. See the [analysis report](ANALYSIS_REPORT.md) for definitions and limitations.
