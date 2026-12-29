// Trae de GitHub el lenguaje y la licencia de los repositorios públicos y los guarda
// en src/data/github.json. Avisa de los que no tienen ficha; no crea ninguna.
// No guarda fechas de actividad a propósito.
import { readFile, readdir, writeFile } from 'node:fs/promises';

const CUENTAS = ['Ciorraga', 'Oathforge'];
// Repositorios que se dejan fuera a propósito.
const FUERA = ['Ciorraga/conduceme', 'Ciorraga/NodeJsChat', 'Oathforge/.github', 'Oathforge/desatranquIA'];
const raiz = new URL('../', import.meta.url);

const repos = {};
for (const cuenta of CUENTAS) {
  for (let pagina = 1; ; pagina++) {
    const r = await fetch(`https://api.github.com/users/${cuenta}/repos?per_page=100&page=${pagina}`, {
      headers: { accept: 'application/vnd.github+json' },
    });
    if (!r.ok) throw new Error(`GitHub respondió ${r.status} para ${cuenta}. No se ha cambiado nada.`);
    const lote = await r.json();
    for (const x of lote) {
      repos[x.full_name] = {
        lenguaje: x.language,
        licencia: x.license?.spdx_id ?? null,
      };
    }
    if (lote.length < 100) break;
  }
}

let fichas = '';
for (const carpeta of ['proyectos', 'laboratorio']) {
  const dir = new URL(`src/content/${carpeta}/`, raiz);
  for (const f of await readdir(dir)) fichas += await readFile(new URL(f, dir), 'utf8');
}

// Con o sin comillas, y sin confundir "toolkit" con "toolkit-jpa".
const tieneFicha = (n) => new RegExp(`${n.replaceAll('.', '\\.')}(?![\\w.-])`).test(fichas);
const conFicha = Object.keys(repos).filter(tieneFicha).sort();
await writeFile(
  new URL('src/data/github.json', raiz),
  JSON.stringify(Object.fromEntries(conFicha.map((n) => [n, repos[n]])), null, 2) + '\n',
);
console.log(`${conFicha.length} repositorios actualizados en src/data/github.json`);

const nuevos = Object.keys(repos).filter((n) => !conFicha.includes(n) && !FUERA.includes(n));
if (nuevos.length) console.log(`Sin ficha en la web:\n${nuevos.map((n) => `  - ${n}`).join('\n')}`);
