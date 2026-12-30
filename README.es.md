<div align="center">

<img src="public/favicon.svg" alt="Logotipo de maciorraga" width="72" height="72" />

# maciorraga-web

Web personal de Miguel Á. Ciorraga, desarrollador senior.<br />
Backend, arquitectura y desarrollo de software con agentes.

[![Versión](https://img.shields.io/badge/versi%C3%B3n-1.2.0-ff7aa8)](package.json)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-5cc0ff)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2022.12-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)

[English](README.md) · **Español**

</div>

![Vista previa de la web](public/og.png)

## Qué es

Una web estática de una sola página, hecha con [Astro](https://astro.build). Tiene:

- Una **red de nodos interactiva** de tecnologías, con una composición para escritorio y otra para móvil.
- Un recorrido por **cómo trabajo con agentes de IA**: plan, especificación, agentes, skills y revisión.
- **Proyectos** y pruebas de **laboratorio**, enlazados a sus repositorios.

Sin framework de interfaz ni analítica: HTML y CSS con muy poco JavaScript.

## Puesta en marcha

Necesita Node.js 22.12 o posterior.

```bash
git clone https://github.com/Ciorraga/maciorraga-web.git
cd maciorraga-web
npm install
npm run dev
```

La web queda disponible en `http://localhost:4321`.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Arranca el servidor de desarrollo |
| `npm run build` | Compila la web estática en `dist/` |
| `npm run preview` | Sirve en local lo compilado |
| `npm run check` | Comprueba los tipos |
| `npm run sync:github` | Actualiza lenguajes y licencias de los repositorios desde la API de GitHub |

Para abrirla en un móvil de la misma red: `npm run dev -- --host`.

## Estructura

```text
images/              Kit de marca (originales del logotipo)
public/              Favicon, imagen para redes y robots.txt
scripts/             Sincronización con GitHub
src/
├── content/         Áreas, proyectos y laboratorio (Markdown)
├── data/
│   ├── sitio.ts           Nombre, textos para buscadores y contacto
│   ├── tecnologias.json   Catálogo de tecnologías
│   ├── placa.ts           Posiciones y conexiones de los nodos
│   └── metodo.ts          Pasos de «Cómo trabajo con IA»
├── components/      Ficha de proyecto y un visual por proyecto
├── layouts/         Estructura HTML, metadatos y cabecera común
├── lib/             Carga y validación del contenido
└── pages/           Portada, proyectos, laboratorio y sitemap
```

## Editar el contenido

- **Añadir un proyecto o una prueba de laboratorio:** crea un fichero Markdown en `src/content/proyectos` o `src/content/laboratorio` y ejecuta `npm run sync:github`. Cada proyecto tiene su página sin hacer nada más. Si quieres darle un visual, créalo en `src/components/visuales` y regístralo en `Visual.astro`.
- **Mostrar una tecnología en la red:** añádela a `tecnologias.json` y dale posición de escritorio, casilla de móvil y conexión en `placa.ts`. Las que no tienen posición siguen en el catálogo, pero no se pintan.
- **Añadir una página:** incluye su ruta en `src/pages/sitemap.xml.ts`.

Si una referencia apunta a algo que no existe, la compilación se detiene con un mensaje claro.

## Despliegue

`npm run build` genera ficheros estáticos en `dist/`, que puede servir cualquier alojamiento estático. Si usas otro dominio, cámbialo en `astro.config.mjs` y en `public/robots.txt`.

## Licencia

[MIT](LICENSE) © 2026 Miguel Á. Ciorraga
