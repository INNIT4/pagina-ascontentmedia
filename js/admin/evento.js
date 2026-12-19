// Un servicio del portafolio: sus fotos y videos, con portada, descripción y eliminar.
// Los datos viven en portafolio/<clave>: { items: [...], cover: {...} }. El sitio los lee en js/home-portafolio.js.
import { db } from '../firebase-config.js';
import { doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { EVENTOS, miniatura, cuantos } from './eventos.js';
import { ICONOS } from './iconos.js';
import { pedirTexto, confirmar } from './dialogo.js';
import { prepararSubida } from './subida.js';

const $ = id => document.getElementById(id);
const grid = $('gridFotos');
let actual = null;      // clave del servicio abierto
let portada = null;

const ref = clave => doc(db, 'portafolio', clave);
async function leer(clave) {
  const snap = await getDoc(ref(clave));
  return snap.exists() ? snap.data() : {};
}

// Agrega un archivo al final de la lista (lo usa la subida, que va de uno en uno para no pisar datos)
export async function agregarItem(clave, item) {
  const d = await leer(clave);
  await setDoc(ref(clave), { ...d, items: [...(d.items || []), item] });
  if (clave === actual) pintar();
}

export async function abrirEvento(clave) {
  actual = clave;
  const meta = EVENTOS[clave];
  $('eventoMiga').textContent = meta.titulo;
  $('eventoTitulo').textContent = meta.titulo;
  $('eventoVer').href = meta.pagina;
  document.title = `${meta.titulo} — AS Content Media`;
  await pintar(true);
}

async function pintar(conEsqueleto = false) {
  const clave = actual;
  if (conEsqueleto) {
    $('eventoConteo').textContent = 'Cargando…';
    grid.replaceChildren(...Array.from({ length: 8 }, () => {
      const li = document.createElement('li');
      li.className = 'foto';
      li.innerHTML = '<div class="foto__marco cargando"></div>';
      return li;
    }));
  }
  try {
    const d = await leer(clave);
    if (clave !== actual) return;
    const items = d.items || [];
    portada = d.cover || null;
    const fotos = items.filter(i => i.type !== 'video').length;
    const sinDesc = items.filter(i => i.type !== 'video' && !i.alt).length;
    $('eventoConteo').textContent = items.length
      ? cuantos(fotos, items.length - fotos) + (sinDesc ? ` · ${sinDesc} sin descripción` : '')
      : 'Todavía no hay fotos';
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'vacio';
      li.style.gridColumn = '1 / -1';
      li.textContent = 'Este servicio aún no tiene fotos. Arrástralas a la zona de arriba o usa «Subir fotos o videos». La primera que subas puedes marcarla como portada con la estrella.';
      grid.replaceChildren(li);
      return;
    }
    grid.replaceChildren(...items.map(tarjeta));
  } catch (err) {
    console.error('Error al cargar:', err);
    $('eventoConteo').textContent = 'No se pudo cargar. Revisa tu conexión y recarga la página.';
  }
}

function boton(icono, etiqueta, accion, extra = '') {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `foto__boton ${extra}`;
  b.innerHTML = icono;
  b.setAttribute('aria-label', etiqueta);
  b.title = etiqueta;
  b.addEventListener('click', accion);
  return b;
}

function tarjeta(item) {
  const esVideo = item.type === 'video';
  const esPortada = portada?.id === item.id;
  const li = document.createElement('li');
  li.className = 'foto';

  const marco = document.createElement('div');
  marco.className = 'foto__marco';
  const img = document.createElement('img');
  img.src = miniatura(esVideo ? item.thumb : item.url, 480);
  img.alt = item.alt || item.name || '';
  img.loading = 'lazy';
  marco.appendChild(img);
  if (esVideo) marco.insertAdjacentHTML('beforeend', `<div class="foto__play"><span>${ICONOS.play}</span></div>`);
  if (esPortada) marco.insertAdjacentHTML('beforeend', `<span class="foto__portada">${ICONOS.estrella}Portada</span>`);
  else {
    // Botón con texto sobre la foto: aparece al pasar el mouse (y siempre en pantallas táctiles)
    const hacer = document.createElement('button');
    hacer.type = 'button';
    hacer.className = 'foto__portada foto__hacer-portada';
    hacer.innerHTML = `${ICONOS.estrella}Hacer portada`;
    hacer.addEventListener('click', () => usarPortada(item));
    marco.appendChild(hacer);
  }

  const pie = document.createElement('div');
  pie.className = 'foto__pie';
  const desc = document.createElement('p');
  desc.className = 'foto__desc' + (item.alt || esVideo ? '' : ' foto__desc--falta');
  desc.textContent = esVideo ? 'Video' : item.alt || 'Sin descripción';

  const botones = document.createElement('div');
  botones.className = 'foto__botones';
  if (!esVideo) botones.appendChild(boton(ICONOS.lapiz, item.alt ? 'Editar descripción' : 'Escribir descripción', () => describir(item)));
  botones.appendChild(boton(ICONOS.basura, 'Eliminar', () => eliminar(item), 'foto__boton--borrar'));

  pie.append(desc, botones);
  li.append(marco, pie);
  return li;
}

async function usarPortada(item) {
  const cover = { id: item.id, type: item.type, url: item.url, ...(item.thumb && { thumb: item.thumb }) };
  const d = await leer(actual);
  await setDoc(ref(actual), { ...d, cover });
  pintar();
}

// Descripción (alt): la leen Google y los lectores de pantalla. La usa js/home-portafolio.js.
async function describir(item) {
  const alt = await pedirTexto({
    titulo: item.alt ? 'Editar descripción' : 'Describe esta foto',
    etiqueta: 'Qué se ve y dónde, en una frase',
    ayuda: 'Ejemplo: Novios bailando en la recepción, en una hacienda de Álamos.',
    valor: item.alt || '',
    foto: miniatura(item.url, 224),
  });
  if (alt === null) return;
  const d = await leer(actual);
  const items = (d.items || []).map(i => (i.id === item.id ? { ...i, alt } : i));
  await setDoc(ref(actual), { ...d, items });
  pintar();
}

async function eliminar(item) {
  const ok = await confirmar({
    titulo: item.type === 'video' ? '¿Eliminar este video?' : '¿Eliminar esta foto?',
    texto: 'Deja de verse en el sitio. Esta acción no se puede deshacer.',
  });
  if (!ok) return;
  try {
    const d = await leer(actual);
    const items = (d.items || []).filter(i => i.id !== item.id);
    const cover = d.cover?.id === item.id ? null : d.cover || null;
    await setDoc(ref(actual), { items, ...(cover ? { cover } : {}) });
    pintar();
  } catch (err) {
    console.error('Error al eliminar:', err);
  }
}

prepararSubida(() => actual, agregarItem);
