// Página /entrega?g=<id>: el cliente escribe su PIN y ve y descarga sus fotos.
// Los enlaces vienen de api/galeria/abrir y duran 2 horas; los archivos salen directo de Backblaze.
import { crearZip } from './entrega-zip.js';

const $ = i => document.getElementById(i);
const id = new URLSearchParams(location.search).get('g') || '';
const POR_PARTE = 40, MAX_BYTES = 800 * 1024 * 1024;
const LLAVE = 'entrega-pin-' + id;

const mostrarError = t => { const e = $('en-error'); e.textContent = t; e.hidden = !t; };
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

function pintar(datos) {
  document.title = datos.titulo + ' | AS Content Media';
  $('en-title').textContent = datos.titulo;
  $('en-intro').textContent = `${datos.archivos.length} archivo${datos.archivos.length !== 1 ? 's' : ''}. Toca una foto para verla completa o usa "Descargar".`;
  $('en-form').hidden = true;
  $('en-galeria').hidden = false;

  $('en-grid').replaceChildren(...datos.archivos.map(a => {
    const li = document.createElement('li');
    li.className = 'en__foto';
    const ver = document.createElement('a');
    // La foto que se abre en grande es la vista con marca; el original sin marca solo sale por "Descargar".
    ver.className = 'en__ver'; ver.href = a.miniatura || a.url; ver.target = '_blank'; ver.rel = 'noopener';
    if (a.miniatura) {
      const img = document.createElement('img');
      img.src = a.miniatura; img.alt = a.nombre; img.loading = 'lazy';
      img.addEventListener('error', () => { img.remove(); ver.textContent = a.nombre; });
      ver.appendChild(img);
    } else ver.textContent = (a.tipo === 'video' ? 'Video: ' : '') + a.nombre;
    const bajar = document.createElement('a');
    bajar.className = 'en__bajar'; bajar.href = a.descarga;
    bajar.textContent = 'Descargar';
    bajar.setAttribute('aria-label', 'Descargar ' + a.nombre);
    li.append(ver, bajar);
    return li;
  }));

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
