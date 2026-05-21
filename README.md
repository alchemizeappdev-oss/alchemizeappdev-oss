# Metallic.V1

Metallic.V1 is a static multi-page React prototype for a private cognitive shell: chat, build, agent hub, model matrix, API surface, deployment views, and settings.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm test
npm run build
npm run security:audit
```

## Project Layout

- `*.html` - app pages served as a static multi-page app.
- `shared.jsx`, `app.jsx`, `sections.jsx`, `views.jsx` - browser-transpiled React modules used by the pages.
- `styles.css` - shared design system.
- `assets/` - production images and video used by the app.
- `docs/` - setup notes, source uploads, protocol PDFs, and archived generated output.
- `.github/` - CI, security, dependency, issue, PR, and Pages configuration.

## Deployment

This repository is intended to stay private. Do not enable GitHub Pages for MV1 unless the deployment is intentionally public or you have moved the app behind a private hosting layer.

## Security

Do not commit real API keys or private user data. Runtime provider keys belong in environment variables or a backend secret store, never in browser code.
