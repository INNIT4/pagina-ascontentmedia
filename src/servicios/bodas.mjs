import { EVENTOS, OTROS_EVENTOS, sin } from '../plantillas/preguntas.mjs';

// Página de servicio: bodas.html. El <head> es el de la página original (SEO intacto).
export default {
  "archivo": "bodas.html",
  "head": "<meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Fotógrafa de bodas en Huatabampo, Navojoa, Ciudad Obregón, Álamos y San Carlos. Fotografía editorial y video cinematográfico para tu boda en el sur de Sonora. Cotiza por WhatsApp.\">\n  <title>Fotografía y Video para Bodas en Huatabampo, Navojoa y Sonora | AS Content Media</title>\n  <link rel=\"canonical\" href=\"https://www.ascontentmedia.com/bodas\">\n\n  <!-- Open Graph -->\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:site_name\" content=\"AS Content Media\">\n  <meta property=\"og:title\" content=\"Fotografía y Video para Bodas en Huatabampo, Navojoa y Sonora | AS Content Media\">\n  <meta property=\"og:description\" content=\"Fotógrafa de bodas en Huatabampo, Navojoa, Ciudad Obregón, Álamos y San Carlos. Fotografía editorial y video cinematográfico para tu boda en el sur de Sonora.\">\n  <meta property=\"og:url\" content=\"https://www.ascontentmedia.com/bodas\">\n  <meta property=\"og:image\" content=\"https://www.ascontentmedia.com/og-image.jpg\">\n  <meta property=\"og:image:width\" content=\"1200\">\n  <meta property=\"og:image:height\" content=\"630\">\n  <meta property=\"og:locale\" content=\"es_MX\">\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n  <meta name=\"twitter:title\" content=\"Fotografía y Video para Bodas en Huatabampo, Navojoa y Sonora | AS Content Media\">\n  <meta name=\"twitter:description\" content=\"Fotógrafa de bodas en Huatabampo, Navojoa, Ciudad Obregón, Álamos y San Carlos, Sonora.\">\n  <meta name=\"twitter:image\" content=\"https://www.ascontentmedia.com/og-image.jpg\">\n\n  <!-- Favicon -->\n  <link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/favicon.png?v=2\">\n  <link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png?v=2\">\n\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\",\n    \"@graph\": [\n      {\n        \"@type\": \"Service\",\n        \"@id\": \"https://www.ascontentmedia.com/bodas#service\",\n        \"name\": \"Fotografía y Video para Bodas en Huatabampo, Navojoa y Sonora\",\n        \"description\": \"Fotografía editorial y video cinematográfico para bodas en Huatabampo, Navojoa, Ciudad Obregón, Álamos, San Carlos, Hermosillo y todo el estado de Sonora, México.\",\n        \"provider\": { \"@id\": \"https://www.ascontentmedia.com/#business\" },\n        \"areaServed\": [\n          { \"@type\": \"City\", \"name\": \"Huatabampo\" },\n          { \"@type\": \"City\", \"name\": \"Navojoa\" },\n          { \"@type\": \"City\", \"name\": \"Ciudad Obregón\" },\n          { \"@type\": \"City\", \"name\": \"Álamos\" },\n          { \"@type\": \"City\", \"name\": \"San Carlos\" },\n          { \"@type\": \"City\", \"name\": \"Guaymas\" },\n          { \"@type\": \"City\", \"name\": \"Hermosillo\" },\n          { \"@type\": \"AdministrativeArea\", \"name\": \"Sonora\" }\n        ],\n        \"serviceType\": \"Wedding Photography and Videography\",\n        \"offers\": {\n          \"@type\": \"Offer\",\n          \"priceCurrency\": \"MXN\",\n          \"availability\": \"https://schema.org/InStock\",\n          \"seller\": { \"@id\": \"https://www.ascontentmedia.com/#business\" }\n        }\n      },\n      {\n        \"@type\": \"BreadcrumbList\",\n        \"itemListElement\": [\n          { \"@type\": \"ListItem\", \"position\": 1, \"name\": \"Inicio\", \"item\": \"https://www.ascontentmedia.com/\" },\n          { \"@type\": \"ListItem\", \"position\": 2, \"name\": \"Bodas\", \"item\": \"https://www.ascontentmedia.com/bodas\" }\n        ]\n      },\n      {\n        \"@type\": \"WebPage\",\n        \"@id\": \"https://www.ascontentmedia.com/bodas#webpage\",\n        \"name\": \"Fotografía y Video para Bodas en Huatabampo, Navojoa y Sonora | AS Content Media\",\n        \"description\": \"Fotógrafa de bodas en Huatabampo, Navojoa, Ciudad Obregón, Álamos y San Carlos. Fotografía editorial y video cinematográfico para bodas en el sur de Sonora y todo el estado.\",\n        \"url\": \"https://www.ascontentmedia.com/bodas\",\n        \"inLanguage\": \"es-MX\",\n        \"isPartOf\": { \"@id\": \"https://www.ascontentmedia.com/#website\" },\n        \"about\": { \"@id\": \"https://www.ascontentmedia.com/#business\" }\n      }\n    ]\n  }\n  </script>",
  "evento": "bodas",
  "etiqueta": "Fotografía de bodas",
  "titulo": "Tu boda,<br><em>contada para siempre</em>",
  "lead": "Fotografía editorial y video cinematográfico para parejas que quieren recordar cada detalle, cada emoción y cada instante de su día más especial.",
  "wa": "Hola,%20me%20interesa%20fotografía%20para%20mi%20boda",
  "boton": "Cotizar mi boda",
  "foto": {
    "src": "/img/home/bodas-01.jpg",
    "w": 1320,
    "h": 855,
    "pos": "40% 40%",
    "alt": "Novios abrazados frente al mar al atardecer; ella lo mira sonriendo."
  },
  "fotoPrecios": { "src": "/img/home/bodas-02.jpg", "w": 1320, "h": 850, "pos": "50% 40%" },
  "lugares": [
    "Huatabampo",
    "Navojoa",
    "Cd. Obregón",
    "Álamos",
    "San Carlos",
    "Todo Sonora"
  ],
  "galeria": "Fotos de bodas",
  "rail": "Fotos de bodas",
  "secciones": [
    "<section class=\"ev-section\" aria-labelledby=\"s0\">\n  <div class=\"container\">\n    <div class=\"ev-head\"><span class=\"ev-label\">Lo que incluye</span><h2 id=\"s0\">Cobertura <em>completa</em></h2></div>\n      <ol class=\"ev-cards\">\n        <li class=\"ev-card\"><span class=\"ev-card__num\">01</span><h3>Fotografía Editorial</h3><p>Cobertura completa desde la preparación hasta el baile. Fotos editadas con estilo cinematográfico entregadas en galería digital de alta resolución.</p></li>\n        <li class=\"ev-card\"><span class=\"ev-card__num\">02</span><h3>Video Cinematográfico</h3><p>Highlight film de tu boda con música, color y ritmo personalizados. Un video que cuenta la historia de tu día como una película.</p></li>\n        <li class=\"ev-card\"><span class=\"ev-card__num\">03</span><h3>Reel para Redes</h3><p>Reel dinámico optimizado para Instagram y TikTok. El recuerdo perfecto para compartir con familia y amigos el mismo día.</p></li>\n      </ol>\n  </div>\n</section>",
    "<section class=\"ev-section\" aria-labelledby=\"s1\">\n  <div class=\"container\">\n    <div class=\"ev-head\"><span class=\"ev-label\">Destinos</span><h2 id=\"s1\">Bodas en <em>todo Sonora</em></h2></div>\n      <p class=\"ev-text\">Estamos basados en <strong>Huatabampo</strong> y cubrimos toda la geografía de Sonora, bodas íntimas en <strong>Navojoa</strong> y <strong>Ciudad Obregón</strong>, celebraciones coloniales en el pueblo mágico de <strong>Álamos</strong>, bodas en la playa en <strong>San Carlos</strong> y <strong>Guaymas</strong>, y eventos en <strong>Hermosillo</strong> y más. El costo de traslado fuera del municipio de Huatabampo se cotiza según la distancia.</p>\n  </div>\n</section>",
    "<section class=\"ev-section\" aria-labelledby=\"s2\">\n  <div class=\"container\">\n    <div class=\"ev-head\"><span class=\"ev-label\">Cómo trabajamos</span><h2 id=\"s2\">El proceso <em>paso a paso</em></h2></div>\n      <ol class=\"ev-cards\">\n        <li class=\"ev-card\"><span class=\"ev-card__num\">01</span><h3>Reserva tu fecha</h3><p>Escríbenos por WhatsApp con la fecha y ciudad de tu boda. Revisamos disponibilidad y te enviamos una cotización sin compromiso ese mismo día. Para bodas, recomendamos reservar con 2 a 3 meses de anticipación.</p></li>\n        <li class=\"ev-card\"><span class=\"ev-card__num\">02</span><h3>El día de tu boda</h3><p>Llegamos puntual, cubrimos desde la preparación de los novios hasta el baile final. Trabajamos de manera discreta y cercana, siempre presentes en los momentos importantes, sin interrumpir la magia del día.</p></li>\n        <li class=\"ev-card\"><span class=\"ev-card__num\">03</span><h3>Recibe tus recuerdos</h3><p>Fotos editadas en 2 a 3 semanas, video y reel en 3 a 4 semanas. Todo entregado en galería digital privada, accesible desde cualquier dispositivo, lista para descargar y compartir con familia y amigos.</p></li>\n      </ol>\n      <p class=\"ev-text\">¿También buscas fotografía para otros momentos especiales? Cubrimos <a href=\"/baby-shower\" class=\"link\">baby showers</a>, <a href=\"/quincea%C3%B1eras\" class=\"link\">quinceañeras</a> y <a href=\"/bautizos\" class=\"link\">bautizos</a> en todo Sonora.</p>\n  </div>\n</section>"
  ],
  "cierre": {
    "titulo": "¿Lista para <em>reservar tu fecha</em>?",
    "lead": "Escríbenos por WhatsApp con la fecha y lugar de tu boda, respondemos el mismo día."
  },
  "paquetes": "tu boda",
  "testimonio": {
    "texto": "Contratamos a AS Content Media para nuestra boda en San Carlos y quedamos encantados. Las fotos capturaron cada momento con una luz increíble. El reel que hicieron para Instagram lo compartió toda nuestra familia.",
    "nombre": "Mariana R.",
    "evento": "Boda en San Carlos, Sonora"
  },
  "preguntas": EVENTOS,
  "otros": sin(OTROS_EVENTOS, "/bodas")
};
