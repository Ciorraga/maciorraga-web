---
titulo: "ma-hogar"
resumen: "Panel familiar para tener en casa: el tiempo, el calendario, la domótica, las noticias y los gastos en una sola web."
gancho: "Funciona en un PC o en una Raspberry Pi, y tus datos se guardan en tu equipo."
estado: "publicado"
ambito: "construir"
orden: 1
areas: ["software-engineering", "backend"]
tecnologias: ["python", "fastapi", "sqlite", "frontend", "docker"]
repos: ["Ciorraga/ma-hogar"]
---

## El problema

Lo que hace falta saber en casa suele estar repartido: una aplicación para el tiempo, otra para el calendario, otra para las luces y la del banco para los gastos.

ma-hogar lo reúne en una web que se abre desde el ordenador, el móvil o una tableta, sin subir los datos a un servicio de terceros.

## Qué incluye

- **Inicio:** reloj, tiempo, próximos eventos, domótica y noticias, sobre un cielo que cambia con la hora y el tiempo. Los bloques se ocultan y se reordenan.
- **Economía:** subes el extracto del banco y ves los gastos y los ingresos por meses y por tipo.
- **Domótica:** luces, enchufes, persianas, ventiladores y termostatos, a través del Home Assistant que ya tengas.
- **Calendario:** calendarios privados de Google, en solo lectura, y festivos de España.
- **Noticias:** las fuentes RSS que elijas.

## Decisiones

- **Pensado para la red local.** No está hecho para exponerlo a Internet. Solo sale fuera para consultar el tiempo, los calendarios y las noticias.
- **El extracto no se conserva.** Se procesa en tu servidor y solo se guardan sus movimientos. Si corriges el tipo de gasto de un comercio, lo recuerda para los siguientes.
- **Solo toca lo que eliges.** De Home Assistant únicamente maneja los dispositivos que hayas seleccionado, y el token se guarda cifrado.
- **Una copia al día.** Las copias de seguridad se hacen solas y se pueden descargar desde los ajustes.
- **Pocas piezas.** FastAPI y SQLite por detrás; HTML, CSS y JavaScript por delante, sin framework ni compilación.

## Cómo se usa

Necesitas Docker con Compose:

```bash
git clone https://github.com/Ciorraga/ma-hogar.git
cd ma-hogar
cp .env.example .env
docker compose up -d --build
```

Abre `http://localhost:8080` y crea el primer usuario. Lo demás se configura desde **Ajustes**.

Para entrar desde otros dispositivos de casa, pon `HOST_BIND=0.0.0.0` en `.env`, repite `docker compose up -d` y usa la IP del equipo.
