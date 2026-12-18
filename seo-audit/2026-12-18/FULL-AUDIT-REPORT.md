# Auditoría SEO completa: AS Content Media

**Sitio:** https://www.ascontentmedia.com
**Fecha:** 18 de diciembre de 2026
**Alcance:** 30 URLs rastreadas en vivo (todas las enlazadas desde el sitio), Lighthouse 12 local (móvil y escritorio), datos de Firestore que alimentan el portafolio y el blog, capturas de pantalla.
**Auditoría anterior:** 20 de marzo de 2026, sobre `pagina-ascontentmedia.vercel.app` (71/100). Ese número no se puede comparar directo: el sitio cambió casi por completo desde entonces.

---

## Resumen

### Puntuación: 67 / 100

| Categoría | Peso | Puntos | Aporta |
|---|---|---|---|
| SEO técnico | 25 % | 82 | 20.5 |
| Calidad de contenido (E-E-A-T) | 25 % | 48 | 12.0 |
| On-page | 20 % | 72 | 14.4 |
| Schema / datos estructurados | 10 % | 68 | 6.8 |
| Rendimiento (Core Web Vitals) | 10 % | 72 | 7.2 |
| Imágenes | 5 % | 45 | 2.3 |
| Preparación para búsqueda con IA | 5 % | 75 | 3.8 |
| **Total** | | | **67** |

La base técnica está bien hecha: dominio propio con redirecciones limpias, HTTPS con HSTS, headers de seguridad, canonicals correctos, sitemap con URLs limpias, schema en todas las páginas y Lighthouse con 100 en SEO, accesibilidad y buenas prácticas. Lo que baja la nota es **el contenido que el visitante y Google ven hoy**: el sitio está publicado con marcadores de "Aquí irá una foto" y "Aquí irá tu historia", cinco páginas de servicio no tienen ni una foto real, y el blog está vacío.

### Tipo de negocio detectado

Negocio local de servicios: fotógrafa y videógrafa de eventos (`LocalBusiness` + `Photographer`). Base en Huatabampo, Sonora; cubre el sur de Sonora. Fundadora: Ana Sofía. La conversión es por WhatsApp. 13 páginas de servicio (7 eventos y 4 sesiones, más bodas y quinceañeras con paquetes).

### Los 5 problemas más graves

1. **Marcadores de contenido pendiente publicados en el sitio en vivo.** Después de que corre el JavaScript siguen visibles: 15 en el inicio, 6 en Sobre mí (incluido el bloque "Mi historia", que es un texto pendiente) y 2 en cada una de quinceañeras, sesión de XV, maternidad, familia y parejas. Google los ve como texto de la página.
2. **Cinco páginas de servicio sin ninguna foto real.** Quinceañeras, sesión de XV, maternidad, familia y parejas no tienen categoría en el portafolio de Firestore (solo existen baby-shower, bautizo, bodas, bridal-shower, cumpleanos, deportes y festivales). En maternidad, el elemento más grande de la pantalla (LCP) es el texto "Aquí irá una foto".
3. **"Sobre mí" no tiene la historia de Ana Sofía ni fotos de ella.** Es la página que más pesa para E-E-A-T (experiencia y confianza) en un negocio de una sola persona, y hoy son 399 palabras con 6 huecos.
4. **Reseñas con `aggregateRating` en el propio sitio.** El schema declara 5 reseñas y 5 estrellas sobre el propio negocio. Google no muestra estrellas de reseñas que el negocio publica sobre sí mismo, y si los testimonios no son de clientes reales e identificables, es motivo de acción manual.
5. **Blog vacío pero enlazado e indexable.** `/blog` está en el sitemap y en el menú, con 135 palabras y "Pronto habrá historias aquí". Además, cualquier `/blog/lo-que-sea` responde **200** (soft 404).

### 5 arreglos rápidos

1. Quitar `politica-privacidad` del sitemap (tiene `noindex`; las dos señales se contradicen).
2. Redirigir `/quinceaneras` → `/quinceañeras` (hoy da 404 a quien lo escriba sin ñ).
3. Acortar los títulos de las páginas de servicio a ~60 caracteres (hoy miden 75–88 y Google los corta).
4. Poner caché de un año (`immutable`) a CSS y JS, que ya llevan `?v=hash`.
5. Dar `<h1>` y un título descriptivo a `/promo`, o ponerle `noindex` mientras no haya promoción.

---

## 1. SEO técnico (82/100)

### Lo que está bien

| Revisión | Resultado |
|---|---|
| `http://` y dominio sin www → `https://www.` | 308, máximo 2 saltos ✅ |
| `pagina-ascontentmedia.vercel.app` → dominio propio | 308 ✅ |
| `/index.html` y `/bodas.html` → URL limpia | 308 (`cleanUrls`) ✅ |
| Canonical de cada página | Apunta a la URL limpia final en las 30 páginas ✅ |
| Sitemap | 17 URLs limpias, `lastmod` del 17 dic ✅ |
| Página inexistente | 404 real ✅ |
| HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` | Todos presentes ✅ |
| `lang="es-MX"` y viewport | En todas las páginas ✅ |
| `/admin` | `noindex, nofollow` ✅ |
| Galerías (`/galeria-*`) | `noindex, follow` y fuera del sitemap (decisión coherente) ✅ |
| Archivos internos (`.md`, `src/`, `scripts/`, `firestore.rules`) | No se publican (404) ✅ |

### Problemas

| # | Problema | Prioridad |
|---|---|---|
| T1 | `/blog/<cualquier-cosa>` responde 200. La entrada no encontrada solo agrega `noindex` con JavaScript. Google lo puede tratar como soft 404; con el blog vacío, toda la ruta `/blog/*` es de este tipo. | Alta |
| T2 | Las entradas del blog (cuando existan) se pintan solo con JavaScript desde Firestore: el HTML que llega tiene título genérico "Blog \| AS Content Media", sin canonical ni descripción. Google renderiza JS, pero con retraso y no siempre; otros buscadores y los bots de IA (GPTBot, ClaudeBot, PerplexityBot) **no ejecutan JS** y verían una página vacía. Tampoco entran al sitemap. | Alta |
| T3 | `politica-privacidad` está en el sitemap pero tiene `noindex`. | Media |
| T4 | `/promo` es indexable, no tiene `<h1>`, tiene 121 palabras, título "Promo \| AS Content Media" y no está en el sitemap. | Media |
| T5 | `/quinceaneras` (sin ñ) da 404. La galería usa `galeria-quinceaneras` sin ñ, así que el sitio mezcla las dos formas. | Media |
| T6 | `robots.txt` bloquea `/admin.html`, pero la URL real es `/admin` (por `cleanUrls`). No hace daño porque `/admin` tiene `noindex`, pero la regla no hace nada; conviene borrarla o cambiarla a `/admin` (y entonces Google no verá el `noindex`; mejor dejar solo el meta). | Baja |
| T7 | `/favicon.ico` da 404. Las páginas declaran `/favicon.png`, que funciona; algunos lectores y herramientas piden `/favicon.ico` de todas formas. | Baja |
| T8 | `politica-privacidad` y las galerías no tienen etiquetas Open Graph; la política tampoco declara favicon. | Baja |

---

## 2. Calidad de contenido y E-E-A-T (48/100)

### Marcadores pendientes visibles (contados en el HTML ya renderizado)

| Página | Marcadores visibles | Qué falta |
|---|---|---|
| Inicio | 15 | Retrato de Ana Sofía; tarjetas de quinceañera, maternidad, familia, pareja y sesión en exteriores (se repiten en el carrusel) |
| Sobre mí | 6 | **Texto "Mi historia"**, retrato, 3 fotos personales, 2 fotos trabajando |
| Quinceañeras, Sesión XV, Maternidad, Familia, Parejas | 2 c/u | Foto de portada y carrusel de fotos |
| Bodas, Baby shower, Bautizos, Cumpleaños, Bridal shower, Deportes, Festivales | 0 tras JS | Bien: el portafolio los reemplaza |

Ver [capturas/lh-maternidad-mobile.jpg](capturas/lh-maternidad-mobile.jpg): en el celular, la portada de maternidad es un recuadro gris con "Aquí irá una foto".

Para un sitio de fotografía esto pesa doble: el producto son las fotos, y Google evalúa si la página demuestra experiencia real ("Experience" en E-E-A-T). Una página de maternidad sin fotos de maternidad no lo demuestra.

### Experiencia y autoría

- **Fortalezas:** voz en primera persona y cercana, nombre de la fotógrafa, ciudades concretas, proceso explicado paso a paso, preguntas frecuentes con tiempos de entrega y anticipación, 27 fotos reales en el portafolio.
- **Faltan:** la historia de Ana Sofía (años de experiencia, cuántos eventos, formación, equipo), fotos de ella, prueba de trabajos reales con nombre de lugar ("Boda en la playa de Huatabampito, 2025"), enlace a su perfil de Google Business, reseñas verificables fuera del sitio.

### Contenido delgado y duplicado

| Página | Palabras | Comentario |
|---|---|---|
| Inicio | 1,187 | Bien |
| Bodas, quinceañeras, baby shower, bautizos | 810–835 | Bien |
| Cumpleaños, bridal shower, deportes, festivales | 727–743 | Aceptable, pero muy parecidas entre sí (ver abajo) |
| Sesión XV, maternidad, familia, parejas | 512–525 | Delgadas, y sin fotos |
| Sobre mí | 399 | Delgada; la parte central es un hueco |
| Contacto | 249 | Normal para su función |
| Blog | 135 | Vacía |
| Promo | 121 | Delgada, sin H1 |

Texto compartido entre páginas (porcentaje de frases de 5 palabras iguales):

| Par | Compartido |
|---|---|
| Deportes ↔ Festivales | 63 % |
| Cumpleaños ↔ Festivales | 62 % |
| Sesión XV ↔ Maternidad | 49 % |
| Maternidad ↔ Familia | 48 % |
| Parejas ↔ Familia | 44 % |
| Bodas ↔ Bautizos / Quinceañeras | 32 % |

Por encima del 50 % hay riesgo de que Google elija solo una de las páginas para mostrar. El origen es que todas salen de `src/plantillas/textos-servicio.mjs` y `preguntas.mjs`; lo que más se repite son las preguntas frecuentes y los pasos de reserva.

### Testimonios

Hay 5 testimonios en el inicio ("Mariana R.", "Sofía A.", "Familia Mendoza", "Karen y Luis", …) marcados como `Review` con `aggregateRating`. No hay forma de verificarlos (sin foto, sin fecha, sin enlace a Google o Instagram). **Si no son de clientes reales, hay que quitarlos**: inventar reseñas viola las políticas de Google y la ley de protección al consumidor. Si son reales, conviene pedir a esas clientas que las dejen en el perfil de Google Business, que es donde sí cuentan para el mapa local.

---

## 3. On-page (72/100)

### Títulos

Las 13 páginas de servicio repiten el patrón "Fotografía y Video para X en Huatabampo, Navojoa y Sonora | AS Content Media" y miden **75–88 caracteres**. Google corta alrededor de 60, así que "| AS Content Media" y a veces "Sonora" nunca se ven.

| Página | Largo | Ejemplo |
|---|---|---|
| Bridal shower | 88 | Fotografía y Video para Bridal Shower en Huatabampo, Navojoa y Sonora \| AS Content Media |
| Quinceañeras | 87 | Fotografía y Video para Quinceañeras en Huatabampo, Navojoa y Sonora \| AS Content Media |
| Parejas | 86 | Sesión de Fotos de Pareja y Preboda en Huatabampo, Navojoa y Sonora \| AS Content Media |
| Promo | 24 | Promo \| AS Content Media (demasiado genérico) |

Sugerencia de patrón: **"Fotógrafa de Bodas en Huatabampo y Navojoa \| AS Content"** (~55).

### Meta descriptions

Pasan de 160 caracteres en: inicio (185), bodas (179), baby shower (171), bautizos (171), quinceañeras (166). Las demás están entre 131 y 155. ✅

### Encabezados

- Todas las páginas indexables tienen exactamente un `<h1>`, salvo `/promo` (ninguno).
- Los H1 de servicio son frases emotivas sin la palabra clave ("La espera, en fotos", "Cada año, una historia nueva"). El título y el H2 "Fotos de maternidad" compensan, pero un H1 que incluya el servicio ("Fotos de embarazo en Huatabampo: la espera, en fotos") ayudaría a Google y a los lectores de IA.
- La jerarquía H2 está bien ordenada y es consistente.

### Enlazado interno

Cada página enlaza a 18–19 páginas internas (menú, pie y "También fotografiamos"). No hay páginas huérfanas entre las del sitemap. Faltan enlaces **contextuales** dentro del texto (por ejemplo, de bodas a parejas/preboda, de baby shower a maternidad).

---

## 4. Schema / datos estructurados (68/100)

### Lo que hay

| Página | Tipos |
|---|---|
| Inicio | `LocalBusiness`+`Photographer` (con dirección, geo, horario, áreas, logo, fundadora), `WebSite`, 3 `Service`, `WebPage`, `FAQPage`, 5 `Review` |
| 13 servicios | `Service` + `BreadcrumbList` + `WebPage` |
| Sobre mí | `AboutPage` + `BreadcrumbList` |
| Contacto | `ContactPage` + `BreadcrumbList` |
| Blog | `Blog` + `BreadcrumbList` |
| Promo | `BreadcrumbList` |

Todo el JSON-LD es válido (sin errores de sintaxis).

### Problemas

| # | Problema | Prioridad |
|---|---|---|
| S1 | `aggregateRating` + `Review` sobre el propio negocio (ver testimonios). Google no da estrellas a reseñas propias en `LocalBusiness`; quitar `aggregateRating`, y los `Review` si no son verificables. | Alta |
| S2 | `founder.sameAs` apunta al Instagram del negocio (`@ascontentmedia`); el personal es `@anasofiaiba` (así aparece en Sobre mí y en `llms.txt`). | Media |
| S3 | `Offer` sin `price` ni `priceSpecification` en todos los servicios. No da error, pero tampoco aporta. Poner "desde $X MXN" si se quiere publicar un precio, o quitar `offers`. | Baja |
| S4 | `sameAs` del negocio solo tiene Instagram. Agregar Facebook, TikTok y el perfil de Google Business si existen. | Media |
| S5 | Las páginas de servicio tienen sección "Preguntas frecuentes" sin `FAQPage`. Google ya no muestra FAQ enriquecidas para negocios, pero el marcado sí ayuda a los buscadores con IA. | Baja |
| S6 | Falta `Person` propio para Ana Sofía en Sobre mí (con `image`, `jobTitle`, `sameAs` personal) enlazado por `@id` desde el negocio. | Media |

---

## 5. Rendimiento (72/100)

No hay datos de campo (CrUX): el sitio todavía no tiene tráfico suficiente en Chrome. Datos de laboratorio, Lighthouse 12 local:

| Página | Dispositivo | Rendimiento | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| Inicio | Móvil | 82 | 3.1 s | **4.0 s** | 0 ms | 0 |
| Inicio | Escritorio | 84 | 1.6 s | 1.8 s | 0 ms | 0.001 |
| Bodas | Móvil | 88 | 3.0 s | 3.1 s | 0 ms | 0 |
| Maternidad | Móvil | 97 | 2.2 s | 2.2 s | 0 ms | 0 |

Umbral "bueno" de Google para LCP: 2.5 s. INP no se mide en laboratorio; TBT en 0 ms indica que no habrá problema.

### Causas, en orden de impacto

1. **CSS que bloquea el render.** El inicio carga 12 hojas de estilo más la de Google Fonts, y `styles.css` importa a su vez `tokens.css` y `base.css` (cadena de 2 niveles). Lighthouse estima 1.5–1.7 s de ahorro en móvil. En el inicio, 2 de los 4 s de LCP son "render delay": la foto ya llegó pero el navegador espera al CSS.
2. **Imágenes del inicio pesadas y sin tamaños responsivos.** 1.6 MB de imágenes; las 10 fotos locales son JPG de 1068–1600 px servidas igual a un celular de 390 px. Ahorro estimado: ~1 MB.
3. **Caché corta.** Imágenes, CSS y JS con `max-age=86400` (1 día). CSS y JS ya llevan `?v=hash`, así que pueden tener un año con `immutable`.
4. **Google Fonts externo.** Una conexión extra a `fonts.googleapis.com` y otra a `fonts.gstatic.com` antes de pintar texto.

Lo bueno: la foto LCP ya tiene `fetchpriority="high"` y dimensiones, no hay saltos de diseño (CLS 0) y el JavaScript es mínimo (8 KB).

---

## 6. Imágenes (45/100)

| Revisión | Resultado |
|---|---|
| Fotos con `alt` descriptivo (portadas y tarjetas del inicio) | ✅ Muy buenos ("Novios de rodillas frente al altar de la Virgen de Guadalupe…") |
| `width`/`height` declarados | ✅ |
| `loading="lazy"` en las de abajo | ✅ |
| Formato moderno (WebP/AVIF) en las 10 fotos locales | ❌ Todas JPG |
| `srcset` / tamaños responsivos en fotos locales | ❌ Ninguna |
| Segunda foto de cada servicio (`bodas-02`, `bautizo-02`) | ❌ `alt=""` (es una foto real, no decorativa) |
| 27 fotos del portafolio (Cloudinary) | ⚠️ Se cargan solo con JS, con `alt` genérico "Foto de bodas por AS Content Media"; en Firestore no tienen campo `alt` |
| Logo | `alt=""`; aceptable porque el nombre está al lado como texto |

El portafolio es el contenido más valioso del sitio para Google Imágenes ("fotógrafa de bodas Huatabampo"), y hoy es casi invisible: no está en el HTML, no tiene textos alternativos propios y no hay sitemap de imágenes.

---

## 7. Preparación para búsqueda con IA (75/100)

| Revisión | Resultado |
|---|---|
| `robots.txt` permite GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot | ✅ |
| `llms.txt` publicado, con servicios, tiempos, cobertura y contacto | ✅ Muy completo |
| Preguntas frecuentes con respuestas concretas (plazos, anticipación, cobertura) | ✅ Fáciles de citar |
| Contenido en HTML sin depender de JS (servicios, inicio) | ✅ |
| Blog y portafolio | ❌ Solo con JS: los bots de IA no los ven |
| Datos citables propios (número de eventos, años, ciudades donde ya trabajó) | ❌ No hay |
| Marcadores "Aquí irá…" | ❌ Un modelo de IA puede citarlos tal cual |
| Precios | ⚠️ "Precio por WhatsApp": la pregunta "¿cuánto cobra una fotógrafa de bodas en Navojoa?" no se puede responder con este sitio |

---

## Comparación con la auditoría de marzo

| Hallazgo de marzo | Hoy |
|---|---|
| Canonicals con `.html` y `cleanUrls` inconsistentes | ✅ Resuelto |
| `aggregateRating` con números como texto | ✅ Resuelto (ahora el problema es otro: que sean reseñas propias) |
| Favicon y apple-touch-icon faltantes | ✅ Resuelto (`/favicon.ico` sigue en 404, menor) |
| Headers de seguridad faltantes | ✅ Resuelto |
| Sin `<img>` reales | ✅ Parcial: 10 fotos en HTML + 27 por JS; 5 servicios siguen sin fotos |
| Dominio `vercel.app` | ✅ Dominio propio con redirección 308 |

---

## Metodología y límites

- Rastreo propio de las 30 URLs enlazadas desde el inicio, respetando `robots.txt`.
- Lighthouse 12 en Chrome local (la API pública de PageSpeed respondió 429 por límite de uso); los tiempos de laboratorio varían ±0.5 s entre corridas.
- Sin acceso a Search Console, Google Business Profile, backlinks ni posiciones reales: esos datos cambiarían la nota de autoridad y de contenido.
- Capturas en [capturas/](capturas/).
