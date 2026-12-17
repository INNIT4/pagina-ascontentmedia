// <head> de SEO para las páginas nuevas: title, descripción, canonical, Open Graph y JSON-LD (Service, migas y WebPage).
// Recibe { sitio, ruta, titulo, descripcion, nombre, tipo, migas: [[nombre, ruta], ...] }.
const CIUDADES = ['Huatabampo', 'Navojoa', 'Ciudad Obregón', 'Álamos', 'San Carlos', 'Guaymas', 'Hermosillo'];

export function headSeo({ sitio, ruta, titulo, descripcion, nombre, tipo, migas }) {
  const url = sitio + ruta;
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: nombre,
        description: descripcion,
        provider: { '@id': `${sitio}/#business` },
        areaServed: [...CIUDADES.map(c => ({ '@type': 'City', name: c })), { '@type': 'AdministrativeArea', name: 'Sonora' }],
        serviceType: tipo,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [['Inicio', '/'], ...migas].map(([n, r], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: sitio + r })),
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        name: titulo,
        description: descripcion,
        url,
        inLanguage: 'es-MX',
        isPartOf: { '@id': `${sitio}/#website` },
        about: { '@id': `${sitio}/#business` },
      },
    ],
  };
  return `<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${descripcion}">
  <title>${titulo}</title>
  <link rel="canonical" href="${url}">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AS Content Media">
  <meta property="og:title" content="${titulo}">
  <meta property="og:description" content="${descripcion}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${sitio}/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="es_MX">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${titulo}">
  <meta name="twitter:description" content="${descripcion}">
  <meta name="twitter:image" content="${sitio}/og-image.jpg">

  <!-- Favicon -->
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon.png?v=2">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">

  <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
  </script>`;
}
