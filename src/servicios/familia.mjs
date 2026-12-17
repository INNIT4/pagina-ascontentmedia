// Sesión: texto provisional hasta que Ana Sofía confirme cómo la ofrece.
import { SESIONES, OTRAS_SESIONES, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, procesoSesion, zona } from '../plantillas/comunes.mjs';

export default {
  archivo: 'familia.html',
  seo: {
    ruta: '/familia',
    titulo: 'Sesión de Fotos Familiares en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Sesión de fotos familiares en Huatabampo, Navojoa y todo Sonora: en casa, en la playa o en exteriores. Fotos naturales y editadas. Cotiza por WhatsApp.',
    nombre: 'Sesión de Fotos Familiares en Huatabampo, Navojoa y Sonora',
    tipo: 'Family Photography',
    migas: [['Familia', '/familia']],
  },
  evento: 'familia',
  etiqueta: 'Sesión familiar',
  titulo: 'Tu familia,<br><em>tal como es hoy</em>',
  lead: 'Fotos naturales de todos juntos, para la pared de la sala o para la tarjeta de Navidad.',
  wa: 'Hola,%20me%20interesa%20una%20sesión%20de%20fotos%20familiar',
  boton: 'Cotizar mi sesión',
  foto: null,
  fotoPendiente: 'una familia completa abrazada en exteriores, riéndose, con luz de tarde (horizontal o vertical)',
  lugares: LUGARES,
  galeria: 'Fotos de sesiones familiares',
  rail: 'Fotos de sesiones familiares',
  secciones: [procesoSesion, zona('Sesiones familiares')],
  preguntas: SESIONES,
  otrosTitulo: 'Otras sesiones',
  otros: sin(OTRAS_SESIONES, '/familia'),
  cierre: { titulo: 'Agenda <em>tu sesión</em>', lead: 'Escríbenos con la fecha que te gustaría y la ciudad. Respondemos el mismo día.' },
};
