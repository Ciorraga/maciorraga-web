---
titulo: "LevantIA"
resumen: "Agente de IA que lee la documentación de un sistema existente y escribe su levantamiento funcional: qué hace, quién participa, qué reglas aplica y qué falta por saber."
gancho: "Cada afirmación cita su origen. Lo que no está claro lo pregunta, y lo que no está en las fuentes no se lo inventa."
estado: "publicado"
ambito: "razonar"
destacado: true
oathforge: true
areas: ["inteligencia-artificial", "sistemas-agenticos", "software-engineering"]
tecnologias: ["skills", "workflows", "contexto", "claude", "opencode", "python"]
repos: ["Oathforge/LevantIA"]
---

## El problema

Muchos sistemas en marcha tienen la documentación repartida en ficheros que nadie ha cruzado entre sí. Antes de cambiarlos hay que saber qué hacen de verdad, y reconstruirlo a mano es lento.

LevantIA convierte esos documentos en una guía funcional, una ficha por proceso de negocio, un glosario y una lista de preguntas abiertas.

## Cómo trabaja

1. **Extrae** afirmaciones de las fuentes, con su origen y su grado de confianza.
2. **Agrupa** esas afirmaciones por proceso de negocio y propone un mapa.
3. **Pregunta** lo que no está claro y cambia el comportamiento.
4. **Redacta** la guía y las fichas. Un comprobador exige las citas.
5. **Evalúa** el resultado frente a 13 criterios y da un veredicto.

## Decisiones

- **Todo lleva su origen.** Así cualquiera puede comprobar de dónde sale una regla.
- **La persona decide.** El mapa de procesos se aprueba antes de redactar nada.
- **Sin dependencias.** Solo necesita Python 3.11 o superior y un asistente que lea archivos y ejecute comandos, como Claude Code u OpenCode.

## Cómo se usa

Copia tu documentación en una carpeta dentro de `source/`, abre tu asistente en la carpeta de LevantIA y pídeselo:

```text
Lee levantia_agent.md y haz el levantamiento funcional de source/mi-sistema.
```
