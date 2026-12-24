/** Colores de cada postal y de la página de su proyecto. */
export const temas = {
  mar: { fondo: '#e5d595', letra: '#d04a00', familia: 'Oceano', tonos: undefined },
  carmin: { fondo: '#6e0718', letra: '#f9f2e9', familia: 'sol', tonos: ['#851426', '#a02c3b', '#bd5058', '#d98482'] },
  jade: { fondo: '#86bfbb', letra: '#0d3f41', familia: 'Oceano', tonos: ['#6fb0ad', '#56a09f', '#439291', '#328385', '#287779', '#216b6d', '#17595b', '#0d3f41'] },
  sol: { fondo: '#050d4d', letra: '#f9f2e9', familia: 'sol', tonos: undefined },
} as const;

type Pagina = {
  fondo: string;
  letra: string;
  /** ¿Fondo oscuro? Decide el color del menú. */
  oscuro: boolean;
  /** Paso de la cabecera al papel, de arriba abajo. */
  marea: string[];
  /** Botón principal, de fuera adentro, y su letra. */
  boton: [string, string, string];
  letraBoton: string;
};

/** Cabecera de cada página de proyecto, por id de postal. */
export const paginas: Record<string, Pagina> = {
  tropicana: { fondo: '#050d4d', letra: '#f9f2e9', oscuro: true, marea: ['#1f2973', '#303fad', '#4c5ac2', '#76b4d2', '#f9f2e9'], boton: ['#e4a760', '#e18011', '#bf4300'], letraBoton: '#f9f2e9' },
  gym: { fondo: '#e5d595', letra: '#050d4d', oscuro: false, marea: ['#ecdfae', '#f0e7c3', '#f9f2e9'], boton: ['#76b4d2', '#303fad', '#1f2973'], letraBoton: '#f9f2e9' },
  carta: { fondo: '#6e0718', letra: '#f9f2e9', oscuro: true, marea: ['#851426', '#a02c3b', '#bd5058', '#d98482', '#f9f2e9'], boton: ['#f9f2e9', '#d98482', '#6e0718'], letraBoton: '#f9f2e9' },
  opengym: { fondo: '#86bfbb', letra: '#0d3f41', oscuro: false, marea: ['#a3cfcb', '#c6e0da', '#f9f2e9'], boton: ['#56a09f', '#216b6d', '#0d3f41'], letraBoton: '#f9f2e9' },
};
