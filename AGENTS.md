# Agent Guide: Olympo Gym

## Stack
- **Framework:** Astro 6+ (with React integration)
- **Styling:** Tailwind CSS 4 (via `@tailwindcss/vite`)

## Critical Commands
- `npm run dev`: Start dev server (port 4321).
- `npm run build`: Build production assets (`/dist`).
- `npx astro check`: Type-checking & linting.

## Architecture & Conventions
- **Routing:** File-based in `src/pages/`.
- **Layouts:** `src/layouts/`.
- **Styles:** Global styles in `src/styles/global.css`. 
- **Tailwind 4:** Configured in `astro.config.mjs` via Vite plugin. `tailwind.config.mjs` is empty/unused.

## Verification
1. Run `npx astro check` to validate types and syntax.
2. Run `npm run build` to verify production readiness.
