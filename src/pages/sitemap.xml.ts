import type { APIRoute } from 'astro';
import { cargar } from '../lib/contenido';

/** Los proyectos entran solos. Añade aquí cualquier otra página nueva que deba salir en buscadores. */
const PAGINAS = ['/', '/proyectos/', '/laboratorio/'];

export const GET: APIRoute = async ({ site }) => {
  const paginas = [...PAGINAS, ...(await cargar()).proyectos.map((p) => p.ruta)];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
