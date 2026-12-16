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

- `src/data/site.ts` — Name, headline, location, intro summary, categorized skills, education, leadership, achievements, workshops, presentations, email, phone, and GitHub link.
- `src/data/projects.ts` — Verified projects (`Artisan`, `Techfest Web Projects`, `SkillSetu (SIH26044)`, `Playground`), category tags, outcomes, and full case-study sections.
- `src/data/playground.ts` — Live creative-code sketches displayed on `/playground`.
- `public/Madhav_Agrawal_Resume.pdf` — Place your exported PDF resume here to enable the **Download Resume** button.
- `public/images/` — Replace `portrait-placeholder.svg` and project visuals with your photography/screenshots.

## Deploy to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. In your repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. On push to `main`, `.github/workflows/deploy.yml` sets `VITE_BASE_PATH` to `/<your-repo-name>/`, builds `dist/`, and deploys automatically.
   - If deploying to a custom domain or user root repo (`<username>.github.io`), set `VITE_BASE_PATH: /` in `.github/workflows/deploy.yml`.
