---
titulo: "backend-common-toolkit"
resumen: "Librería Java con lo que se repite en cada servicio Spring Boot: errores HTTP, validación, API Keys, cifrado y paginación. Tiene módulos aparte para JPA y MongoDB."
estado: "publicado"
oathforge: true
areas: ["backend", "software-engineering", "arquitectura"]
tecnologias: ["java", "spring-boot", "maven", "rest", "openapi", "jpa", "mongodb"]
repos: ["Oathforge/backend-common-toolkit", "Oathforge/backend-common-toolkit-jpa", "Oathforge/backend-common-toolkit-mongo"]
---

## El problema

Cada servicio nuevo suele empezar copiando código del anterior: el manejador de errores, las validaciones, la paginación. Con el tiempo, cada copia acaba siendo distinta.

Esta librería reúne esas piezas técnicas, sin lógica de negocio, en una dependencia normal de Maven.

## Qué incluye

- **API:** errores HTTP con un formato común, paginación, CORS y OpenAPI.
- **Seguridad:** acceso con API Key y cifrado de datos.
- **Validación:** contraseñas, UUID e imágenes.
- **Integración:** URL públicas de ficheros y trazas de las llamadas con `WebClient`.
- **Geoespacial:** utilidades opcionales para trabajar con coordenadas.
- **Persistencia:** módulos aparte para JPA y MongoDB.

## Decisiones

- **La persistencia va aparte.** El módulo base no obliga a usar ninguna base de datos. Quien necesita JPA o MongoDB declara solo ese módulo, que ya incluye la base.
- **Lo opcional se activa por configuración.** CORS, OpenAPI y las utilidades geoespaciales se activan mediante propiedades.
- **Identificadores ordenados en el tiempo.** Los módulos de persistencia comparten auditoría y generación de UUID ordenados.

## Cómo se usa

Está en Maven Central como `io.github.oathforge:backend-common-toolkit`. Lo opcional se enciende desde la configuración del servicio:

```yaml
backend-toolkit:
  security:
    cors:
      enabled: true
      allowed-origin-patterns: "https://example.com"
      paths: "/api/**"
```
