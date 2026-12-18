// Sesión: texto provisional hasta que Ana Sofía confirme cómo la ofrece.
import { SESIONES, OTRAS_SESIONES, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, procesoSesion } from '../plantillas/comunes.mjs';

export default {
  archivo: 'parejas.html',
  seo: {
    ruta: '/parejas',
    titulo: 'Sesión de Fotos de Pareja y Preboda en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Sesión de fotos de pareja, preboda y save the date en Huatabampo, Navojoa y todo Sonora. Fotos naturales, sin poses forzadas. Cotiza por WhatsApp.',
    nombre: 'Sesión de Fotos de Pareja y Preboda en Huatabampo, Navojoa y Sonora',
    tipo: 'Engagement and Couple Photography',
    migas: [['Parejas', '/parejas']],
  },
  evento: 'parejas',
  etiqueta: 'Sesión de pareja y preboda',
  titulo: 'Ustedes dos,<br>sin poses forzadas',
  lead: 'Una sesión para el save the date, para la preboda o solo porque sí.',
  wa: 'Hola,%20me%20interesa%20una%20sesión%20de%20fotos%20de%20pareja',
  boton: 'Cotizar nuestra sesión',
  foto: null,
  fotoPendiente: 'una pareja caminando de la mano en la playa o en el campo, al atardecer (horizontal)',
  lugares: LUGARES,
  galeria: 'Fotos de sesiones de pareja',
  rail: 'Fotos de sesiones de pareja',
  pasosTitulo: 'Del mensaje a tus fotos',
  pasos: procesoSesion.tarjetas,
  preguntas: SESIONES,
  otrosTitulo: 'Otras sesiones',
  otros: [...sin(OTRAS_SESIONES, '/parejas'), ['/bodas', 'Bodas']],
  cierre: { titulo: 'Agenden su sesión', lead: 'Escríbannos con la fecha que les gustaría y la ciudad. Respondemos el mismo día.' },
};
