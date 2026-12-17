import { EVENTOS, OTROS_EVENTOS, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, incluyeEvento, procesoEvento, zona } from '../plantillas/comunes.mjs';

export default {
  archivo: 'festivales.html',
  seo: {
    ruta: '/festivales',
    titulo: 'Fotografía y Video de Festivales en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Fotografía y video de festivales, ferias y eventos culturales en Huatabampo, Navojoa, Ciudad Obregón y todo Sonora. Cotiza por WhatsApp.',
    nombre: 'Fotografía y Video de Festivales en Huatabampo, Navojoa y Sonora',
    tipo: 'Event Photography and Videography',
    migas: [['Festivales', '/festivales']],
  },
  evento: 'festivales',
  etiqueta: 'Fotografía de festivales',
  titulo: 'La vibra del momento,<br><em>en cada toma</em>',
  lead: 'Fotos y video de festivales y eventos culturales: el ambiente, la gente y lo que pasa en el escenario.',
  wa: 'Hola,%20me%20interesa%20fotografía%20para%20un%20festival',
  boton: 'Cotizar mi festival',
  foto: { src: '/img/home/festivales-02.jpg', w: 960, h: 1280, pos: '50% 55%', alt: 'Pintura en un caballete con una iglesia al fondo, vista desde una carpa.' },
  lugares: LUGARES,
  galeria: 'Fotos de festivales',
  rail: 'Fotos de festivales',
  secciones: [incluyeEvento('tu festival'), procesoEvento, zona('Festivales')],
  paquetes: 'tu festival',
  preguntas: EVENTOS,
  otros: sin(OTROS_EVENTOS, '/festivales'),
  cierre: { titulo: 'Agenda la fecha de <em>tu festival</em>', lead: 'Escríbenos con la fecha y la ciudad. Respondemos el mismo día con disponibilidad y cotización.' },
};
