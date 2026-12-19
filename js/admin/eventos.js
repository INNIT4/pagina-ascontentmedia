// Los 12 servicios del portafolio: su clave en Firestore (portafolio/<clave>), su nombre y su página en el sitio.
import { db } from '../firebase-config.js';
import { collection, getDocs } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';

export const EVENTOS = {
  bodas:           { titulo: 'Bodas',          pagina: '/bodas' },
  quinceaneras:    { titulo: 'XV años',        pagina: '/quinceañeras' },
  'baby-shower':   { titulo: 'Baby shower',    pagina: '/baby-shower' },
  cumpleanos:      { titulo: 'Cumpleaños',     pagina: '/cumpleanos' },
  'bridal-shower': { titulo: 'Bridal shower',  pagina: '/bridal-shower' },
  bautizo:         { titulo: 'Bautizos',       pagina: '/bautizos' },
  deportes:        { titulo: 'Deportes',       pagina: '/deportes' },
  festivales:      { titulo: 'Festivales',     pagina: '/festivales' },
  'sesion-xv':     { titulo: 'Sesión de XV',   pagina: '/sesion-xv-anos' },
  maternidad:      { titulo: 'Maternidad',     pagina: '/maternidad' },
  familia:         { titulo: 'Familia',        pagina: '/familia' },
  parejas:         { titulo: 'Parejas',        pagina: '/parejas' },
};

// Cloudinary entrega la foto ya recortada al tamaño pedido
export const miniatura = (url, lado = 400) =>
  url && url.includes('res.cloudinary.com') ? url.replace('/upload/', `/upload/c_fill,w_${lado},h_${lado},q_auto,f_auto/`) : url;

// Foto que representa al servicio: la portada elegida o, si no hay, la primera foto
export function fotoDe({ cover, items }) {
  const it = cover || items.find(i => i.type !== 'video') || items[0];
  if (!it) return '';
  return it.type === 'video' ? it.thumb || '' : it.url;
}

// Un resumen por servicio, en el orden de EVENTOS: { clave, titulo, pagina, items, cover, fotos, videos, sinDescripcion, ultima }
export async function leerPortafolio() {
  const snap = await getDocs(collection(db, 'portafolio'));
  const datos = Object.fromEntries(snap.docs.map(d => [d.id, d.data()]));
  return Object.entries(EVENTOS).map(([clave, meta]) => {
    const d = datos[clave] || {};
    const items = d.items || [];
    const fotos = items.filter(i => i.type !== 'video');
    return {
      clave, ...meta, items, cover: d.cover || null,
      fotos: fotos.length,
      videos: items.length - fotos.length,
      sinDescripcion: fotos.filter(i => !i.alt).length,
      ultima: items.reduce((max, i) => (i.uploadedAt || '') > max ? i.uploadedAt : max, ''),
    };
  });
}

// "27 fotos · 2 videos"
export function cuantos(fotos, videos) {
  const partes = [`${fotos} foto${fotos !== 1 ? 's' : ''}`];
  if (videos) partes.push(`${videos} video${videos !== 1 ? 's' : ''}`);
  return partes.join(' · ');
}
