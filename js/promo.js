// Pinta /promo con la promo activa (sitio/promo en Firestore) o un aviso si no hay.
// Todo el texto entra con textContent.
import { promoActiva } from './promo-firestore.js';

const WA = 'https://wa.me/526471581483?text=';
const caja = document.querySelector('[data-promo-caja]');

const el = (etiqueta, clase, texto) => {
  const n = document.createElement(etiqueta);
  if (clase) n.className = clase;
  if (texto) n.textContent = texto;
  return n;
};
const enlace = (clase, texto, href, externo) => {
  const a = el('a', clase, texto);
  a.href = href;
  if (externo) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
};
const ligera = url => url.includes('res.cloudinary.com') ? url.replace('/upload/', '/upload/f_auto,q_auto,w_1400/') : url;

function sinPromo() {
  const robots = el('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.appendChild(robots);
  const acciones = el('div', 'promo__acciones');
  acciones.append(
    enlace('btn', 'Cotizar mi evento', '/contacto'),
    enlace('link', 'Instagram @ascontentmedia', 'https://www.instagram.com/ascontentmedia', true),
  );
  caja.replaceChildren(
    el('h1', '', 'Por ahora no hay promoción'),
    el('p', 'lead', 'Cuando haya una, aparecerá aquí y en Instagram. Mientras, cuéntanos de tu evento y te cotizamos.'),
    acciones,
  );
}

function cabeza(p) {
  const txt = el('div', 'promo__txt');
  txt.append(el('span', 'tag tag--in', 'Promoción'), el('h1', '', p.titulo));
  if (p.frase) txt.appendChild(el('p', 'lead', p.frase));
  const datos = [['Fechas', p.fechas], ['Lugar', p.lugar]].filter(([, v]) => v);
  if (datos.length) {
    const dl = el('dl', 'promo__datos');
    datos.forEach(([k, v]) => {
      const fila = el('div');
      fila.append(el('dt', '', k), el('dd', '', v));
      dl.appendChild(fila);
    });
    txt.appendChild(dl);
  }
  txt.appendChild(enlace('btn', 'Apartar mi lugar por WhatsApp',
    WA + encodeURIComponent(`Hola, me interesa la promo "${p.titulo}". ¿Me das informes?`), true));

  const hero = el('div', 'promo__hero');
  hero.appendChild(txt);
  if (p.foto) {
    const img = el('img', 'promo__foto');
    img.src = ligera(p.foto);
    img.alt = p.titulo;
    img.decoding = 'async';
    hero.appendChild(img);
  }
  return hero;
}

function paquetes(p) {
  const sec = el('div', 'promo__paquetes');
  sec.appendChild(el('h2', '', p.paquetes.length > 1 ? 'Paquetes' : 'Paquete'));
  const lista = el('ol', 'plans__list');
  lista.dataset.n = p.paquetes.length;
  p.paquetes.forEach(q => {
    const li = el('li', 'plan');
    const nombre = el('div', 'plan__name');
    nombre.appendChild(el('h3', '', q.nombre));
    if (q.precio) nombre.appendChild(el('p', 'plan__precio', q.precio));
    li.appendChild(nombre);
    if (q.incluye.length) {
      const ul = el('ul', 'plan__inc');
      q.incluye.forEach(i => ul.appendChild(el('li', '', i)));
      li.appendChild(ul);
    }
    const cta = enlace('btn btn--quiet plan__cta', 'Lo quiero',
      WA + encodeURIComponent(`Hola, me interesa el paquete ${q.nombre} de la promo "${p.titulo}".`), true);
    cta.setAttribute('aria-label', `Pedir el paquete ${q.nombre} por WhatsApp`);
    li.appendChild(cta);
    lista.appendChild(li);
  });
  sec.appendChild(lista);
  return sec;
}

async function iniciar() {
  let p = null;
  try { p = await promoActiva(); } catch { p = null; }
  try { sessionStorage.setItem('promo-activa', p ? '1' : '0'); } catch { /* sin almacenamiento */ }
  if (!p) return sinPromo();
  document.title = `${p.titulo} | Promo de AS Content Media`;
  if (p.frase) document.querySelector('meta[name="description"]')?.setAttribute('content', p.frase);
  caja.replaceChildren(cabeza(p), ...(p.paquetes.length ? [paquetes(p)] : []));
}

iniciar();
