import { EVENTOS, OTROS_EVENTOS, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, incluyeEvento, procesoEvento, zona } from '../plantillas/comunes.mjs';

export default {
  archivo: 'bridal-shower.html',
  seo: {
    ruta: '/bridal-shower',
    titulo: 'Fotografía y Video para Bridal Shower en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Fotografía y video para bridal shower y despedidas en Huatabampo, Navojoa, Ciudad Obregón y todo Sonora. Fotos editadas, video y reel. Cotiza por WhatsApp.',
    nombre: 'Fotografía y Video para Bridal Shower en Huatabampo, Navojoa y Sonora',
    tipo: 'Bridal Shower Photography and Videography',
    migas: [['Bridal shower', '/bridal-shower']],
  },
  evento: 'bridal-shower',
  etiqueta: 'Fotografía de bridal shower',
  titulo: 'La despedida,<br><em>antes del gran día</em>',
  lead: 'Fotos y video de tu bridal shower: la decoración, tus amigas y los momentos que vas a querer recordar.',
  wa: 'Hola,%20me%20interesa%20fotografía%20para%20un%20bridal%20shower',
  boton: 'Cotizar mi bridal shower',
  foto: { src: '/img/home/bridal-shower-01.jpg', w: 1068, h: 1600, pos: '50% 45%', alt: 'Mesas largas al aire libre bajo series de luces y sombrillas blancas.' },
  lugares: LUGARES,
  galeria: 'Fotos de bridal shower',
  rail: 'Fotos de bridal shower',
  secciones: [incluyeEvento('tu bridal shower'), procesoEvento, zona('Bridal shower')],
  paquetes: 'tu bridal shower',
  preguntas: EVENTOS,
  otros: sin(OTROS_EVENTOS, '/bridal-shower'),
  cierre: { titulo: 'Reserva la fecha de <em>tu bridal shower</em>', lead: 'Escríbenos con la fecha y la ciudad. Respondemos el mismo día con disponibilidad y cotización.' },
};
