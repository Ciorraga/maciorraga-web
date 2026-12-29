<div align="center">

<img src="public/favicon.svg" alt="maciorraga logo" width="72" height="72" />

# maciorraga-web

Personal website of Miguel Á. Ciorraga, senior developer.<br />
Backend, architecture and agentic software development.

[![Version](https://img.shields.io/badge/version-1.0.0-ff7aa8)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-5cc0ff)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2022.12-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)

**English** · [Español](README.es.md)

</div>

![Website preview](public/og.png)

## About

A static, single-page site built with [Astro](https://astro.build). The site itself is written in Spanish. It has:

- An **interactive circuit** of technologies, with separate layouts for desktop and mobile.
- A walkthrough of **how I work with AI agents**: plan, specification, agents, skills and review.
- **Projects** and **lab** experiments, linked to their repositories.

No UI framework and no analytics: plain HTML and CSS with a small amount of JavaScript.

## Getting started

Requires Node.js 22.12 or later.

```bash
git clone https://github.com/Ciorraga/maciorraga-web.git
cd maciorraga-web
npm install
npm run dev
```

The site is then available at `http://localhost:4321`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the build locally |
| `npm run check` | Type-checks the project |
| `npm run sync:github` | Updates repository languages and licences from the GitHub API |

To open it on a phone on the same network, run `npm run dev -- --host`.

## Project structure

```text
images/              Brand kit (source files for the logo)
public/              Favicon, social image and robots.txt
scripts/             GitHub sync
src/
├── content/         Areas, projects and lab entries (Markdown)
├── data/
│   ├── sitio.ts           Name, SEO texts and contact links
│   ├── tecnologias.json   Technology catalogue
│   ├── placa.ts           Circuit positions and connections
│   └── metodo.ts          "How I work with AI" steps
├── components/      Project card and one visual per project
├── layouts/         HTML shell, metadata and shared header
├── lib/             Content loading and validation
└── pages/           Home, projects, lab and sitemap
```

## Editing content

- **Add a project or lab entry:** create a Markdown file in `src/content/proyectos` or `src/content/laboratorio`, then run `npm run sync:github`. Each project gets its own page automatically. To give it a visual, create one in `src/components/visuales` and register it in `Visual.astro`.
- **Show a technology on the circuit:** add it to `tecnologias.json`, then give it a desktop position, a mobile cell and a connection in `placa.ts`. Technologies without a position stay in the catalogue but are not drawn.
- **Add a page:** include its path in `src/pages/sitemap.xml.ts`.

The build fails with a clear message if a reference points to something that does not exist.

## Deployment

`npm run build` produces static files in `dist/`, which any static host can serve. If you use another domain, change it in `astro.config.mjs` and `public/robots.txt`.

## License

[MIT](LICENSE) © 2026 Miguel Á. Ciorraga
