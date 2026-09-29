# Digital Node (Astro)

Landing de una sola página para **The Accelerator** (Workana), con casos de estudio en rutas aparte.

## Estructura

| URL | Contenido |
|-----|-----------|
| `/` | Toda la landing: inicio, servicios, portafolio, proceso, testimonios, contacto |
| `/portafolio/[slug]` | Detalle de un proyecto (enlace desde la home) |

El menú usa anclas: `#servicios`, `#portafolio`, `#proceso`, `#testimonios`, `#contacto`.

## Stack

- [Astro](https://astro.build)
- Tailwind CSS 4

## Comandos

```bash
pnpm install
pnpm dev
pnpm build
```

## Contacto

Edita `src/config/site.ts`.

## Vercel

Framework **Astro**, build `pnpm build`, output `dist`.
