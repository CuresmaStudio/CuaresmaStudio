# Agent Guide: Olympo Gym

This repository is a minimal Astro project using Tailwind CSS 4.

## Technical Stack
- **Framework:** Astro 6+ (using `.astro` components)
- **Styling:** Tailwind CSS 4 (via `@tailwindcss/vite` plugin)
- **Runtime:** Node.js >= 22.12.0

## Critical Commands
- `npm run dev`: Start development server (port 4321).
- `npm run build`: Production build (outputs to `/dist`).
- `npx astro check`: Run type-checking and Astro-specific linting (recommended before committing).
- `npx astro add <integration>`: Add Astro integrations.

## Architecture & Conventions
- **Routing:** File-based routing in `src/pages/`.
- **Layouts:** Shared page shells are in `src/layouts/`.
- **Styles:** Global styles are in `src/styles/global.css`. Tailwind 4 is configured in `astro.config.mjs` via Vite; there is no standard `tailwind.config.js`.
- **Components:** Reusable UI elements go in `src/components/`.

## Verification Workflow
1. **Lint/Typecheck:** `npx astro check`
2. **Build:** `npm run build` to ensure no bundling errors.
