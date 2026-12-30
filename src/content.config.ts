import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (carpeta: string) => glob({ base: `./src/content/${carpeta}`, pattern: '**/*.{md,mdx}' });
const repo = z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'Usa el formato propietario/repositorio');

const areas = defineCollection({
  loader: md('areas'),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
  }),
});

const tecnologias = defineCollection({
  loader: file('src/data/tecnologias.json'),
  schema: z.object({
    nombre: z.string(),
    ambito: z.enum(['construir', 'integrar', 'operar', 'razonar']),
    uso: z.string(),
    areas: z.array(reference('areas')).min(1),
  }),
});

const comun = {
  titulo: z.string(),
  /** Un borrador no aparece en ninguna página. */
  borrador: z.boolean().default(false),
  areas: z.array(reference('areas')).min(1),
  tecnologias: z.array(reference('tecnologias')).min(1),
  repos: z.array(repo).default([]),
};

const proyectos = defineCollection({
  loader: md('proyectos'),
  schema: z.object({
    ...comun,
    resumen: z.string(),
    /** Segunda frase de la ficha: lo que lo hace distinto. */
    gancho: z.string().optional(),
    estado: z.enum(['publicado', 'en desarrollo', 'experimental']),
    /** El destacado es el que sale primero en /proyectos/. Solo puede haber uno. */
    destacado: z.boolean().default(false),
    /** Puesto tras el destacado, de menor a mayor. Los que no lo indican van después, por orden alfabético. */
    orden: z.number().optional(),
    /** Publicado dentro de la organización OathForge. */
    oathforge: z.boolean().default(false),
    /** Su color en la web, uno de los cuatro ámbitos de la portada. */
    ambito: z.enum(['construir', 'integrar', 'operar', 'razonar']).default('construir'),
  }),
});

const laboratorio = defineCollection({
  loader: md('laboratorio'),
  schema: z.object({
    ...comun,
    tema: z.string(),
    estado: z.enum(['explorando', 'funciona', 'descartado']),
    pregunta: z.string(),
    resultado: z.string(),
  }),
});

const articulos = defineCollection({
  loader: md('articulos'),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    borrador: z.boolean().default(false),
    fecha: z.coerce.date(),
    areas: z.array(reference('areas')).default([]),
  }),
});

export const collections = { areas, tecnologias, proyectos, laboratorio, articulos };
