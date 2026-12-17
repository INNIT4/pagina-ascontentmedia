import { EVENTOS, OTROS_EVENTOS, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, incluyeEvento, procesoEvento, zona } from '../plantillas/comunes.mjs';

export default {
  archivo: 'deportes.html',
  seo: {
    ruta: '/deportes',
    titulo: 'Fotografía y Video Deportivo en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Fotografía y video de partidos, torneos y eventos deportivos en Huatabampo, Navojoa, Ciudad Obregón y todo Sonora. Cotiza por WhatsApp.',
    nombre: 'Fotografía y Video Deportivo en Huatabampo, Navojoa y Sonora',
    tipo: 'Sports Photography and Videography',
    migas: [['Deportes', '/deportes']],
  },
  evento: 'deportes',
  etiqueta: 'Fotografía deportiva',
  titulo: 'La emoción del juego,<br><em>en cada foto</em>',
  lead: 'Fotos y video de partidos y torneos: la jugada, el festejo y el equipo completo.',
  wa: 'Hola,%20me%20interesa%20fotografía%20para%20un%20evento%20deportivo',
  boton: 'Cotizar mi evento',
  foto: { src: '/img/home/deportes-03.jpg', w: 1068, h: 1600, pos: '50% 42%', alt: 'Bateador con casco rojo esperando el lanzamiento en un campo de béisbol.' },
  lugares: LUGARES,
  galeria: 'Fotos de deportes',
  rail: 'Fotos de deportes',
  secciones: [incluyeEvento('tu partido o torneo'), procesoEvento, zona('Deportes')],
  paquetes: 'tu evento deportivo',
  preguntas: EVENTOS,
  otros: sin(OTROS_EVENTOS, '/deportes'),
  cierre: { titulo: 'Agenda la fecha de <em>tu evento</em>', lead: 'Escríbenos con la fecha y la ciudad. Respondemos el mismo día con disponibilidad y cotización.' },
};
