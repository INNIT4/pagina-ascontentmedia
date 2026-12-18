// Sesión: texto provisional hasta que Ana Sofía confirme cómo la ofrece.
import { SESIONES, OTRAS_SESIONES, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, procesoSesion } from '../plantillas/comunes.mjs';

export default {
  archivo: 'maternidad.html',
  seo: {
    ruta: '/maternidad',
    titulo: 'Sesión de Fotos de Embarazo en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Sesión de fotos de maternidad y embarazo en Huatabampo, Navojoa y todo Sonora. Fotos naturales y editadas en galería digital. Cotiza por WhatsApp.',
    nombre: 'Sesión de Fotos de Embarazo en Huatabampo, Navojoa y Sonora',
    tipo: 'Maternity Photography',
    migas: [['Maternidad', '/maternidad']],
  },
  evento: 'maternidad',
  etiqueta: 'Sesión de maternidad',
  titulo: 'La espera,<br>en fotos',
  lead: 'Una sesión tranquila para recordar cómo te veías y cómo te sentías antes de conocer a tu bebé.',
  wa: 'Hola,%20me%20interesa%20una%20sesión%20de%20fotos%20de%20maternidad',
  boton: 'Cotizar mi sesión',
  foto: null,
  fotoPendiente: 'una futura mamá con las manos sobre el vientre, en exteriores o junto a una ventana (vertical)',
  lugares: LUGARES,
  galeria: 'Fotos de sesiones de maternidad',
  rail: 'Fotos de maternidad',
  pasosTitulo: 'Del mensaje a tus fotos',
  pasos: procesoSesion.tarjetas,
  preguntas: SESIONES,
  otrosTitulo: 'Otras sesiones',
  otros: [...sin(OTRAS_SESIONES, '/maternidad'), ['/baby-shower', 'Baby shower']],
  cierre: { titulo: 'Agenda tu sesión', lead: 'Escríbenos con la fecha que te gustaría y la ciudad. Respondemos el mismo día.' },
};
