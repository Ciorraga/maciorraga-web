/** Cómo trabajo con IA: un mismo cambio, de la idea a la integración. Los ficheros son ejemplos. */
export const metodo = [
  {
    titulo: 'Planifico antes de generar',
    texto: 'El agente empieza leyendo, sin permiso para escribir. De ahí sale un plan corto que reviso y corrijo: qué se toca, qué se queda fuera y qué puede salir mal. Cambiar de idea aquí cuesta una línea.',
    puntos: ['Explorar el código primero', 'Tareas pequeñas, que se puedan revisar', 'Nada se genera sin un plan aprobado'],
    fichero: 'plan.md',
    codigo: `# Añadir caché al catálogo

## Alcance
- Cachear la consulta de productos por tienda
- Fuera: precios y existencias

## Tareas
1. Escribir la especificación
2. Configurar la caché y su caducidad
3. Vaciarla al modificar un producto
4. Probar aciertos, fallos y vaciado

## Riesgo
Servir datos antiguos tras una modificación`,
  },
  {
    titulo: 'Escribo la especificación',
    texto: 'Trabajo con Spec-Driven Development (SDD): la especificación manda y el código la cumple. Describe el comportamiento con criterios que se pueden comprobar, así que el agente sabe qué hacer y yo sé cuándo está terminado.',
    puntos: ['Requisitos sin ambigüedad', 'Criterios de aceptación que acaban siendo pruebas', 'Si cambia el requisito, cambia primero la especificación'],
    fichero: 'specs/cache-catalogo/spec.md',
    codigo: `## Requisito: lectura desde caché

CUANDO se consulta el catálogo de una tienda
Y la respuesta está en caché
ENTONCES no se accede a la base de datos

## Requisito: datos actualizados

CUANDO se modifica un producto
ENTONCES la siguiente consulta de su tienda
devuelve el producto modificado`,
  },
  {
    titulo: 'Creo agentes con un papel claro',
    texto: 'En lugar de un único asistente para todo, defino agentes especializados: uno explora, otro implementa y otro revisa. Cada uno recibe solo el contexto y las herramientas que necesita. Quien revisa no puede editar.',
    puntos: ['Una responsabilidad por agente', 'Permisos mínimos', 'Contexto separado, para que uno no arrastre los errores de otro'],
    fichero: '.claude/agents/revisor.md',
    codigo: `---
name: revisor
description: Revisa un cambio contra su
  especificación antes de integrarlo.
tools: Read, Grep, Glob
---

Lee la especificación y después el cambio.
Por cada criterio, indica si se cumple
y en qué fichero y línea.

No propongas mejoras fuera del alcance.`,
  },
  {
    titulo: 'Convierto lo repetido en skills',
    texto: 'Cuando explico lo mismo dos veces, lo escribo como skill: instrucciones, ejemplos y scripts que el agente carga solo cuando la tarea lo pide. Así las convenciones del proyecto viven en el repositorio y no en mi memoria.',
    puntos: ['Se versionan junto al código', 'Se cargan bajo demanda y gastan menos contexto', 'Con MCP, el agente llega a herramientas y datos externos'],
    fichero: '.claude/skills/pruebas-spring/SKILL.md',
    codigo: `---
name: pruebas-spring
description: Escribe pruebas de integración en
  servicios Spring Boot. Úsala al añadir o
  cambiar un endpoint o una consulta.
---

1. Parte de los criterios de la especificación.
2. Usa una base de datos real en contenedor.
3. Nombra cada prueba por su comportamiento.
4. Ejecuta scripts/verificar.sh al terminar.`,
  },
  {
    titulo: 'Compruebo y decido yo',
    texto: 'El trabajo de un agente entra por la misma puerta que el de una persona: pruebas, análisis de calidad y revisión. Lo que llega a la rama principal es responsabilidad mía, lo haya escrito quien lo haya escrito.',
    puntos: ['Pruebas y análisis automáticos', 'Revisión contra la especificación', 'La última palabra es humana'],
    fichero: 'revision.md',
    codigo: `# Revisión: caché del catálogo

- [x] Lectura desde caché
- [x] Datos actualizados tras modificar
- [x] Pruebas de integración
- [x] Análisis de calidad
- [ ] Aprobación humana`,
  },
];
