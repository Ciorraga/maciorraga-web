# Maciorraga Minimal Dark — Brand & Asset Kit

Este paquete contiene los activos vectoriales y las reglas de diseño para integrar la identidad visual de **maciorraga** en tu web personal (ideal para pasárselo directamente como contexto a Claude Code / Cursor).

## Paleta de colores
- **Fondo principal (Azul noche):** `#0B101E`
- **Primario / Logotipo / Texto principal:** `#FFFFFF`
- **Bordes y divisores (Gris pizarra):** `#2A344D`
- **Texto secundario (Gris azulado):** `#8E9AAF`

## Tipografía
- **Familia:** `Inter` (pesos `400` para cuerpo y `700` para titulares)

## Archivos incluidos
- `logo-mc-white.svg`: Monograma M+C en blanco puro sobre fondo transparente (para la cabecera / navbar).
- `logo-mc-dark.svg`: Monograma sobre fondo cuadrado redondeado `#0B101E` (avatar, perfil social, OpenGraph).
- `logo-mc-light.svg`: Versión invertida en `#0B101E` sobre fondo blanco `#FFFFFF`.
- `favicon.svg`: Favicon optimizado para pestañas de navegador.
- `tokens.css`: Variables CSS listas para importar.

## Uso rápido en HTML
```html
<!-- Favicon -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />

<!-- Navbar Lockup -->
<a href="/" style="display: flex; align-items: center; gap: 10px; color: #FFFFFF; text-decoration: none; font-family: 'Inter', sans-serif; font-weight: 700;">
  <img src="/logo-mc-white.svg" alt="maciorraga logo" width="28" height="28" />
  <span>maciorraga</span>
</a>
```
