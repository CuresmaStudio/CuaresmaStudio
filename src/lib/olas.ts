/** Geometría de las bandas onduladas. Sin dependencias de Node: la usan el servidor y el navegador. */
const k = (2 * Math.PI) / 1440;
export const ANCHO_BANDA = 2880;

const parametros = (i: number) => [15 + (i % 3) * 5, 5 + (i % 2) * 5, i * 1.15, i * 2.3];

/** Altura de la superficie de la banda `i` en la abscisa `x` (unidades del dibujo). */
export function superficie(i: number, base: number, x: number) {
  const [a1, a2, f1, f2] = parametros(i);
  return base + a1 * Math.sin(k * x + f1) + a2 * Math.sin(2 * k * x + f2);
}

export function pendiente(i: number, x: number) {
  const [a1, a2, f1, f2] = parametros(i);
  return a1 * k * Math.cos(k * x + f1) + 2 * a2 * k * Math.cos(2 * k * x + f2);
}
