/**
 * La placa enseña una selección, no el catálogo entero: lo que no tenga posición aquí sigue en tecnologias.json,
 * disponible para proyectos y laboratorio, pero no se pinta.
 * Composición simétrica: servicios a la izquierda, IA en el centro, nube a la derecha y lenguajes abajo.
 */
type Punto = [number, number];
export const CENTRO = 'workflows';

/** Escritorio, sobre un lienzo de 900 × 600. */
export const ANCHO = 900;
export const ALTO = 600;
export const POSICIONES: Record<string, Punto> = {
  claude: [290, 60], codex: [450, 60], opencode: [610, 60],
  especificaciones: [330, 180], contexto: [570, 180],
  workflows: [450, 300],
  skills: [330, 420], mcp: [570, 420],
  java: [290, 540], python: [450, 540], frontend: [610, 540],
  'spring-boot': [225, 300], rest: [75, 120], keycloak: [75, 240], postgresql: [75, 360], mongodb: [75, 480],
  'ci-cd': [675, 300], docker: [825, 120], kubernetes: [825, 240], aws: [825, 360], azure: [825, 480],
};

/** Móvil, sobre un lienzo de 360 × 504: tres columnas y siete filas, con el mismo reparto. */
export const ANCHO_MOVIL = 360;
export const ALTO_MOVIL = 504;
const FILAS_MOVIL = [
  ['claude', 'codex', 'opencode'],
  ['rest', 'contexto', 'docker'],
  ['keycloak', 'especificaciones', 'kubernetes'],
  ['spring-boot', 'workflows', 'ci-cd'],
  ['postgresql', 'skills', 'aws'],
  ['mongodb', 'mcp', 'azure'],
  ['java', 'python', 'frontend'],
];
export const POSICIONES_MOVIL: Record<string, Punto> = Object.fromEntries(
  FILAS_MOVIL.flatMap((fila, y) => fila.map((id, x) => [id, [[55, 180, 305][x], 36 + y * 72]] as [string, Punto])),
);

/** Qué se une con qué. Todo cuelga de tres piezas: el centro, Spring Boot y CI/CD. Los lenguajes van primero para que los tramos comunes tomen el color de la IA. */
export const PISTAS: [string, string][] = [
  ...['java', 'python', 'frontend', 'claude', 'codex', 'opencode', 'especificaciones', 'contexto', 'skills', 'mcp', 'spring-boot', 'ci-cd'].map((id): [string, string] => [CENTRO, id]),
  ...['rest', 'keycloak', 'postgresql', 'mongodb'].map((id): [string, string] => ['spring-boot', id]),
  ...['docker', 'kubernetes', 'aws', 'azure'].map((id): [string, string] => ['ci-cd', id]),
];

/** Sale en horizontal hasta un tronco vertical (en `x`), gira a 45° y llega en horizontal. */
const porTronco = ([x1, y1]: Punto, [x2, y2]: Punto, x: number, c: number) => {
  const sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
  return `M${x1} ${y1}H${x - sx * c}l${sx * c} ${sy * c}V${y2 - sy * c}l${sx * c} ${sy * c}H${x2}`;
};
/** Sale en vertical por la columna central y se abre a la altura `y`. */
const porColumna = ([x1, y1]: Punto, [x2, y2]: Punto, y: number, c: number) => {
  const sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
  return `M${x1} ${y1}V${y - sy * c}l${sx * c} ${sy * c}H${x2 - sx * c}l${sx * c} ${sy * c}V${y2}`;
};
/** Extremos de los tríos de arriba y de abajo, y altura a la que se abre su cable: [escritorio, móvil]. */
const TRIOS: Record<string, [number, number]> = { claude: [112, 72], opencode: [112, 72], java: [488, 432], frontend: [488, 432] };

export function trazar(a: string, b: string) {
  const p = POSICIONES[a], q = POSICIONES[b];
  if (TRIOS[b]) return porColumna(p, q, TRIOS[b][0], 12);
  if (a !== CENTRO) return porTronco(p, q, (p[0] + q[0]) / 2, 12);
  return `M${p}L${q}`;
}
export function trazarMovil(a: string, b: string) {
  const p = POSICIONES_MOVIL[a], q = POSICIONES_MOVIL[b];
  return TRIOS[b] ? porColumna(p, q, TRIOS[b][1], 6) : `M${p}L${q}`;
}
