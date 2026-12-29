/**
 * La red enseña una selección, no el catálogo entero: lo que no tenga posición aquí sigue en tecnologias.json,
 * disponible para proyectos y laboratorio, pero no se pinta.
 * Reparto: servicios a la izquierda, IA en el centro, nube a la derecha y lenguajes abajo.
 */
type Punto = [number, number];
export const CENTRO = 'workflows';

/** Escritorio, sobre un lienzo de 900 × 600. Cada punto es el centro de un nodo; su nombre va debajo. */
export const ANCHO = 900;
export const ALTO = 600;
export const POSICIONES: Record<string, Punto> = {
  claude: [285, 62], codex: [442, 36], opencode: [622, 58],
  especificaciones: [318, 192], contexto: [608, 186],
  workflows: [450, 288],
  skills: [322, 392], mcp: [584, 388],
  java: [282, 528], python: [462, 540], frontend: [632, 522],
  'spring-boot': [196, 296], rest: [88, 150], keycloak: [48, 268], postgresql: [66, 396], mongodb: [150, 486],
  'ci-cd': [706, 292], docker: [802, 142], kubernetes: [852, 262], aws: [838, 392], azure: [752, 480],
};

/** Móvil, sobre un lienzo de 360 × 504: tres columnas y siete filas. La del centro va en zigzag para que se vean las líneas. */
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
const ZIGZAG = [180, 212, 156, 180, 146, 212, 180];
export const POSICIONES_MOVIL: Record<string, Punto> = Object.fromEntries(
  FILAS_MOVIL.flatMap((fila, y) => fila.map((id, x) => [id, [[50, ZIGZAG[y], 310][x], 24 + y * 72]] as [string, Punto])),
);

/** Qué se une con qué. Todo cuelga de tres piezas: el centro, Spring Boot y CI/CD. Al final, relaciones entre vecinos. */
export const PISTAS: [string, string][] = [
  ...['java', 'python', 'frontend', 'claude', 'codex', 'opencode', 'especificaciones', 'contexto', 'skills', 'mcp', 'spring-boot', 'ci-cd'].map((id): [string, string] => [CENTRO, id]),
  ...['rest', 'keycloak', 'postgresql', 'mongodb'].map((id): [string, string] => ['spring-boot', id]),
  ...['docker', 'kubernetes', 'aws', 'azure'].map((id): [string, string] => ['ci-cd', id]),
  ['java', 'spring-boot'], ['rest', 'keycloak'], ['docker', 'kubernetes'], ['kubernetes', 'aws'],
];

export const trazar = (a: string, b: string) => `M${POSICIONES[a]}L${POSICIONES[b]}`;
export const trazarMovil = (a: string, b: string) => `M${POSICIONES_MOVIL[a]}L${POSICIONES_MOVIL[b]}`;
