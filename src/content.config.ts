import { defineCollection, z } from "astro:content";

// Importamos el cargador de archivos locales
import { glob } from 'astro/loaders';

const postals = defineCollection({
    // Usamos glob para decirle dónde están los archivos
    loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/postals" }),
    schema: z.object({
        title: z.string(),
        backtitle: z.string(),
        image: z.string(),
        stamp: z.string(),
        footer: z.string().default("Edición Especial • Cuaresma Studio"),
        link: z.string(),
    })
});

export const collections = { postals };