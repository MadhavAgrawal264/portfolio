# Madhav Agrawal — Portfolio

Editorial interactive portfolio built with Vite, React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis smooth scroll, React Router, and WebGL / Canvas 2D ink and water shaders.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build & Preview

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` outputs the static bundle to `dist/` and copies `dist/index.html` to `dist/404.html` so React Router routes (`/playground`, `/work/artisan`) work cleanly on GitHub Pages.

## Editing Your Content

All copy, links, skills, projects, and playground sketches live inside `src/data/`:

- `src/data/site.ts` — Name, role line, location, intro paragraph, skills marquee items, About bio/education, email, LinkedIn, and GitHub links.
- `src/data/projects.ts` — Numbered projects (`01`–`05`), category tags (filter chips & live counts are computed automatically), outcomes, and full case-study sections.
- `src/data/playground.ts` — Live creative-code sketches displayed on `/playground`.
- `public/images/` — Replace `portrait-placeholder.svg` and the project mockup SVGs/images with your real photography and screenshots.

## Deploy to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. In your repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. On push to `main`, `.github/workflows/deploy.yml` sets `VITE_BASE_PATH` to `/<your-repo-name>/`, builds `dist/`, and deploys automatically.
   - If deploying to a custom domain or user root repo (`<username>.github.io`), set `VITE_BASE_PATH: /` in `.github/workflows/deploy.yml`.
