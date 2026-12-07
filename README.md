# SoluzIA — Sitio web oficial

Web de **SoluzIA Knowation Consulting**, servida en `https://soluzia.com.co` mediante **GitHub Pages** con despliegue automático.

- **Producción:** https://soluzia.com.co (alias con redirección 301: `soluzia.click`, `soluzia.info`, `www`)
- **Repositorio:** este mismo (`soluzia-knowation-consulting.github.io`)
- **Deploy:** automático en cada push a `main` (workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), ~1 min)

## Stack

| Capa | Tecnología |
|---|---|
| Framework | TanStack Start (React 19 + TypeScript + Vite 8) |
| Estilos | Tailwind CSS 4 + contenido HTML heredado del mockup original (`src/content/pages/*.html`) |
| Routing | TanStack Router (rutas por archivo en `src/routes/`) |
| Formularios | HubSpot embebido (client-side, sin backend) |
| Asistente de voz | Widget ElevenLabs (client-side) |
| Hosting | GitHub Pages — **sitio 100 % estático** |

## Arquitectura de despliegue (importante)

El sitio se publica como **archivos estáticos prerenderizados**, no como servidor:

1. `npm run build` → Vite + Nitro **prerenderizan todas las rutas** a HTML completo en `.output/public` (configurado en `vite.config.ts` con `prerender: { enabled: true, crawlLinks: true }`).
2. El hook npm `postbuild` (`scripts/postbuild.mjs`) genera `sitemap.xml` y `404.html` (fallback SPA) dentro de `.output/public`.
3. El workflow sube `.output/public` a GitHub Pages.

⚠️ No usar el preset `static` de Nitro con el wrapper `@lovable.dev/vite-tanstack-config`: rompe el build de SSR (rolldown no acepta entrada HTML).

## Desarrollo local

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo
npm test           # suite de tests (vitest)
npm run build      # build de producción con prerender
npx serve .output/public   # previsualizar el build final
```

Requisitos: Node.js 20+ (el CI usa Node 24). Las imágenes viven en `public/assets/` — son parte del repo, no hay dependencia de ningún CDN externo.

## SEO

- Metadatos por página en `src/lib/seo.ts` (canonical, og:, JSON-LD Organization/WebSite, hreflang es/en con `x-default`).
- Cada ruta decide su inclusión en el sitemap con `staticData: { sitemap: true }` (en `src/routes/*.tsx`).
- `sitemap.xml` se regenera en cada build desde las rutas prerenderizadas.
- Dominio canónico: `https://soluzia.com.co` (`SITE_ORIGIN` en `src/lib/seo.ts` y `BASE_URL` en `scripts/postbuild.mjs` — mantener ambos sincronizados si algún día cambia).

## DNS (Cloudflare)

| Registro | Nombre | Valor | Notas |
|---|---|---|---|
| A ×4 | `@` | `185.199.108-111.153` | IPs de GitHub Pages, solo DNS |
| AAAA ×4 | `@` | `2606:50c0:8000-8003::153` | |
| CNAME | `www` | `soluzia-knowation-consulting.github.io` | solo DNS |
| CNAME | `@` (zonas `soluzia.click` y `soluzia.info`) | proxy Cloudflare | + regla de redirección 301 dinámica a `soluzia.com.co` |

## Notas de migración (histórico)

Migrado desde Lovable (TanStack Start SSR en Cloudflare) a GitHub Pages en dic 2026:

- Las 24 imágenes se descargaron del CDN de Lovable a `public/assets/` y se reescribieron las rutas `/__l5e/...` → `/assets/...` en el contenido y en `src/assets/*.asset.json`.
- Los archivos `*.asset.json` son metadatos heredados de Lovable; solo el campo `url` de `soluzia-consulting-logo.png.asset.json` se usa en runtime (logo en JSON-LD).
- El repo `soluzia-web` quedó archivado como historial; este repo es el canónico.
