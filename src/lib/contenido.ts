import { getCollection } from 'astro:content';
import github from '../data/github.json';
import { sitio } from '../data/sitio';

const repos = github as Record<string, { lenguaje: string | null; licencia: string | null }>;

export const AMBITOS = [
  { id: 'razonar', nombre: 'IA', texto: 'Modelos, agentes y el contexto con el que trabajan.' },
  { id: 'construir', nombre: 'Código', texto: 'Los lenguajes y marcos con los que escribo servicios y utilidades.' },
  { id: 'integrar', nombre: 'Integración', texto: 'Contratos, datos e identidad: lo que une unas piezas con otras.' },
  { id: 'operar', nombre: 'Operación', texto: 'Lo que lleva el software a un entorno y lo mantiene en marcha.' },
] as const;

export const COLOR = { razonar: '#ff7aa8', construir: '#5cc0ff', integrar: '#ab98ff', operar: '#ffc566' } as const;

export const contacto = [
  { icono: 'github', texto: 'GitHub', url: sitio.github },
  { icono: 'linkedin', texto: 'LinkedIn', url: sitio.linkedin },
].filter((c): c is { icono: 'github' | 'linkedin'; texto: string; url: string } => !!c.url);

/** El correo sale codificado en la página para que los bots no lo recojan. Lo recompone el navegador al usar el botón. */
export const correoOculto = sitio.correoAlReves && btoa(sitio.correoAlReves);

/** Carga lo publicable y detiene la compilación si algo apunta a donde no debe. */
export async function cargar() {
  const areas = (await getCollection('areas')).map((a) => ({ id: a.id, nombre: a.data.titulo, resumen: a.data.resumen }));
  const tecnologias = (await getCollection('tecnologias')).map((t) => ({
    id: t.id, nombre: t.data.nombre, ambito: t.data.ambito, uso: t.data.uso, areas: t.data.areas.map((a) => a.id),
  }));
  const comun = (d: { areas: { id: string }[]; tecnologias: { id: string }[]; repos: string[] }) => ({
    areas: d.areas.map((a) => a.id),
    tecnologias: d.tecnologias.map((t) => t.id),
    enlaces: d.repos.map((r) => ({ texto: r.split('/')[1], url: `https://github.com/${r}`, licencia: repos[r]?.licencia ?? null })),
  });
  const vivos = ({ data }: { data: { borrador: boolean } }) => !data.borrador;
  const puesto = ({ data }: { data: { destacado: boolean; orden?: number } }) => (data.destacado ? -Infinity : data.orden ?? Number.MAX_VALUE);
  const crudosP = (await getCollection('proyectos', vivos)).sort((a, b) => (puesto(a) < puesto(b) ? -1 : puesto(a) > puesto(b) ? 1 : a.id.localeCompare(b.id)));
  const crudosL = await getCollection('laboratorio', vivos);

  const idsA = new Set(areas.map((a) => a.id));
  const idsT = new Set<string>(tecnologias.map((t) => t.id));
  for (const e of [...crudosP, ...crudosL]) {
    for (const a of e.data.areas) if (!idsA.has(a.id)) throw new Error(`"${e.id}" apunta al área "${a.id}", que no existe.`);
    for (const t of e.data.tecnologias) if (!idsT.has(t.id)) throw new Error(`"${e.id}" apunta a la tecnología "${t.id}", que no existe.`);
    for (const r of e.data.repos) if (!repos[r]) throw new Error(`Falta "${r}" en github.json. Ejecuta: npm run sync:github`);
  }

  const proyectos = crudosP.map((p) => ({
    id: p.id, ruta: `/proyectos/${p.id}/`, nombre: p.data.titulo, resumen: p.data.resumen, gancho: p.data.gancho, color: COLOR[p.data.ambito], estado: p.data.estado,
    destacado: p.data.destacado, oathforge: p.data.oathforge, ...comun(p.data),
  }));
  const laboratorio = crudosL.map((l) => ({
    id: l.id, nombre: l.data.titulo, tema: l.data.tema, estado: l.data.estado,
    pregunta: l.data.pregunta, resultado: l.data.resultado, ...comun(l.data),
  }));
  for (const p of proyectos) if (!p.enlaces.length) throw new Error(`"${p.id}" necesita al menos un repositorio.`);
  const destacado = proyectos.find((p) => p.destacado);
  if (!destacado || proyectos.filter((p) => p.destacado).length > 1) throw new Error('Debe haber un único proyecto destacado.');
  return { areas, tecnologias, proyectos, laboratorio, destacado, otros: proyectos.filter((p) => p !== destacado) };
}

export type Proyecto = Awaited<ReturnType<typeof cargar>>['proyectos'][number];
