import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ANCHO_BANDA, pendiente, superficie } from './olas';

/**
 * Los recursos "Oceano 1..8", "sol 1..4", "Nube 1..4" y "botón 1..5" de public/ son capas de un
 * mismo dibujo exportadas por separado. Aquí se leen y se devuelven a sus coordenadas originales
 * para volver a apilarlas en un solo SVG.
 */
export type Familia = 'Oceano' | 'sol' | 'Nube' | 'botón';
type Punto = [number, number];
type Capa = { d: string; color: string; puntos: Punto[]; caja: [number, number, number, number] };

const carpeta = join(process.cwd(), 'public');
const r = (n: number) => Math.round(n * 10) / 10;

function leer(archivo: string): Capa {
  const svg = readFileSync(join(carpeta, archivo), 'utf8');
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.map(Number);
  const [fuera, dentro] = [...svg.matchAll(/matrix\(([^)]+)\)/g)].map((m) => m[1].split(',').map(Number));
  const [a, b, c, d, e, f] = dentro;
  const puntos: Punto[] = [];
  const trazo = svg.match(/ d="([^"]+)"/)![1].replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => {
    const p: Punto = [a * +x + c * +y + e, b * +x + d * +y + f];
    puntos.push(p);
    return `${r(p[0])},${r(p[1])} `;
  });
  return {
    d: trazo.trim(),
    color: svg.match(/fill:(rgb\([^)]+\))/)![1],
    puntos,
    caja: [-fuera[4], -fuera[5], w, h],
  };
}

const cache = new Map<Familia, ReturnType<typeof apilar>>();

function apilar(familia: Familia) {
  const capas = readdirSync(carpeta)
    .filter((n) => n.normalize('NFC').startsWith(`${familia} `) && n.endsWith('.svg'))
    .sort((x, y) => y.localeCompare(x, 'es', { numeric: true }))
    .map(leer); // de la más grande a la más pequeña
  const x0 = Math.min(...capas.map((c) => c.caja[0]));
  const y0 = Math.min(...capas.map((c) => c.caja[1]));
  const x1 = Math.max(...capas.map((c) => c.caja[0] + c.caja[2]));
  const y1 = Math.max(...capas.map((c) => c.caja[1] + c.caja[3]));
  return { capas, viewBox: [x0, y0, x1 - x0, y1 - y0].map(r).join(' ') };
}

export function ondas(familia: Familia) {
  if (!cache.has(familia)) cache.set(familia, apilar(familia));
  return cache.get(familia)!;
}

/** Cresta de la capa más grande: la polilínea por la que navega el barco, de izquierda a derecha. */
export function cresta(familia: Familia): Punto[] {
  const p = ondas(familia).capas[0].puntos;
  const contorno: Punto[] = [];
  for (let i = 0; i + 3 < p.length; i += 3) {
    for (let t = 0; t < 1; t += 0.05) {
      const u = 1 - t;
      const eje = (k: 0 | 1) =>
        u ** 3 * p[i][k] + 3 * u * u * t * p[i + 1][k] + 3 * u * t * t * p[i + 2][k] + t ** 3 * p[i + 3][k];
      contorno.push([r(eje(0)), r(eje(1))]);
    }
  }
  const izquierda = contorno.reduce((m, q, i) => (q[0] < contorno[m][0] ? i : m), 0);
  const girado = [...contorno.slice(izquierda), ...contorno.slice(0, izquierda)];
  const derecha = girado.reduce((m, q, i) => (q[0] > girado[m][0] ? i : m), 0);
  const [ida, vuelta] = [girado.slice(0, derecha + 1), [...girado.slice(derecha), girado[0]].reverse()];
  const alto = (l: Punto[]) => l.reduce((s, q) => s + q[1], 0) / l.length;
  const arriba = alto(ida) < alto(vuelta) ? ida : vuelta;
  const [min, ancho] = [arriba[0][0], arriba[arriba.length - 1][0] - arriba[0][0]];
  // Muestreo uniforme en x: permite saber la altura de la ola en cualquier punto.
  return Array.from({ length: 81 }, (_, i): Punto => {
    const x = min + (ancho * i) / 80;
    const j = Math.max(1, arriba.findIndex((q) => q[0] >= x));
    const [p, q] = [arriba[j - 1], arriba[j]];
    return [r(x), r(p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0] || 1))];
  });
}

/**
 * Renglón que sigue la cresta por dentro de la ola, a `hondo` unidades de la superficie.
 * Arranca bajo el agua, para que un texto pueda salir de ella. `en(x)` da la distancia recorrida hasta x.
 */
export function renglon(familia: Familia, hondo: number) {
  const c = cresta(familia).filter(([x]) => x > 200 && x < 885);
  const dentro = c.slice(1, -1).map(([x, y], i): Punto => {
    const [dx, dy] = [c[i + 2][0] - c[i][0], c[i + 2][1] - c[i][1]];
    const l = Math.hypot(dx, dy);
    return [x - (dy / l) * hondo, y + (dx / l) * hondo];
  });
  // Media móvil: borra las esquinas del dibujo, que harían saltar las letras.
  const puntos = dentro.map((_, i): Punto => {
    const v = dentro.slice(Math.max(0, i - 3), i + 4);
    return [r(v.reduce((s, q) => s + q[0], 0) / v.length), r(v.reduce((s, q) => s + q[1], 0) / v.length)];
  });
  const en = (x: number) => {
    let l = 0;
    for (let i = 1; i < puntos.length && puntos[i][0] <= x; i++) l += Math.hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]);
    return r(l);
  };
  return { d: `M${puntos.join('L')}`, en };
}

/**
 * Banda ondulada que se repite cada 1440 unidades, para desplazarla sin costuras.
 * Rellena desde la onda hasta `hasta`: el alto del dibujo (marea) o 0 (ola que cae desde arriba).
 */
export function banda(i: number, base: number, hasta: number) {
  const y = (x: number) => superficie(i, base, x);
  const m = (x: number) => pendiente(i, x);
  const paso = 180;
  let d = `M0,${r(y(0))}`;
  for (let x = 0; x < ANCHO_BANDA; x += paso) {
    const s = x + paso;
    d += `C${x + 60},${r(y(x) + m(x) * 60)} ${s - 60},${r(y(s) - m(s) * 60)} ${s},${r(y(s))}`;
  }
  return `${d}V${hasta}H0Z`;
}

/** Interior del barco azul, para teñirlo con `color`. El svg que lo contenga debe llevar la clase `barco-svg`. */
export const barcoAzul = readFileSync(join(carpeta, 'Barco Azul sin ola.svg'), 'utf8')
  .match(/<g[\s\S]*<\/g>/)![0]
  .replaceAll('rgb(5,13,77)', 'currentColor');
