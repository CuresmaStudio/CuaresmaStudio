# Agent Guide: Cuaresma Studio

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

## Diseño
- Idea central: ondas concéntricas en distintos tonos de un mismo color. `Ondas.astro` apila los SVG numerados de `public/` (Oceano, sol, Nube, botón); `Marea.astro` hace la transición de color entre secciones.
- `Barco.astro` mueve los dos barcos (portada y base) sobre la superficie real del agua (`src/lib/olas.ts`) y decide el color del barco y del icono de menú según el fondo. En la portada el lema sustituye al título con el primer gesto de scroll (pausa breve, 12svh); el barco va por tiempo. `Rumbo.astro` es un mapa del tesoro con estilo de carta náutica antigua: grabados en tinta y papel envejecido de `src/assets/mapa`, sobrio, sin dibujos infantiles (versión apaisada y vertical). Los botones con pulso llevan siempre 3 capas. `.pulso` (global.css) da el pulso a sol, nube y botones.
- Colores: `public/paletacolores web.svg`. Tipografías: Bushi (títulos; la demo no trae números), Veneer (etiquetas y números), Figtree (texto).
- Datos de contacto y menú: `src/data/sitio.ts`. Proyectos: `src/content/postals/*.md`; cada uno con `pagina` (por defecto sí) genera `/proyectos/<id>/`, con sus colores en `src/lib/temas.ts` y su pieza en `src/components/proyectos/`. `link` solo si existe una web real. No inventar datos de los proyectos.
- La web se sirve bajo `/CuaresmaStudio`: usar `import.meta.env.BASE_URL` para enlazar archivos de `public/`.

## Verification
1. Run `npx astro check` to validate types and syntax.
2. Run `npm run build` to verify production readiness.
