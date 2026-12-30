# Vihanga Tharuka: portfolio

Personal portfolio at <https://vihangatharuka.netlify.app/>. A static, single-page React site with no backend.

Built with React, TypeScript, Vite, Tailwind CSS and Motion.

## Run it locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev        # development server
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

## Check it

```bash
npm run lint
npm run typecheck
npm test           # unit and component tests

npx playwright install chromium firefox webkit   # once
npm run build && npm run test:e2e                # layout, accessibility and keyboard tests in three browsers
```

The end-to-end tests run against `dist/`, so build first.

## Edit the content

| What | Where |
| --- | --- |
| Name, links, email, navigation | `src/data/site.ts` |
| Experience and the benchmark | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Education and awards | `src/data/education.ts` |
| CV | replace `public/Vihanga-Tharuka-CV.pdf` |
| Page title, social preview, structured data | `index.html` and `public/og.jpg` |

Project screenshots live in `src/assets/projects` as `<name>-720` and `<name>-1440`, each in AVIF and WebP. `assets/dp.jpg` is the original portrait and is not deployed.

The CV is public, so leave out references and any contact details you do not want published.

## Deploy to Netlify

`netlify.toml` holds the settings, so nothing needs configuring in the dashboard:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: 24

Navigation uses page anchors, so no single-page-app rewrite is needed. If the site previously had a publish directory set in the Netlify dashboard, `netlify.toml` overrides it.

## Fonts

Inter, Space Grotesk, JetBrains Mono and League Gothic are self-hosted under the SIL Open Font License. The licences are in `src/assets/fonts`.
