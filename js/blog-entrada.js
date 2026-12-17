// Pinta una entrada del blog en /blog/<slug> (Vercel sirve entrada.html para esa ruta).
// Pone título, descripción, canonical y JSON-LD BlogPosting. Todo el texto entra con textContent.
import { entradaPorSlug, ligera, fechaLarga } from './blog-firestore.js';

const SITIO = 'https://www.ascontentmedia.com';
const caja = document.querySelector('[data-entrada]');

const el = (etiqueta, clase, texto) => {
  const n = document.createElement(etiqueta);
  if (clase) n.className = clase;
  if (texto) n.textContent = texto;
  return n;
};

const meta = (selector, valor) => document.querySelector(selector)?.setAttribute('content', valor);

// Párrafos separados por una línea en blanco; una línea que empieza con "## " es un subtítulo.
function cuerpo(texto) {
  return texto.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean)
    .map(b => b.startsWith('## ') ? el('h2', '', b.slice(3).trim()) : el('p', '', b));
}

function noEncontrada() {
  document.title = 'Entrada no encontrada | AS Content Media';
  const robots = el('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.appendChild(robots);
  const volver = el('a', 'link', 'Ver todas las entradas');
  volver.href = '/blog';
  caja.replaceChildren(
    el('h1', '', 'No encontramos esta entrada'),
    el('p', 'lead', 'Puede que la dirección haya cambiado o que ya no esté publicada.'),
    volver,
  );
}

function ponerSeo(e) {
  const url = `${SITIO}/blog/${encodeURIComponent(e.slug)}`;
  const titulo = `${e.titulo} | Blog de AS Content Media`;
  document.title = titulo;
  meta('meta[name="description"]', e.resumen);
  meta('meta[property="og:title"]', titulo);
  meta('meta[property="og:description"]', e.resumen);
  meta('meta[property="og:url"]', url);
  if (e.portada) meta('meta[property="og:image"]', ligera(e.portada, 1200));
  const canonical = el('link');
  canonical.rel = 'canonical';
  canonical.href = url;
  document.head.appendChild(canonical);

  const ld = el('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: e.titulo,
    description: e.resumen,
    ...(e.portada && { image: ligera(e.portada, 1200) }),
    ...(e.fecha && { datePublished: e.fecha }),
    inLanguage: 'es-MX',
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Ana Sofía', url: `${SITIO}/sobre-mi` },
    publisher: { '@id': `${SITIO}/#business` },
  });
  document.head.appendChild(ld);
}

function pintar(e) {
  const cabeza = el('header', 'entrada__cabeza');
  const volver = el('a', 'link', 'Blog');
  volver.href = '/blog';
  cabeza.appendChild(volver);
  if (e.categoria) cabeza.appendChild(el('span', 'tag', e.categoria));
  cabeza.appendChild(el('h1', '', e.titulo));
  if (e.resumen) cabeza.appendChild(el('p', 'lead', e.resumen));
  const fecha = fechaLarga(e.fecha);
  if (fecha) {
    const t = el('time', 'caption', fecha);
    t.dateTime = e.fecha;
    cabeza.appendChild(t);
  }

  const partes = [cabeza];
  if (e.portada) {
    const img = el('img', 'entrada__portada');
    img.src = ligera(e.portada);
    img.alt = e.titulo;
    img.decoding = 'async';
    partes.push(img);
  }
  partes.push(...cuerpo(e.texto));
  if (e.fotos.length) {
    const lista = el('ul', 'entrada__fotos');
    e.fotos.forEach((url, i) => {
      const li = el('li');
      const img = el('img');
      img.src = ligera(url, 1200);
      img.alt = `${e.titulo}, foto ${i + 1}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      li.appendChild(img);
      lista.appendChild(li);
    });
    partes.push(lista);
  }
  caja.replaceChildren(...partes);
}

async function iniciar() {
  const slug = decodeURIComponent(location.pathname.replace(/^\/blog\//, '').replace(/\/$/, ''));
  let entrada = null;
  if (slug && slug !== location.pathname) {
    try { entrada = await entradaPorSlug(slug); } catch { entrada = null; }
  }
  if (!entrada) return noEncontrada();
  ponerSeo(entrada);
  pintar(entrada);
}

iniciar();
