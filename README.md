# Portfolio

Personal portfolio for Furqan Arshad — ML Scientist II at Wayfair.

Live: https://furqan1pk.github.io/

## Stack

Next.js 16, React 19, Tailwind CSS 4, and MDX. Statically exported (no server runtime).

## Local development

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `out/`.

## Deploy

```bash
npm run deploy
```

This runs `scripts/deploy.sh`, which publishes the build to GitHub Pages.

## Where things live

- `content/` — writing and projects, authored as MDX
- `src/lib/data/publications.ts` — publications list
- `src/components/sections/` — page section components

---

Built by [Furqan Arshad](https://github.com/furqan1pk).
