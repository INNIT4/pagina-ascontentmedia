// Página de galería de cada servicio (galeria-<servicio>.html): todas las fotos que Ana Sofía sube en el admin
// para ese evento, en cuadrícula y con el visor. Las fotos llegan de Firestore con js/home-portafolio.js.
const SITIO = 'https://www.ascontentmedia.com';

// bodas.html -> galeria-bodas.html; quinceañeras.html -> galeria-quinceaneras.html
export const archivoGaleria = d => 'galeria-' + d.archivo.normalize('NFD').replace(/[̀-ͯ]/g, '');
export const rutaGaleria = d => '/' + archivoGaleria(d).replace(/\.html$/, '');

export function renderGaleria(d) {
  const servicio = d.seo?.ruta || '/' + encodeURI(d.archivo.replace(/\.html$/, ''));
  const nombre = d.etiqueta;
  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${d.galeria}: galería de AS Content Media, fotografía y video en Huatabampo y todo Sonora.">
  <meta name="robots" content="noindex, follow">
  <title>${d.galeria} | Galería | AS Content Media</title>
  <link rel="canonical" href="${SITIO}${rutaGaleria(d)}">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon.png?v=2">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<!-- @comun -->
  <link rel="stylesheet" href="/css/home/sections.css">
  <link rel="stylesheet" href="/css/home/visor.css">
  <link rel="stylesheet" href="/css/home/servicio.css">
  <link rel="stylesheet" href="/css/home/galeria.css">
</head>
<body>
<!-- @nav -->

<main id="main">

<section class="galeria" id="portafolio" aria-labelledby="galeria-title">
  <div class="container galeria__head">
    <a class="link" href="${servicio}">Volver a ${nombre.toLowerCase()}</a>
    <h1 id="galeria-title">${d.galeria}</h1>
    <p class="lead">Toca una foto para verla en grande.</p>
  </div>
  <div class="container">
    <ul class="galeria__fotos" aria-label="${d.rail}" data-event="${d.evento}"></ul>
  </div>
</section>

<section class="ev-cta" aria-labelledby="cta-title">
  <div class="container">
    <h2 id="cta-title">${d.cierre.titulo}</h2>
    <p class="lead">${d.cierre.lead}</p>
    <div class="actions">
      <a class="btn" href="https://wa.me/526471581483?text=${d.wa}" target="_blank" rel="noopener">Cotizar por WhatsApp</a>
      <a class="link" href="${servicio}">Ver el servicio</a>
    </div>
  </div>
</section>

</main>

<!-- @pie -->

<!-- @visor -->

<script type="module" src="/js/home-portafolio.js"></script>
<script type="module" src="/js/home-visor.js"></script>
<!-- @scripts -->
</body>
</html>
`;
}
