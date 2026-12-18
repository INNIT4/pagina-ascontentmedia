// Plantilla de las páginas de servicio (eventos y sesiones). La usa scripts/build.mjs con cada src/servicios/<slug>.mjs.
// Orden: portada, galería (Firestore), secciones, paquetes, testimonio, preguntas, otros servicios y cierre.
import { headSeo } from './head-seo.mjs';
import { PAQUETES } from './paquetes.mjs';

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
      <span class="tag">${d.etiqueta}</span>
      <h1 id="hero-title">${d.titulo}</h1>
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

const galeria = d => `<section class="ev-gallery" id="portafolio" aria-labelledby="g-title">
  <div class="container ev-gallery__head">
    <h2 id="g-title">${d.galeria}</h2>
    <div class="rail-nav">
      <button type="button" class="btn btn--quiet" data-rail="-1">Anterior</button>
      <button type="button" class="btn btn--quiet" data-rail="1">Siguiente</button>
    </div>
  </div>
  <ul class="rail" tabindex="0" aria-label="${d.rail}" data-event="${d.evento}"></ul>
</section>`;

// Una sección es HTML tal cual (páginas que ya existían) o { label, titulo, texto, tarjetas: [{ t, p }] }.
function seccion(s, i) {
  if (typeof s === 'string') return s;
  const tarjetas = s.tarjetas
    ? `\n      <ol class="ev-cards">${s.tarjetas.map((c, n) => `\n        <li class="ev-card"><span class="ev-card__num">0${n + 1}</span><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}\n      </ol>`
    : '';
  const texto = s.texto ? `\n      <p class="ev-text">${s.texto}</p>` : '';
  return `<section class="ev-section" aria-labelledby="sx${i}">
  <div class="container">
    <div class="ev-head"><span class="ev-label">${s.label}</span><h2 id="sx${i}">${s.titulo}</h2></div>${tarjetas}${texto}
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
      <div class="plans__note"><p class="lead">Te cotizamos según tu evento, las horas y la ciudad.</p></div>
    </div>
    <ol class="plans__list">${PAQUETES.map(p => `
      <li class="plan${p.destacado ? ' plan--pick' : ''}">
        <div class="plan__name"><h3>${p.nombre}</h3>${p.destacado ? '<span class="tag tag--on">Más popular</span>' : ''}<p>${p.frase}</p></div>
        <ul class="plan__inc">${p.incluye.map(i => `<li>${i}</li>`).join('')}</ul>
        <a class="btn${p.destacado ? '' : ' btn--quiet'} plan__cta" href="${wa(encodeURIComponent(`Hola, me interesa el paquete ${p.nombre} para ${mio}. ¿Me pasas el precio?`))}" target="_blank" rel="noopener" aria-label="Consultar precio del paquete ${p.nombre} por WhatsApp">Consultar precio</a>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

const testimonio = d => !d.testimonio ? '' : `<section class="ev-voz" aria-label="Lo que dicen las familias">
  <div class="container">
    <figure class="quote">
      <blockquote><p>“${d.testimonio.texto}”</p></blockquote>
      <figcaption><strong>${d.testimonio.nombre}</strong> ${d.testimonio.evento}</figcaption>
    </figure>
  </div>
</section>`;

const preguntas = d => !d.preguntas ? '' : `<section class="faq ev-faq" aria-labelledby="faq-title">
  <div class="container grid">
    <div class="faq__head"><h2 id="faq-title">Preguntas frecuentes</h2></div>
    <div class="faq__list">${d.preguntas.map(([p, r]) => `
      <details><summary>${p}</summary><p>${r}</p></details>`).join('')}
    </div>
  </div>
</section>`;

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
  const head = d.head || headSeo({ ...d.seo, sitio: SITIO });
  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
  ${head}
<!-- @comun -->
  <link rel="stylesheet" href="/css/home/sections.css">
  <link rel="stylesheet" href="/css/home/visor.css">
  <link rel="stylesheet" href="/css/home/servicio.css">
  <link rel="stylesheet" href="/css/home/servicio-portada.css">
</head>
<body>
<!-- @nav -->

<main id="main">

${portada(d)}

${galeria(d)}

${d.secciones.map(seccion).join('\n\n')}

${[paquetes(d), testimonio(d), preguntas(d), otros(d)].filter(Boolean).join('\n\n')}

${cierre(d)}

</main>

<!-- @pie -->

<!-- @visor -->

<script src="/js/home.js"></script>
<script type="module" src="/js/home-portafolio.js"></script>
<script type="module" src="/js/home-visor.js"></script>
<!-- @scripts -->
</body>
</html>
`;
}
