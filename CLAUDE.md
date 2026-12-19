# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Sitio estático de fotografía y video de eventos (www.ascontentmedia.com; Ana Sofía, Huatabampo, Sonora). Sin `package.json`, sin pruebas ni linter: solo Node (scripts de build) y ffmpeg. Se despliega en Vercel desde `main`.

## Comandos
- `node scripts/build.mjs`: genera todos los `.html` de la raíz a partir de `src/`. Lista al final los cuadros "Foto pendiente" que siguen en las páginas.
- `node scripts/fotos-webp.mjs`: crea `<foto>.webp`, `-640.webp` y `-1024.webp` para cada `img/home/*.jpg` (necesita ffmpeg). Correrlo **antes** del build cada vez que se agregue o cambie una foto de `img/home/`; si falta alguna versión, el build falla.
- Vista local: `python -m http.server 8765` en la raíz. No emula `cleanUrls` ni las redirecciones de `vercel.json`: abrir `/bodas.html`, no `/bodas`.
- Medir velocidad: `npx lighthouse@12 <url> --only-categories=performance,seo --chrome-flags="--headless=new"`.
- Publicar: `git push origin main` y Vercel despliega solo. Después comprobar en vivo (el título de una página, una redirección).

## Arquitectura
Los `.html` de la raíz son **salida del build**: no se editan a mano, se edita `src/` y se vuelve a compilar (hay que commitear también los `.html` generados).
- `src/paginas/*.html` salen tal cual como `<nombre>.html`. `<!-- @nombre -->` inserta `src/partes/nombre.html` (menú, pie, `<head>` común, scripts), hasta 3 niveles.
- `src/servicios/*.mjs` (12 servicios) son solo datos. `src/plantillas/servicio.mjs` los pinta como página, `galeria.mjs` pinta la galería `galeria-<servicio>.html` (`noindex`), `head-seo.mjs` genera el `<head>` y JSON-LD de los servicios nuevos. Los servicios viejos (bodas, bautizos, baby shower, quinceañeras) traen su `head` completo ya escrito en el `.mjs`: un cambio de título, descripción u Open Graph hay que hacerlo en cada uno de esos 4 archivos y en los demás vía `seo`. Los textos repetidos viven en `textos-servicio.mjs`, `preguntas.mjs`, `paquetes.mjs` y `comunes.mjs`.
- Pasos del build sobre cada página (`scripts/build.mjs`): insertar partes → marcar el enlace actual del menú (por el canonical) → meter el CSS dentro de la página (`css-en-linea.mjs`: junta las hojas de `<link>` y resuelve `@import`) → cambiar `img/home/*.jpg` por WebP con `srcset` (`fotos-en-html.mjs`; la `<img>` necesita `width`) → versionar `/js/...` con `?v=huella`.
- CSS en `css/home/` (tokens y fuente en `tokens.css`, Epilogue propia en `fonts/`). JS sin bundler en `js/`; el admin (`admin.html`, `js/admin.js`, `js/admin/`) es una página aparte con `noindex`.

## Contenido que viene de Firestore (se pinta con JavaScript)
- Proyecto Firebase `anafotos-f945f`. Colecciones: `portafolio/<evento>` (fotos en Cloudinary), `blog`, `sitio/promo`, `disponibilidad/<AAAA-MM>` (fechas apartadas, `{fechas: ['AAAA-MM-DD']}`; el formulario de contacto avisa si el día elegido está ocupado), `eventos/<id>` (clientes, privado) y `cuestionarios/<id>` (id largo; lo abre el cliente en `/cuestionario?c=<id>` y solo puede cambiar `respuestas`, `factura` y `enviado`), `galerias/<id>` (solo admin; ver GALERIAS.md). Las administra Ana Sofía en `/admin`; las reglas están en `firestore.rules` y se pegan a mano en la consola de Firebase.
- El sitio las lee por la API REST (`js/home-portafolio.js`, `blog-firestore.js`, `promo-firestore.js`), sin el SDK. Cada foto del portafolio puede llevar un `alt` (botón "Agregar descripción" en el admin); si no, el sitio pone un texto genérico.
- Los buscadores de IA no ejecutan JS: lo que solo existe por Firestore no lo ven. Las entradas del blog (`/blog/<slug>`, reescrito a `entrada.html` en `vercel.json`) ponen título, canonical y JSON-LD por JS.

## Vercel
- `vercel.json`: `cleanUrls` (`/bodas.html` → `/bodas`), redirección del dominio `vercel.app` al propio, `/quinceaneras` → `/quinceañeras` (la página real lleva ñ, y su archivo es `quinceañeras.html`), headers de seguridad y caché.
- `.vercelignore` deja fuera de producción `src/`, `scripts/`, `*.md` y `seo-audit/` (verificado: dan 404). Una carpeta interna nueva hay que agregarla ahí y comprobar que dé 404.

## Archivos con CRLF
Muchos archivos tienen saltos de línea de Windows. Editarlos con el editor de archivos, no con scripts que busquen `\n`.

## SEO: estado y pendientes
- Auditorías en `seo-audit/<fecha>/` (reporte, plan de acción, capturas). La del 18 dic 2026 dio 67/100; tras los cambios, el inicio en celular mide 96 en Lighthouse.
- Pendiente, depende de Ana Sofía: fotos de quinceañeras, sesión de XV, maternidad, familia y parejas; el texto "Mi historia" y fotos en Sobre mí; contenido del blog; descripciones de las 27 fotos del portafolio; perfil de Google Business.
- Decisión abierta: si los 5 testimonios del inicio son de clientes reales. No volver a marcarlos como `Review`/`aggregateRating` en el schema salvo que sean verificables.
- Mientras el blog esté vacío, `/blog` sigue en el sitemap y `/blog/<cualquier-cosa>` responde 200 (soft 404). Al haber entradas: generarlas estáticas en el build.
- Títulos de servicio de ~60 caracteres.
