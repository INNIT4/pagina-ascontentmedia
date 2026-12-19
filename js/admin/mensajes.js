// Mensajes de WhatsApp ya escritos para cada momento de un evento. Se abren en WhatsApp con el texto listo; ella lo revisa y lo envía.
import { dinero } from './dinero.js';

export const SITIO = 'https://www.ascontentmedia.com';

export const fechaLarga = f => (f ? new Date(f + 'T12:00:00').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }) : '');
const evento = tipo => (tipo || 'evento').toLowerCase().replace(/\bxv\b/g, 'XV');
const primerNombre = c => (c || '').trim().split(/\s+/)[0] || '';

// e = { id, cliente, tipo, fecha, lugar, horario, saldo, galeria }
export const MENSAJES = [
  {
    id: 'cuestionario',
    titulo: 'Mandar el cuestionario',
    disponible: e => Boolean(e.id),
    texto: e => `Hola ${primerNombre(e.cliente)}, para preparar tu ${evento(e.tipo)} te pido que llenes este cuestionario. Toma unos 5 minutos: ${SITIO}/cuestionario?c=${e.id}`,
  },
  {
    id: 'cotizacion',
    titulo: 'Mandar la cotización',
    disponible: e => Boolean(e.id),
    texto: e => `Hola ${primerNombre(e.cliente)}, te comparto la cotización de tu ${evento(e.tipo)} con los paquetes y extras para que elijas el que más te guste: ${SITIO}/cotizacion?c=${e.id}`,
  },
  {
    id: 'contrato',
    titulo: 'Mandar el contrato para firmar',
    disponible: e => Boolean(e.id),
    texto: e => `Hola ${primerNombre(e.cliente)}, te mando el contrato de tu ${evento(e.tipo)} para que lo leas y lo firmes desde tu celular: ${SITIO}/contrato?c=${e.id}`,
  },
  {
    id: 'saldo',
    titulo: 'Recordar el saldo',
    disponible: e => e.saldo > 0,
    ayudaNo: 'Hay que poner el precio y el anticipo',
    texto: e => `Hola ${primerNombre(e.cliente)}, ¿cómo estás? Te escribo para recordarte que el saldo de tu ${evento(e.tipo)}${e.fecha ? ' del ' + fechaLarga(e.fecha) : ''} es de ${dinero(e.saldo)}. Avísame cuando lo tengas listo y te paso los datos de pago. ¡Gracias!`,
  },
  {
    id: 'semana',
    titulo: 'Confirmar la semana del evento',
    disponible: e => Boolean(e.fecha),
    ayudaNo: 'Hay que poner la fecha',
    texto: e => {
      const datos = [e.lugar && `lugar: ${e.lugar}`, e.horario && `horario: ${e.horario}`].filter(Boolean).join(', ');
      return `Hola ${primerNombre(e.cliente)}, ¡ya casi llega tu ${evento(e.tipo)} (${fechaLarga(e.fecha)})! Te confirmo lo que tengo anotado${datos ? ' — ' + datos : ''}. ¿Está todo correcto o hay algún cambio? Cualquier detalle me avisas.`;
    },
  },
  {
    id: 'galeria',
    titulo: 'Avisar que la galería está lista',
    disponible: e => Boolean(e.galeria),
    ayudaNo: 'Hay que poner el enlace de la galería',
    texto: e => `Hola ${primerNombre(e.cliente)}, ¡ya está lista tu galería! Puedes ver y descargar tus fotos aquí: ${e.galeria}`,
  },
];

// Teléfono mexicano de 10 números → número de WhatsApp con la clave del país (52)
export function numeroWhatsApp(tel) {
  const n = (tel || '').replace(/\D/g, '');
  if (n.length === 10) return '52' + n;
  if (n.length === 13 && n.startsWith('521')) return '52' + n.slice(3);
  return n;
}

export const urlWhatsApp = (tel, texto) => `https://wa.me/${numeroWhatsApp(tel)}?text=${encodeURIComponent(texto)}`;
