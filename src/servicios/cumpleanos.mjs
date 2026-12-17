import { EVENTOS, OTROS_EVENTOS, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, incluyeEvento, procesoEvento, zona } from '../plantillas/comunes.mjs';

export default {
  archivo: 'cumpleanos.html',
  seo: {
    ruta: '/cumpleanos',
    titulo: 'Fotografía y Video para Cumpleaños en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Fotografía y video para fiestas de cumpleaños en Huatabampo, Navojoa, Ciudad Obregón y todo Sonora. Fotos editadas, video y reel. Cotiza por WhatsApp.',
    nombre: 'Fotografía y Video para Cumpleaños en Huatabampo, Navojoa y Sonora',
    tipo: 'Birthday Party Photography and Videography',
    migas: [['Cumpleaños', '/cumpleanos']],
  },
  evento: 'cumpleanos',
  etiqueta: 'Fotografía de cumpleaños',
  titulo: 'Cada año,<br><em>una historia nueva</em>',
  lead: 'Fotos y video de tu fiesta: el pastel, los abrazos y las risas de toda la familia.',
  wa: 'Hola,%20me%20interesa%20fotografía%20para%20un%20cumpleaños',
  boton: 'Cotizar mi cumpleaños',
  foto: { src: '/img/home/cumpleanos-05.jpg', w: 854, h: 1280, pos: '50% 36%', alt: 'Mamá e hijo abrazados junto al pastel de cumpleaños.' },
  lugares: LUGARES,
  galeria: 'Fotos de cumpleaños',
  rail: 'Fotos de cumpleaños',
  secciones: [incluyeEvento('tu fiesta'), procesoEvento, zona('Cumpleaños')],
  paquetes: 'tu cumpleaños',
  preguntas: EVENTOS,
  otros: sin(OTROS_EVENTOS, '/cumpleanos'),
  cierre: { titulo: 'Agenda la <em>fecha de tu fiesta</em>', lead: 'Escríbenos con la fecha y la ciudad. Respondemos el mismo día con disponibilidad y cotización.' },
};
