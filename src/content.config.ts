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
      link: z.string().optional(),
      linkText: z.string().default('Visitar el sitio'),
      /** Colores de la ilustración cuando no hay imagen. */
      tema: z.enum(['mar', 'carmin', 'jade', 'sol']).default('mar'),
      order: z.number().default(99),
    }),
});

export const collections = { postals };
