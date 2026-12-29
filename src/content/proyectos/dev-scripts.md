---
titulo: "dev-scripts"
resumen: "Scripts de Bash y Python para tareas repetidas: actualizar muchos repositorios a la vez, limpiar ramas o generar identificadores UUIDv7."
estado: "publicado"
ambito: "operar"
areas: ["devops", "software-engineering"]
tecnologias: ["bash", "python", "maven"]
repos: ["Ciorraga/dev-scripts"]
---

## El problema

Con muchos repositorios en una carpeta, ponerlos al día o saber cuál tiene cambios sin guardar es repetir las mismas órdenes una y otra vez.

Cada script resuelve una sola de esas tareas y tiene su propia documentación.

## Qué incluye

- `update_repos` lleva todos los repositorios de una carpeta a la rama que indiques.
- `repo-status-all` enseña el estado de todos de un vistazo.
- `branch-cleaner` detecta las ramas locales que ya sobran y, si se lo pides, las borra.
- `build_maven_projects` ejecuta Maven en todos los proyectos de una carpeta.
- `generate_uuid_v7` y `uuid7_sql_replacer` generan identificadores UUIDv7 y los sustituyen en sentencias SQL sencillas.

## Decisiones

- **Ante la duda, no tocar.** `update_repos` se salta los repositorios con cambios sin guardar y solo avanza si no hay que mezclar nada.
- **Un resumen al final.** Dice qué ha ido bien, qué no y por qué.
