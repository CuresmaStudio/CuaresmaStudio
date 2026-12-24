import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const postals = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/postals' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      backtitle: z.string(),
      /** Sin imagen, la postal se ilustra con las ondas del océano. */
      image: image().optional(),
      stamp: z.string(),
      footer: z.string().default('Edición especial · Cuaresma Estudio'),
      /** Descripción breve: reverso de la postal y cabecera de la página. */
      resumen: z.string(),
      /** Web real del proyecto. Sin ella no se muestra el enlace. */
      link: z.string().optional(),
      linkText: z.string().default('Visitar la web'),
      /** false: la postal no tiene página propia en /proyectos/. */
      pagina: z.boolean().default(true),
      tipo: z.string().optional(),
      puntos: z.array(z.object({ t: z.string(), p: z.string() })).default([]),
      /** Colores de la ilustración cuando no hay imagen. */
      tema: z.enum(['mar', 'carmin', 'jade', 'sol']).default('mar'),
      order: z.number().default(99),
    }),
});

export const collections = { postals };
