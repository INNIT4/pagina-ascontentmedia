// Página /entrega?g=<id>: el cliente escribe su PIN y ve y descarga sus fotos.
// Los enlaces vienen de api/galeria/abrir y duran 2 horas; los archivos salen directo de Backblaze.
import { crearZip } from './entrega-zip.js';

const $ = i => document.getElementById(i);
const id = new URLSearchParams(location.search).get('g') || '';
const POR_PARTE = 40, MAX_BYTES = 800 * 1024 * 1024;
const LLAVE = 'entrega-pin-' + id;

const mostrarError = t => { const e = $('en-error'); e.textContent = t; e.hidden = !t; };
const mostrarEstado = t => { $('en-estado').textContent = t; };
const peso = b => (b >= 1e9 ? (b / 1e9).toFixed(1) + ' GB' : Math.max(1, Math.round(b / 1e6)) + ' MB');

async function abrir(pin) {
  const res = await fetch('/api/galeria/abrir', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, pin }) });
  const datos = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(datos.error || 'No se pudo abrir la galería');
  return datos;
}

// Reparte los archivos en partes que quepan en memoria: hasta 40 archivos o ~800 MB cada una
function partes(archivos) {
  const r = []; let actual = [], bytes = 0;
  for (const a of archivos) {
    if (actual.length && (actual.length >= POR_PARTE || bytes + a.tamano > MAX_BYTES)) { r.push(actual); actual = []; bytes = 0; }
    actual.push(a); bytes += a.tamano;
  }
  if (actual.length) r.push(actual);
  return r;
}

// Video: se ve en un reproductor dentro de la página (el archivo original, directo de Backblaze)
const JUEGO = '<span class="en__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></span>';
function reproducir(a) {
  const dlg = $('en-video'), v = $('en-reproductor');
  $('en-video-error').hidden = true;
  v.src = a.url;
  dlg.showModal();
  v.play().catch(() => {}); // si el navegador pide un toque para empezar, el control está a la vista
}
function cerrarVideo() {
  const v = $('en-reproductor');
  v.pause(); v.removeAttribute('src'); v.load();
  if ($('en-video').open) $('en-video').close();
}
$('en-video-cerrar').addEventListener('click', cerrarVideo);
$('en-video').addEventListener('click', e => { if (e.target === $('en-video')) cerrarVideo(); });
$('en-video').addEventListener('close', () => { const v = $('en-reproductor'); v.pause(); v.removeAttribute('src'); v.load(); });
$('en-reproductor').addEventListener('error', () => { if ($('en-reproductor').getAttribute('src')) $('en-video-error').hidden = false; });

// Corazón para marcar la foto favorita: se pinta al instante y se guarda en la galería (api/galeria/favorito)
const favoritas = new Set();
const CORAZON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';

function contarFavoritas() {
  const n = favoritas.size;
  $('en-favs').textContent = n ? `♥ ${n} favorita${n !== 1 ? 's' : ''}. Ana Sofía puede verlas.` : '';
}

function botonFavorita(nombre) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'en__fav'; b.innerHTML = CORAZON;
  const poner = on => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Quitar de favoritas: ' : 'Marcar como favorita: ') + nombre); };
  poner(favoritas.has(nombre));
  b.addEventListener('click', async () => {
    const marcado = !favoritas.has(nombre);
    if (marcado) favoritas.add(nombre); else favoritas.delete(nombre);
    poner(marcado); contarFavoritas(); mostrarEstado('');
    try {
      const res = await fetch('/api/galeria/favorito', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, pin: sessionStorage.getItem(LLAVE), nombre, marcado }) });
      if (!res.ok) throw new Error();
    } catch {
      if (marcado) favoritas.delete(nombre); else favoritas.add(nombre);
      poner(!marcado); contarFavoritas();
      mostrarEstado('No se pudo guardar tu favorita. Revisa tu conexión e inténtalo otra vez.');
    }
  });
  return b;
}

function pintar(datos) {
  favoritas.clear(); (datos.favoritos || []).forEach(n => favoritas.add(n));
  document.title = datos.titulo + ' | AS Content Media';
  $('en-title').textContent = datos.titulo;
  $('en-intro').textContent = `${datos.archivos.length} archivo${datos.archivos.length !== 1 ? 's' : ''}. Toca una foto para verla completa o usa "Descargar".`;
  $('en-form').hidden = true;
  $('en-galeria').hidden = false;

  $('en-grid').replaceChildren(...datos.archivos.map(a => {
    const li = document.createElement('li');
    li.className = 'en__foto';
    const esVideo = a.tipo === 'video';
    const ver = document.createElement(esVideo ? 'button' : 'a');
    // La foto que se abre en grande es la vista con marca; el original sin marca solo sale por "Descargar".
    ver.className = 'en__ver';
    if (esVideo) { ver.type = 'button'; ver.setAttribute('aria-label', 'Reproducir ' + a.nombre); ver.addEventListener('click', () => reproducir(a)); }
    else { ver.href = a.miniatura || a.url; ver.target = '_blank'; ver.rel = 'noopener'; }
    const sinVista = () => { ver.replaceChildren(document.createTextNode((esVideo ? 'Video: ' : '') + a.nombre)); if (esVideo) ver.classList.add('en__ver--sin'); };
    if (a.miniatura) {
      const img = document.createElement('img');
      img.src = a.miniatura; img.alt = esVideo ? '' : a.nombre; img.loading = 'lazy';
      img.addEventListener('error', () => { sinVista(); if (esVideo) ver.insertAdjacentHTML('beforeend', JUEGO); });
      ver.appendChild(img);
      if (esVideo) ver.insertAdjacentHTML('beforeend', JUEGO);
    } else { sinVista(); if (esVideo) ver.insertAdjacentHTML('beforeend', JUEGO); }
    const bajar = document.createElement('a');
    bajar.className = 'en__bajar'; bajar.href = a.descarga;
    bajar.textContent = 'Descargar';
    bajar.addEventListener('click', () => contarDescarga(1));
    bajar.setAttribute('aria-label', 'Descargar ' + a.nombre);
    li.append(ver, bajar, botonFavorita(a.nombre));
    return li;
  }));
  contarFavoritas();

  const grupos = partes(datos.archivos);
  $('en-descargas').replaceChildren(...grupos.map((grupo, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn';
    const etiqueta = grupos.length > 1 ? `Descargar parte ${i + 1} de ${grupos.length}` : 'Descargar todo (ZIP)';
    b.textContent = etiqueta;
    b.addEventListener('click', () => bajarZip(b, etiqueta, grupo, `${datos.titulo}${grupos.length > 1 ? ' - parte ' + (i + 1) : ''}.zip`));
    return b;
  }));
}

// Avisa cuántas fotos se bajaron para el conteo de Ana Sofía; si falla, no pasa nada
function contarDescarga(cantidad) {
  fetch('/api/galeria/descargado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, pin: sessionStorage.getItem(LLAVE), cantidad }), keepalive: true }).catch(() => {});
}

async function bajarZip(boton, etiqueta, grupo, nombreZip) {
  const estado = $('en-estado');
  boton.disabled = true;
  try {
    const archivos = [];
    for (const [i, a] of grupo.entries()) {
      estado.textContent = `Descargando ${i + 1} de ${grupo.length} (${peso(grupo.reduce((s, x) => s + x.tamano, 0))} en total)… No cierres esta página.`;
      const res = await fetch(a.url);
      if (!res.ok) throw new Error('El enlace caducó o no se pudo descargar');
      archivos.push({ nombre: a.nombre, blob: await res.blob() });
    }
    estado.textContent = 'Armando el ZIP…';
    const zip = await crearZip(archivos);
    const url = URL.createObjectURL(zip);
    const enlace = Object.assign(document.createElement('a'), { href: url, download: nombreZip });
    document.body.appendChild(enlace); enlace.click(); enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    contarDescarga(grupo.length);
    estado.textContent = 'Listo: revisa tus descargas. Si no ves el ZIP, usa "Descargar" en cada foto.';
  } catch (e) {
    console.error(e);
    estado.textContent = 'No se pudo armar el ZIP (' + e.message + '). Recarga la página, o descarga foto por foto con "Descargar".';
  } finally {
    boton.disabled = false;
    boton.textContent = etiqueta;
  }
}

async function entrar(pin) {
  const boton = $('en-entrar');
  boton.disabled = true; mostrarError('');
  try {
    pintar(await abrir(pin));
    sessionStorage.setItem(LLAVE, pin);
  } catch (e) {
    sessionStorage.removeItem(LLAVE);
    mostrarError(e.message);
    $('en-pin').focus();
  } finally { boton.disabled = false; }
}

if (!/^[a-f0-9]{24}$/.test(id)) {
  $('en-intro').textContent = 'Este enlace no es válido. Pídele a Ana Sofía que te lo mande otra vez.';
  $('en-form').hidden = true;
} else {
  $('en-form').addEventListener('submit', e => {
    e.preventDefault();
    const pin = $('en-pin').value.trim().toUpperCase();
    if (!/^[A-Z2-9]{10}$/.test(pin)) return mostrarError('Escribe las 10 letras y números del PIN.');
    entrar(pin);
  });
  const guardado = sessionStorage.getItem(LLAVE);
  if (guardado) entrar(guardado);
}
