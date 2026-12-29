---
titulo: "backend-common-toolkit"
resumen: "Librería Java con lo que se repite en cada servicio Spring Boot: errores HTTP, validación, API Keys, cifrado y paginación. Tiene módulos aparte para JPA y MongoDB."
estado: "publicado"
destacado: true
oathforge: true
areas: ["backend", "software-engineering", "arquitectura"]
tecnologias: ["java", "spring-boot", "maven", "rest", "openapi", "jpa", "mongodb"]
repos: ["Oathforge/backend-common-toolkit", "Oathforge/backend-common-toolkit-jpa", "Oathforge/backend-common-toolkit-mongo"]
---

Reúne piezas técnicas sin lógica de negocio, para que un servicio nuevo no empiece copiando código del anterior.

## Decisiones

- **La persistencia va aparte.** El módulo base no obliga a usar ninguna base de datos. Quien necesita JPA o MongoDB declara solo ese módulo, que ya incluye la base.
- **Lo opcional se activa por configuración.** CORS, OpenAPI y las utilidades geoespaciales se activan mediante propiedades.
- **Identificadores ordenados en el tiempo.** Los módulos de persistencia comparten auditoría y generación de UUID ordenados.
