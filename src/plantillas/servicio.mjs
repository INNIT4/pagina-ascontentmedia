// Plantilla de las páginas de servicio (eventos y sesiones). La usa scripts/build.mjs con cada src/servicios/<slug>.mjs.
// Orden: portada, accesos (galería, precios, preguntas), carrusel (Firestore), frase, así trabajamos, secciones,
// precios (con qué incluye), cómo reservar, testimonio, preguntas, otros servicios y cierre.
import { headSeo } from './head-seo.mjs';
import { PAQUETES } from './paquetes.mjs';
import { TEXTOS } from './textos-servicio.mjs';
import { rutaGaleria } from './galeria.mjs';

const SITIO = 'https://www.ascontentmedia.com';
const wa = texto => `https://wa.me/526471581483?text=${texto}`;
const cuadro = (clase, texto) =>
  `<div class="ph ${clase}" role="img" aria-label="Foto pendiente: ${texto}"><span class="ph__tag">Aquí irá una foto</span><span class="ph__txt">${texto}.</span></div>`;

function portada(d) {
  const fondo = d.foto
    ? `<img class="portada-serv__foto" src="${d.foto.src}" width="${d.foto.w}" height="${d.foto.h}" fetchpriority="high" style="object-position: ${d.foto.pos}" alt="${d.foto.alt}">`
    : cuadro('portada-serv__foto', d.fotoPendiente);
  return `<section class="portada-serv portada-serv--${d.foto ? 'foto' : 'pendiente'}" aria-labelledby="hero-title">
    ${fondo}
    <div class="container portada-serv__sobre">
      <h1 id="hero-title"><span class="portada-serv__clave">${d.etiqueta} en Huatabampo</span> ${d.titulo}</h1>
      <p class="lead">${d.lead}</p>
      <div class="actions">
        <a class="btn" href="${wa(d.wa)}" target="_blank" rel="noopener"><!-- @icono-wa --> ${d.boton}</a>
        <a class="link" href="#portafolio">Ver fotos</a>
      </div>
    </div>
  </section>
  <div class="container portada-serv__lugares">
    <ul class="hero__place" aria-label="Dónde trabajamos">${d.lugares.map(l => `<li>${l}</li>`).join('')}</ul>
  </div>`;
}

// Tres accesos bajo la portada: la galería completa (otra página), y precios y preguntas (más abajo en esta)
const accesos = d => `<nav class="ev-accesos" aria-label="En esta página">
  <ul class="container ev-accesos__lista">
    <li><a class="ev-acceso" href="${rutaGaleria(d)}"><span class="ev-acceso__titulo">Galería</span><span class="ev-acceso__txt">Ver todas las fotos</span></a></li>
    <li><a class="ev-acceso" href="#precios"><span class="ev-acceso__titulo">Precios</span><span class="ev-acceso__txt">Revisa los paquetes</span></a></li>
    <li><a class="ev-acceso" href="#faq"><span class="ev-acceso__titulo">Preguntas</span><span class="ev-acceso__txt">Lo que más nos preguntan</span></a></li>
  </ul>
</nav>`;

// Carrusel: la misma tira del inicio (js/portada.js) con las primeras 6 fotos del admin; las demás, en la página de galería
const galeria = d => `<section class="ev-gallery" id="portafolio" aria-labelledby="g-title">
  <div class="container ev-gallery__head">
    <h2 id="g-title">${d.galeria}</h2>
  </div>
  <div class="tira" data-tira-espera>
    <ul class="tira__pista" tabindex="0" aria-label="${d.rail}" data-event="${d.evento}" data-max="6"></ul>
    <div class="container tira__control">
      <div class="tira__puntos" data-tira="puntos"></div>
      <button class="tira__btn" type="button" data-tira="pausa" aria-label="Pausar el avance de las fotos">
        <svg class="tira__icono-pausa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
        <svg class="tira__icono-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>
      </button>
    </div>
  </div>
  <p class="container ev-gallery__mas"><a class="link" href="${rutaGaleria(d)}">Ver la galería completa</a></p>
</section>`;

const frase = t => `<section class="ev-frase" aria-labelledby="frase-title">
  <div class="container">
    <h2 id="frase-title">${t.frase.titulo}</h2>
    <p class="lead">${t.frase.texto}</p>
  </div>
</section>`;

// "Así trabajamos": tres puntos y, al lado, fotos del admin que cambian solas (js/servicio-trabajo.js).
// Mientras no hay fotos queda el cuadro pendiente.
const trabajo = (d, t) => `<section class="ev-trabajo" aria-labelledby="trabajo-title">
  <div class="container grid ev-trabajo__grid">
    <div class="ev-trabajo__texto">
      <h2 id="trabajo-title">${t.trabajo.titulo}</h2>
      <ol class="ev-trabajo__puntos">${t.trabajo.puntos.map(([titulo, texto]) => `
        <li><h3>${titulo}</h3><p>${texto}</p></li>`).join('')}
      </ol>
      <a class="btn" href="${wa(d.wa)}" target="_blank" rel="noopener">Consultar disponibilidad</a>
    </div>
    <div class="ev-trabajo__fotos" data-fotos-trabajo="${d.evento}">
      ${cuadro('ph--retrato', `${d.galeria.toLowerCase()} que van cambiando solas; salen de la galería del admin`)}
    </div>
  </div>
</section>`;

// Una sección es HTML tal cual (páginas que ya existían) o { titulo, texto, tarjetas: [{ t, p }] }.
function seccion(s, i) {
  if (typeof s === 'string') return s;
  const tarjetas = s.tarjetas
    ? `\n      <ol class="ev-cards">${s.tarjetas.map(c => `\n        <li class="ev-card"><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}\n      </ol>`
    : '';
  const texto = s.texto ? `\n      <p class="ev-text">${s.texto}</p>` : '';
  return `<section class="ev-section" aria-labelledby="sx${i}">
  <div class="container">
    <div class="ev-head"><h2 id="sx${i}">${s.titulo}</h2></div>${tarjetas}${texto}
  </div>
</section>`;
}

function paquetes(d) {
  if (!d.paquetes) return '';
  const quien = d.paquetes; // "tu boda": así en el título; en el mensaje de WhatsApp habla el cliente ("mi boda")
  const mio = quien.replace(/^tu /, "mi ").replace(/^tus /, "mis ");
  return `<section class="plans plans--servicio" aria-labelledby="plans-title">
  <div class="container">
    <div class="plans__head">
      <h2 id="plans-title">Paquetes para ${quien}</h2>
      <div class="plans__note"><p class="lead">Te cotizamos según tu evento, las horas y la ciudad. Fuera de Huatabampo se suma el traslado, según la distancia.</p></div>
    </div>
    <ol class="plans__list">${PAQUETES.map(p => `
      <li class="plan">
        <div class="plan__name"><h3>${p.nombre}</h3><p>${p.frase}</p></div>
        <ul class="plan__inc">${p.incluye.map(i => `<li>${i}</li>`).join('')}</ul>
        <a class="btn btn--quiet plan__cta" href="${wa(encodeURIComponent(`Hola, me interesa el paquete ${p.nombre} para ${mio}. ¿Me pasas el precio?`))}" target="_blank" rel="noopener" aria-label="Consultar precio del paquete ${p.nombre} por WhatsApp">Consultar precio</a>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

// Qué incluye: lo que se entrega (fotos, video, reel…), justo antes de los paquetes
const incluye = d => !d.incluye ? '' : `<div class="container ev-incluye">
    <h2 id="incluye-title">Qué incluye</h2>
    <ul class="ev-cards">${d.incluye.map(c => `
      <li class="ev-card"><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}
    </ul>
  </div>`;

// Precios: franja con foto (fotoPrecios, si la hay) y debajo los paquetes; las sesiones no tienen paquetes, solo el botón
function precios(d) {
  const f = d.fotoPrecios;
  const foto = f ? `<img class="banda__foto" src="${f.src}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async" style="object-position: ${f.pos}" alt="${f.alt || ''}">` : '';
  const cuerpo = d.paquetes ? paquetes(d) : `<div class="container ev-precios__sesion">
    <p class="lead">Te cotizamos según el lugar, la duración y la ciudad. Fuera de Huatabampo se suma el traslado, según la distancia.</p>
    <a class="btn" href="${wa(d.wa)}" target="_blank" rel="noopener">Consultar precio</a>
  </div>`;
  return `<section class="ev-precios" id="precios" aria-labelledby="precios-title">
  <div class="banda">
    ${foto}
    <div class="container banda__in"><h2 class="banda__titulo" id="precios-title">Precios</h2><p>${d.paquetes ? 'Paquetes a la medida de tu evento' : 'Cada sesión se cotiza a tu medida'}</p></div>
  </div>
  ${incluye(d)}
  ${cuerpo}
</section>`;
}

// Cómo reservar: los pasos en orden, como línea de tiempo (aquí el número sí dice algo: el orden)
const pasos = d => !d.pasos ? '' : `<section class="ev-pasos" aria-labelledby="pasos-title">
  <div class="container">
    <h2 id="pasos-title">${d.pasosTitulo || 'Cómo reservar'}</h2>
    <ol class="ev-pasos__lista">${d.pasos.map((c, i) => `
      <li><span class="ev-pasos__num" aria-hidden="true">${i + 1}</span><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}
    </ol>
  </div>
</section>`;

const testimonio = d => !d.testimonio ? '' : `<section class="ev-voz" aria-label="Lo que dicen las familias">
  <div class="container">
    <figure class="quote">
      <blockquote><p>“${d.testimonio.texto}”</p></blockquote>
      <figcaption><strong>${d.testimonio.nombre}</strong> ${d.testimonio.evento}</figcaption>
    </figure>
  </div>
</section>`;

const preguntas = d => !d.preguntas ? '' : `<section class="faq ev-faq" id="faq" aria-labelledby="faq-title">
  <div class="container grid">
    <div class="faq__head"><h2 id="faq-title">Preguntas frecuentes</h2></div>
    <div class="faq__list">${d.preguntas.map(([p, r]) => `
      <details><summary>${p}</summary><p>${r}</p></details>`).join('')}
    </div>
  </div>
</section>`;

// Las mismas preguntas en JSON-LD (FAQPage), para buscadores y asistentes con IA
const faqJsonld = d => !d.preguntas ? '' : `
  <script type="application/ld+json">
${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: d.preguntas.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })),
}, null, 2)}
  </script>`;

const otros = d => `<nav class="ev-otros" aria-labelledby="otros-title">
  <div class="container">
    <h2 id="otros-title">${d.otrosTitulo || 'También fotografiamos'}</h2>
    <ul>${d.otros.map(([href, nombre]) => `<li><a class="btn btn--quiet" href="${href}">${nombre}</a></li>`).join('')}</ul>
  </div>
</nav>`;

const cierre = d => `<section class="ev-cta" aria-labelledby="cta-title">
  <div class="container">
    <h2 id="cta-title">${d.cierre.titulo}</h2>
    <p class="lead">${d.cierre.lead}</p>
    <div class="actions">
      <a class="btn" href="${wa(d.wa)}" target="_blank" rel="noopener">Cotizar por WhatsApp</a>
      <a class="link" href="/contacto">Ir al formulario de contacto</a>
    </div>
  </div>
</section>`;

export function render(d) {
  const t = TEXTOS[d.evento];
  if (!t) throw new Error(`Faltan textos de ${d.evento} en textos-servicio.mjs`);
  const head = d.head || headSeo({ ...d.seo, sitio: SITIO });
  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
  ${head}${faqJsonld(d)}
<!-- @comun -->
  <link rel="stylesheet" href="/css/home/sections.css">
  <link rel="stylesheet" href="/css/home/visor.css">
  <link rel="stylesheet" href="/css/home/servicio.css">
  <link rel="stylesheet" href="/css/home/servicio-portada.css">
  <link rel="stylesheet" href="/css/home/banda.css">
  <link rel="stylesheet" href="/css/home/portada.css">
  <link rel="stylesheet" href="/css/home/servicio-bloques.css">
  <link rel="stylesheet" href="/css/home/servicio-reservar.css">
</head>
<body>
<!-- @nav -->

<main id="main">

${portada(d)}

${accesos(d)}

${galeria(d)}

${frase(t)}

${trabajo(d, t)}

${(d.secciones || []).map(seccion).join('\n\n')}

${[precios(d), pasos(d), testimonio(d), preguntas(d), otros(d)].filter(Boolean).join('\n\n')}

${cierre(d)}

</main>

<!-- @pie -->

<!-- @visor -->

<script src="/js/home.js"></script>
<script src="/js/portada.js"></script>
<script type="module" src="/js/home-portafolio.js"></script>
<script type="module" src="/js/home-visor.js"></script>
<script type="module" src="/js/servicio-trabajo.js"></script>
<!-- @scripts -->
</body>
</html>
`;
}
