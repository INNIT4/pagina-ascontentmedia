import { EVENTOS, OTROS_EVENTOS, sin } from '../plantillas/preguntas.mjs';

// Página de servicio: bautizos.html. El <head> es el de la página original (SEO intacto).
export default {
  "archivo": "bautizos.html",
  "head": "<meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Fotógrafa de bautizos en Huatabampo, Navojoa, Ciudad Obregón y Hermosillo. Capturamos con calidez cada momento de este día tan especial.\">\n  <title>Fotógrafa de Bautizos en Huatabampo y Navojoa | AS Content Media</title>\n  <link rel=\"canonical\" href=\"https://www.ascontentmedia.com/bautizos\">\n\n  <!-- Open Graph -->\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:site_name\" content=\"AS Content Media\">\n  <meta property=\"og:title\" content=\"Fotógrafa de Bautizos en Huatabampo y Navojoa | AS Content Media\">\n  <meta property=\"og:description\" content=\"Fotógrafa de bautizos en Huatabampo, Navojoa, Ciudad Obregón, Álamos, San Carlos y Hermosillo. Cada momento de este día especial, capturado con calidez en Sonora.\">\n  <meta property=\"og:url\" content=\"https://www.ascontentmedia.com/bautizos\">\n  <meta property=\"og:image\" content=\"https://www.ascontentmedia.com/og-image.jpg\">\n  <meta property=\"og:image:width\" content=\"1200\">\n  <meta property=\"og:image:height\" content=\"630\">\n  <meta property=\"og:locale\" content=\"es_MX\">\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n  <meta name=\"twitter:title\" content=\"Fotógrafa de Bautizos en Huatabampo y Navojoa | AS Content Media\">\n  <meta name=\"twitter:description\" content=\"Fotógrafa de bautizos en Huatabampo, Navojoa, Ciudad Obregón, Álamos, San Carlos y Hermosillo, Sonora.\">\n  <meta name=\"twitter:image\" content=\"https://www.ascontentmedia.com/og-image.jpg\">\n\n  <!-- Favicon -->\n  <link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/favicon.png?v=2\">\n  <link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png?v=2\">\n\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\",\n    \"@graph\": [\n      {\n        \"@type\": \"Service\",\n        \"@id\": \"https://www.ascontentmedia.com/bautizos#service\",\n        \"name\": \"Fotografía para Bautizos en Huatabampo, Navojoa y Sonora\",\n        \"description\": \"Fotografía profesional para bautizos en Huatabampo, Navojoa, Ciudad Obregón, Álamos, San Carlos, Hermosillo y todo el estado de Sonora, México.\",\n        \"provider\": { \"@id\": \"https://www.ascontentmedia.com/#business\" },\n        \"areaServed\": [\n          { \"@type\": \"City\", \"name\": \"Huatabampo\" },\n          { \"@type\": \"City\", \"name\": \"Navojoa\" },\n          { \"@type\": \"City\", \"name\": \"Ciudad Obregón\" },\n          { \"@type\": \"City\", \"name\": \"Álamos\" },\n          { \"@type\": \"City\", \"name\": \"San Carlos\" },\n          { \"@type\": \"City\", \"name\": \"Guaymas\" },\n          { \"@type\": \"City\", \"name\": \"Hermosillo\" },\n          { \"@type\": \"AdministrativeArea\", \"name\": \"Sonora\" }\n        ],\n        \"serviceType\": \"Baptism Photography\",\n        \"offers\": {\n          \"@type\": \"Offer\",\n          \"priceCurrency\": \"MXN\",\n          \"availability\": \"https://schema.org/InStock\",\n          \"seller\": { \"@id\": \"https://www.ascontentmedia.com/#business\" }\n        }\n      },\n      {\n        \"@type\": \"BreadcrumbList\",\n        \"itemListElement\": [\n          { \"@type\": \"ListItem\", \"position\": 1, \"name\": \"Inicio\", \"item\": \"https://www.ascontentmedia.com/\" },\n          { \"@type\": \"ListItem\", \"position\": 2, \"name\": \"Bautizos\", \"item\": \"https://www.ascontentmedia.com/bautizos\" }\n        ]\n      },\n      {\n        \"@type\": \"WebPage\",\n        \"@id\": \"https://www.ascontentmedia.com/bautizos#webpage\",\n        \"name\": \"Fotografía para Bautizos en Sonora | AS Content Media\",\n        \"description\": \"Fotografía profesional para bautizos en Huatabampo, Navojoa, Ciudad Obregón, Hermosillo y todo Sonora.\",\n        \"url\": \"https://www.ascontentmedia.com/bautizos\",\n        \"inLanguage\": \"es-MX\",\n        \"isPartOf\": { \"@id\": \"https://www.ascontentmedia.com/#website\" },\n        \"about\": { \"@id\": \"https://www.ascontentmedia.com/#business\" }\n      }\n    ]\n  }\n  </script>",
  "evento": "bautizo",
  "etiqueta": "Fotografía de bautizos",
  "titulo": "El primer día<br>de toda una vida",
  "lead": "Fotografía delicada y discreta para el bautizo de tu bebé. Capturamos la ceremonia, la celebración en familia y cada detalle de este momento tan especial.",
  "wa": "Hola,%20me%20interesa%20fotografía%20para%20un%20bautizo",
  "boton": "Cotizar mi bautizo",
  "foto": {
    "src": "/img/home/bautizo-01.jpg",
    "w": 1600,
    "h": 1068,
    "pos": "50% 40%",
    "alt": "Bebé con vestido blanco y collar de perlas sonriendo en brazos."
  },
  "fotoPrecios": { "src": "/img/home/bautizo-02.jpg", "w": 1068, "h": 1600, "pos": "50% 30%", "alt": "Niño sonriendo de oreja a oreja junto a una mujer, sentados en un sillón." },
  "lugares": [
    "Huatabampo",
    "Navojoa",
    "Cd. Obregón",
    "Hermosillo",
    "Todo Sonora"
  ],
  "galeria": "Fotos de bautizos",
  "rail": "Fotos de bautizos",
  "incluye": [
    { t: "Ceremonia religiosa", p: "Fotografía discreta durante la misa o ceremonia. Capturamos el momento del bautismo, la familia reunida y las expresiones que no se repiten." },
    { t: "Celebración en familia", p: "La recepción, el pastel, los juegos, los abrazos y los retratos del bebé con padrinos, abuelos y familia." },
    { t: "Galería digital", p: "Todas las fotos editadas entregadas en galería digital accesible desde cualquier dispositivo. Lista para descargar y compartir con la familia." },
  ],
  "pasos": [
    { t: "Reserva con 4 semanas", p: "Escríbenos con la fecha y ciudad del bautizo. Respondemos el mismo día con disponibilidad y cotización sin compromiso." },
    { t: "El día del bautizo", p: "Desde la ceremonia en la iglesia hasta la celebración en casa o salón." },
    { t: "Galería en 2 a 3 semanas", p: "Fotografías editadas entregadas por enlace digital, listas para descargar y compartir con la familia." },
  ],
  "cierre": {
    "titulo": "Reserva la fecha del bautizo",
    "lead": "Escríbenos con la fecha y la ciudad, respondemos el mismo día con disponibilidad y cotización sin compromiso."
  },
  "paquetes": "tu bautizo",
  "testimonio": {
    "texto": "Busqué mucho fotógrafo en Navojoa y no encontré nada de esta calidad. Las fotos del bautizo de mi hijo son preciosas y el servicio fue muy cálido desde el primer mensaje.",
    "nombre": "Claudia P.",
    "evento": "Bautizo en Navojoa, Sonora"
  },
  "preguntas": EVENTOS,
  "otros": sin(OTROS_EVENTOS, "/bautizos")
};
