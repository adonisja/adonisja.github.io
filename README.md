# adonisja.github.io

My portfolio: React, TypeScript and Vite, served as static files by GitHub Pages.

- `/` is the home page (`index.html` → `src/pages/Home.tsx`).
- `/asheflow/` is the AsheFlow case study (`asheflow/index.html` → `src/pages/AsheFlow.tsx`).

It uses two HTML entry points instead of a router because GitHub Pages can't serve client-side routes.

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run sync` | Writes the public version of the resume facts and PDF from `../Job_Tool/resume` (stops if it finds private details) |
| `python3 scripts/make-og.py` | Redraws the link-preview images |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run deploy` | Builds and publishes to GitHub Pages |
