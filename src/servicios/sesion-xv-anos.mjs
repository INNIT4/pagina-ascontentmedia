// Sesión: texto provisional hasta que Ana Sofía confirme cómo la ofrece.
import { SESIONES, OTRAS_SESIONES, sin } from '../plantillas/preguntas.mjs';
import { LUGARES, procesoSesion } from '../plantillas/comunes.mjs';

export default {
  archivo: 'sesion-xv-anos.html',
  seo: {
    ruta: '/sesion-xv-anos',
    titulo: 'Sesión de Fotos de XV Años en Huatabampo, Navojoa y Sonora | AS Content Media',
    descripcion: 'Sesión de fotos para quinceañeras antes de la fiesta, en exteriores o en interiores, en Huatabampo, Navojoa y todo Sonora. Cotiza por WhatsApp.',
    nombre: 'Sesión de Fotos de XV Años en Huatabampo, Navojoa y Sonora',
    tipo: 'Quinceañera Portrait Session',
    migas: [['Sesión de XV', '/sesion-xv-anos']],
  },
  evento: 'sesion-xv',
  etiqueta: 'Sesión de XV años',
  titulo: 'Tus XV,<br>antes de la fiesta',
  lead: 'Una sesión de fotos solo para ti, con tu vestido, en un lugar que te guste.',
  wa: 'Hola,%20me%20interesa%20una%20sesión%20de%20fotos%20de%20XV%20años',
  boton: 'Cotizar mi sesión',
  foto: null,
  fotoPendiente: 'una quinceañera con su vestido en exteriores, posando con luz de tarde (vertical)',
  lugares: LUGARES,
  galeria: 'Fotos de sesiones de XV',
  rail: 'Fotos de sesiones de XV',
  pasosTitulo: 'Del mensaje a tus fotos',
  pasos: procesoSesion.tarjetas,
  preguntas: SESIONES,
  otrosTitulo: 'Otras sesiones',
  otros: [...sin(OTRAS_SESIONES, '/sesion-xv-anos'), ['/quincea%C3%B1eras', 'XV años: la fiesta']],
  cierre: { titulo: 'Agenda tu sesión', lead: 'Escríbenos con la fecha que te gustaría y la ciudad. Respondemos el mismo día.' },
};
