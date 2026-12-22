// @ts-check
import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

/** Los .zip y las fuentes originales viven en public/ como material de trabajo: no se publican. */
const sinFuentesDeTrabajo = {
  name: 'sin-fuentes-de-trabajo',
  hooks: {
    /** @param {{ dir: URL }} opciones */
    'astro:build:done': async ({ dir }) => {
      for (const ruta of ['bushi-retro-demo.zip', 'veneer-2-cufonfonts.zip', 'veneer-2-cufonfonts/']) {
        await rm(new URL(ruta, dir), { recursive: true, force: true });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://curesmastudio.github.io',
  // Con dominio propio, cambiar a '/'.
  base: '/CuaresmaStudio',
  integrations: [react(), sinFuentesDeTrabajo],
  vite: {
    plugins: [tailwindcss()],
  },
});
