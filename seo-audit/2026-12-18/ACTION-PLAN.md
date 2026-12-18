# Plan de acción SEO: AS Content Media

> **Avance (18 dic 2026):** hechas en el código A4, A5, M1 (parcial), M3, M5, M6, M7, M8, M9, B1, B2, B4, B5, B6, B7 y A2 (schema). Solo falta lo que depende de fotos, textos y blog: C1, C2, A1, A3, M2 (falta que Ana Sofía describa sus fotos), M4, M10 y B8–B9. Detalle al final del archivo.

**Sitio:** https://www.ascontentmedia.com
**Fecha:** 18 de diciembre de 2026
**Nota actual:** 67/100. **Estimada al terminar Crítico + Alto:** ~80/100.
**Detalle de cada hallazgo:** [FULL-AUDIT-REPORT.md](FULL-AUDIT-REPORT.md)

Las páginas se generan con `node scripts/build.mjs` a partir de `src/`. Los cambios van en `src/`, no en los `.html` de la raíz.

---

## Crítico: arreglar ya

### C1. Quitar del sitio en vivo todos los marcadores "Aquí irá…"
**Dónde:** `src/paginas/index.html`, `src/paginas/sobre-mi.html`, plantillas de servicio (`src/plantillas/servicio.mjs`) para quinceañeras, sesión XV, maternidad, familia y parejas.
**Por qué:** Google y los buscadores con IA leen "Aquí irá una foto" y "Aquí irá tu historia" como contenido de la página. Hoy hay 15 en el inicio y 6 en Sobre mí.
**Cómo:** por cada hueco, una de dos: poner la foto o el texto real, u ocultar el bloque completo hasta tenerlo (que no se genere en el HTML).
**Cómo verificar:** `curl -s https://www.ascontentmedia.com/ | grep -c "Aquí irá"` devuelve 0 en todas las páginas, y lo mismo en el HTML ya renderizado (Chrome `--dump-dom`).

### C2. Subir fotos para los 5 servicios que no tienen ninguna
**Dónde:** admin → portafolio. Faltan las categorías de quinceañeras, sesión de XV, maternidad, familia y parejas (hoy en Firestore solo hay baby-shower, bautizo, bodas, bridal-shower, cumpleanos, deportes y festivales).
**Por qué:** una página de "Sesión de fotos de embarazo" sin fotos no compite contra otra fotógrafa que sí las muestra. En maternidad, el LCP es el recuadro gris.
**Si no hay fotos de esos servicios todavía:** sacar esas páginas del sitemap y del menú, y ponerles `noindex` hasta tener al menos 4–6 fotos.
**Cómo verificar:** cada página de servicio muestra una foto real en la portada (captura de celular) y ningún marcador.

---

## Alto: esta semana

### A1. Escribir "Mi historia" en Sobre mí y poner fotos de Ana Sofía
**Dónde:** `src/paginas/sobre-mi.html`.
**Qué incluir (en sus palabras):** desde cuándo fotografía, cuántos eventos lleva aproximadamente, dónde ha trabajado (nombres de lugares de Huatabampo, Navojoa, Álamos), qué equipo usa, por qué hace video además de fotos. Retrato de ella y 1–2 fotos trabajando. Apuntar a 600+ palabras.
**Por qué:** es la página que más pesa para la experiencia y confianza (E-E-A-T) de un negocio de una persona.

### A2. Decidir qué hacer con los testimonios y quitar `aggregateRating`
**Dónde:** `src/paginas/index.html` (bloque JSON-LD del negocio, línea ~98, y el bloque de `Review`).
**Qué hacer:**
1. Quitar `aggregateRating` del `LocalBusiness` en cualquier caso: Google no muestra estrellas de reseñas propias.
2. Si los 5 testimonios son de clientes reales: dejarlos en la página, quitar el bloque JSON-LD de `Review` y pedirles que los publiquen en Google Business Profile.
3. Si no son reales: quitarlos del sitio.
**Cómo verificar:** [Rich Results Test](https://search.google.com/test/rich-results) del inicio sin `AggregateRating`.

### A3. Que `/blog/<slug-inexistente>` dé 404 y que el blog no dependa solo de JavaScript
**Dónde:** `vercel.json` (rewrite `/blog/:slug` → `/entrada`), `js/blog-entrada.js`, `scripts/build.mjs`.
**Mientras el blog esté vacío:** quitar `/blog` del sitemap, del menú y la sección "Explora el blog" del inicio (la sección ya se oculta sola si no hay entradas; el enlace del menú no).
**Cuando haya entradas:** generar cada entrada como HTML estático en el build (leyendo Firestore en `build.mjs`, como ya se hace con las páginas de servicio), con título, descripción, canonical y `BlogPosting` en el HTML, y agregarlas al sitemap. Así la URL que no existe da 404 real y los bots de IA, que no ejecutan JS, sí leen el texto.
**Cómo verificar:** `curl -o /dev/null -w "%{http_code}" https://www.ascontentmedia.com/blog/no-existe` → `404`.

### A4. Acortar los títulos de servicio a ~60 caracteres
**Dónde:** el campo `head` de cada `src/servicios/*.mjs` (`<title>`, `og:title`, `twitter:title` y `WebPage.name`).
**Patrón sugerido:**

| Página | Hoy (largo) | Propuesta |
|---|---|---|
| Bodas | 80 | Fotógrafa de Bodas en Huatabampo y Navojoa \| AS Content |
| Quinceañeras | 87 | Fotos y Video de XV Años en Huatabampo \| AS Content Media |
| Maternidad | 78 | Sesión de Fotos de Embarazo en Huatabampo \| AS Content |
| Bridal shower | 88 | Fotos de Bridal Shower en Huatabampo y Navojoa \| AS Content |

**Cómo verificar:** ningún `<title>` indexable pasa de 65 caracteres.

### A5. Reducir el CSS que bloquea el render (LCP móvil del inicio: 4.0 s)
**Dónde:** `scripts/build.mjs`, `css/home/styles.css`.
**Qué hacer, en orden:**
1. Quitar los `@import` de `styles.css` (tokens.css y base.css) y enlazarlos directo, o mejor:
2. Que el build junte las hojas de cada página en un solo archivo (hoy son 12–15 por página).
3. Descargar Epilogue (woff2) y servirla desde el propio dominio con `font-display: swap` y `<link rel="preload">`, en lugar de Google Fonts.
**Cómo verificar:** Lighthouse móvil del inicio con LCP < 2.5 s y sin "render-blocking resources".

---

## Medio: este mes

### M1. Fotos locales en WebP/AVIF y con `srcset`
Las 10 fotos de `img/home/` son JPG de hasta 1600 px (1.6 MB en el inicio). Generar versiones de 640, 1024 y 1600 px en WebP (o subirlas a Cloudinary como el portafolio y usar `f_auto,q_auto,w_…`) y usar `srcset` + `sizes`. Ahorro estimado: ~1 MB en el inicio.

### M2. Texto alternativo propio para las 27 fotos del portafolio
Agregar un campo `alt` a cada foto en el admin y usarlo en `js/home-portafolio.js` (hoy pone "Foto de bodas por AS Content Media" a todas). Escribir lo que se ve y dónde: "Novios bailando en la recepción en una hacienda de Álamos".

### M3. `alt` en la segunda foto de cada servicio
`bodas-02.jpg`, `bautizo-02.jpg` y similares tienen `alt=""` en las páginas de servicio, pero son fotos reales. Reutilizar el `alt` que ya tienen en el inicio.

### M4. Diferenciar las páginas de servicio más parecidas
Deportes, festivales y cumpleaños comparten ~62 % del texto; las 4 sesiones, 44–49 %. Reescribir las preguntas frecuentes y "Así trabajamos" con detalles propios de cada evento (en deportes: tipo de liga, fotos de equipo, entrega rápida para redes; en festivales: cobertura de varios escenarios, permisos). Apuntar a menos de 40 % compartido.

### M5. Corregir el sitemap
- Quitar `politica-privacidad` (tiene `noindex`).
- Quitar `/blog` mientras esté vacío (A3).

### M6. Redirigir `/quinceaneras` → `/quinceañeras`
En `vercel.json`, `redirects`: `{ "source": "/quinceaneras", "destination": "/quinceañeras", "permanent": true }`. Hoy la versión sin ñ da 404 y es como mucha gente lo escribe.

### M7. Resolver `/promo`
Si hay promoción: que el `<h1>` y el título salgan en el HTML ("Promoción de fotos de diciembre en Huatabampo"), no solo por JS, y agregarla al sitemap. Si no hay: `noindex` y quitarla del menú.

### M8. Schema de la fundadora y redes
- `founder.sameAs` → `https://www.instagram.com/anasofiaiba` (hoy apunta al del negocio).
- Agregar a `sameAs` del negocio Facebook, TikTok y el enlace del perfil de Google Business si existen.
- En Sobre mí, un `Person` con `@id` `#ana-sofia`, `image`, `jobTitle` y `sameAs` personal.

### M9. Caché larga para CSS, JS e imágenes
En `vercel.json`, para `/css/*` y `/js/*` (ya versionados con `?v=hash`): `public, max-age=31536000, immutable`. Para imágenes, al menos 30 días.

### M10. Perfil de Google Business
No se pudo revisar desde aquí. Para "fotógrafa en Huatabampo" el mapa local suele pesar más que el sitio. Verificar que existe, que el nombre, teléfono y ciudad coinciden con el sitio, que enlaza a `https://www.ascontentmedia.com/` y pedir reseñas a clientas reales.

---

## Bajo: cuando haya tiempo

- **B1.** H1 de servicio con la palabra clave además de la frase ("Fotos de embarazo en Huatabampo" como línea superior de "La espera, en fotos").
- **B2.** Meta descriptions de inicio, bodas, baby shower, bautizos y quinceañeras a menos de 160 caracteres.
- **B3.** Enlaces dentro del texto entre servicios relacionados (bodas → parejas/preboda, baby shower → maternidad, quinceañeras → sesión de XV).
- **B4.** `FAQPage` en las preguntas frecuentes de cada servicio (útil para buscadores con IA).
- **B5.** Copiar `favicon.png` como `/favicon.ico`.
- **B6.** En `robots.txt`, borrar `Disallow: /admin.html` (la URL real es `/admin` y ya tiene `noindex`).
- **B7.** Open Graph en `politica-privacidad`.
- **B8.** Publicar un rango de precios ("paquetes desde $X") para poder responder búsquedas de precio, si el negocio lo acepta.
- **B9.** Sitemap de imágenes con las fotos del portafolio, una vez que tengan `alt` propio (M2).

---

## Orden sugerido

| Semana | Tareas | Nota esperada |
|---|---|---|
| 1 | C1, C2, A2, M5, M6 | ~74 |
| 2 | A1, A4, A3 (quitar blog vacío) | ~78 |
| 3–4 | A5, M1, M2, M3, M9 | ~82 |
| Mes 2 | M4, M7, M8, M10, A3 (blog estático) y bajos | ~85+ |

---

## Avance del 18 de diciembre de 2026 (hecho y publicado)

| Tarea | Qué se hizo |
|---|---|
| A4 | Títulos de las 12 páginas de servicio de 58 a 65 caracteres |
| A5 | CSS metido dentro de cada página (antes 12–15 archivos), sin @import; Epilogue servida desde `/fonts/` con preload, sin Google Fonts |
| M1 | Fotos de `img/home/` en WebP con `srcset` de 640, 1024 y tamaño original (`node scripts/fotos-webp.mjs` las genera) |
| M2 | El admin tiene el botón "Agregar descripción" en cada foto, y el sitio la usa como `alt`. Falta que Ana Sofía escriba las descripciones |
| M3 | `alt` en las fotos de precios de bodas y bautizos |
| M5 | `politica-privacidad` fuera del sitemap (`/blog` se queda por ahora, ver abajo) |
| M6 | `/quinceaneras` redirige a `/quinceañeras` |
| M7 | `/promo` con `<h1>` y título propios en el HTML |
| M8 | `founder.sameAs` al Instagram personal y `Person` de Ana Sofía en Sobre mí |
| M9 | Caché de 1 año con `immutable` para `/fonts/`; CSS y JS siguen en 1 día porque el CSS ya va dentro de la página y los JS llevan `?v=`; imágenes 7 días |
| A2 (schema) | Quitados `aggregateRating` y los `Review` del JSON-LD. Los testimonios visibles no se tocaron: falta que decidas si son reales |
| B1 | H1 de servicio con una línea "Fotografía de bodas en Huatabampo" sobre la frase |
| B2 | Meta descriptions de inicio, bodas, baby shower, bautizos y quinceañeras a menos de 160 caracteres |
| B4 | `FAQPage` en las preguntas de cada servicio |
| B5 | `favicon.ico` |
| B6 | Quitada la regla inútil de `/admin.html` en `robots.txt` |
| B7 | Open Graph y favicon en `politica-privacidad` |

**Medido en el sitio en vivo (Lighthouse):** inicio en celular 82 → 96 (LCP 4.0 → 2.7 s, FCP 3.1 → 1.6 s); inicio en escritorio 84 → 97; bodas 88 → 97; maternidad 97 → 100. SEO, accesibilidad y buenas prácticas en 100. Al LCP del inicio en celular le faltan unas décimas para los 2.5 s de Google; Lighthouse aún ve ~660 KiB de ahorro posible en imágenes y 113 KiB en caché.

**Se dejó para después, a propósito:** quitar `/blog` del sitemap y del menú, y generar las entradas estáticas (A3), porque dependen del blog.
