/** Raíz de la web, siempre con barra final. */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Un ancla de la portada, válida también desde las demás páginas. */
export const ancla = (href: string, ruta: string) => (ruta.replace(/\/?$/, '/') === base ? href : base + href);
