// Piezas de texto que comparten las páginas nuevas. Solo datos que ya están en el sitio (paquetes, tiempos de entrega, zona).
export const LUGARES = ['Huatabampo', 'Navojoa', 'Cd. Obregón', 'Álamos', 'Hermosillo', 'Todo Sonora'];

export const incluyeEvento = que => ({
  label: 'Lo que incluye',
  titulo: 'Fotos, video y <em>reel</em>',
  tarjetas: [
    { t: 'Fotografía', p: `Cobertura de ${que} con fotos editadas, entregadas en una galería digital privada.` },
    { t: 'Video', p: 'Un video del evento con música, color y ritmo personalizados.' },
    { t: 'Reel para redes', p: 'Un reel para Instagram y TikTok, listo para compartir con tu familia.' },
  ],
});

export const procesoEvento = {
  label: 'Cómo trabajamos',
  titulo: 'El proceso <em>paso a paso</em>',
  tarjetas: [
    { t: 'Reserva tu fecha', p: 'Escríbenos por WhatsApp con la fecha y la ciudad. Revisamos disponibilidad y te mandamos la cotización sin compromiso.' },
    { t: 'El día del evento', p: 'Llegamos puntuales y trabajamos de manera discreta y cercana, presentes en los momentos importantes.' },
    { t: 'Recibe tus recuerdos', p: 'Fotos editadas en 2 a 3 semanas; video y reel en 3 a 4 semanas, en tu galería digital privada.' },
  ],
};

export const procesoSesion = {
  label: 'Cómo trabajamos',
  titulo: 'Así es <em>la sesión</em>',
  tarjetas: [
    { t: 'Platicamos la idea', p: 'Escríbenos por WhatsApp: elegimos juntos el lugar, la hora con la mejor luz y la ropa.' },
    { t: 'La sesión', p: 'Fotos naturales, sin poses incómodas. Te guiamos en todo momento.' },
    { t: 'Tu galería', p: 'Recibes tus fotos editadas en una galería digital privada, para descargar y compartir.' },
  ],
};

export const zona = que => ({
  label: 'Dónde trabajamos',
  titulo: `${que} en <em>todo Sonora</em>`,
  texto: 'Estamos basados en <strong>Huatabampo</strong> y cubrimos <strong>Navojoa</strong>, <strong>Ciudad Obregón</strong>, <strong>Álamos</strong>, <strong>San Carlos</strong>, <strong>Guaymas</strong>, <strong>Hermosillo</strong> y más. Fuera del municipio de Huatabampo se suma el traslado según la distancia.',
});
