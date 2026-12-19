// Galerías de entrega: crear una galería con PIN y subirle las fotos originales a Backblaze (por api/galeria/*).
// Firestore (galerias/<id>, solo admin) guarda título, PIN y cuántos archivos hay, para dárselos al cliente.
import { db, auth } from '../firebase-config.js';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { pedirTexto, confirmar } from './dialogo.js';
import { mostrarArchivos } from './galeria-archivos.js';
import { SITIO } from './mensajes.js';
import { ICONOS } from './iconos.js';

const $ = id => document.getElementById(id);
const lista = $('galeriasLista'), detalle = $('galeriaDetalle'), contador = $('galeriasCount'), error = $('galeriaError');
const POR_LLAMADA = 20, A_LA_VEZ = 3, LADO_MINIATURA = 900, MARCA = 'AS Content Media';

let galerias = [];
let actual = null;

const enlaceDe = g => `${SITIO}/entrega?g=${g.id}`;

async function api(ruta, cuerpo) {
  const token = await auth.currentUser.getIdToken();
  const res = await fetch('/api/galeria/' + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(cuerpo) });
  const datos = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(datos.error || 'Error ' + res.status);
  return datos;
}

/* ---------- Lista ---------- */
export async function abrirGalerias() {
  detalle.hidden = true;
  lista.hidden = false;
  $('galeriasNueva').hidden = false;
  contador.textContent = 'Cargando…';
  lista.replaceChildren();
  try {
    const snap = await getDocs(collection(db, 'galerias'));
    galerias = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.creada || '').localeCompare(a.creada || ''));
    contador.textContent = galerias.length ? `${galerias.length} galería${galerias.length !== 1 ? 's' : ''}` : 'Todavía no hay galerías.';
    if (!galerias.length) {
      const p = document.createElement('li');
      p.className = 'blog-lista__vacia';
      p.textContent = 'Aún no hay galerías. Usa "Nueva galería" para entregar las fotos de un evento.';
      return lista.replaceChildren(p);
    }
    lista.replaceChildren(...galerias.map(fila));
  } catch (e) {
    console.error('Error al cargar las galerías:', e);
    contador.textContent = 'No se pudo cargar. Revisa tu conexión y recarga la página.';
  }
}

function fila(g) {
  const li = document.createElement('li');
  const info = document.createElement('div');
  const t = document.createElement('p');
  t.className = 'blog-lista__titulo';
  t.textContent = g.titulo;
  const m = document.createElement('p');
  m.className = 'blog-lista__meta';
  m.textContent = `${g.total || 0} archivo${g.total === 1 ? '' : 's'}`;
  info.append(t, m);
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn-ghost-sm';
  b.textContent = 'Abrir';
  b.addEventListener('click', () => abrirDetalle(g));
  li.append(info, b);
  return li;
}

$('galeriasNueva').addEventListener('click', async () => {
  const titulo = await pedirTexto({ titulo: 'Nueva galería', etiqueta: 'Nombre de la galería', ayuda: 'Por ejemplo: Boda de María y Juan. Lo ve el cliente al abrirla.' });
  if (!titulo) return;
  contador.textContent = 'Creando la galería…';
  try {
    const { id, pin } = await api('crear', { titulo });
    const g = { id, titulo, pin, creada: new Date().toISOString(), total: 0 };
    await setDoc(doc(db, 'galerias', id), { titulo, pin, creada: g.creada, total: 0 });
    abrirDetalle(g);
  } catch (e) {
    console.error('Error al crear la galería:', e);
    contador.textContent = 'No se pudo crear: ' + e.message;
  }
});

/* ---------- Detalle ---------- */
function abrirDetalle(g) {
  actual = g;
  $('galeriaTitulo').textContent = g.titulo;
  $('galeriaEnlace').value = enlaceDe(g);
  $('galeriaPin').value = g.pin;
  error.textContent = '';
  $('galeriaCola').replaceChildren();
  cargarArchivos();
  lista.hidden = true;
  $('galeriasNueva').hidden = true;
  detalle.hidden = false;
}

// Muestra los archivos de la galería abierta y mantiene al día el total que se guarda en Firestore.
function cargarArchivos() {
  const g = actual;
  return mostrarArchivos(g, api, async total => {
    g.total = total;
    try { await setDoc(doc(db, 'galerias', g.id), { total }, { merge: true }); } catch (e) { console.error(e); }
  });
}

$('galeriaVolver').addEventListener('click', abrirGalerias);

$('galeriaBorrar').addEventListener('click', async () => {
  const g = actual;
  if (!(await confirmar({ titulo: '¿Borrar la galería "' + g.titulo + '"?', texto: 'Se borran todas sus fotos y videos, y el enlace y el PIN dejan de servir. No se puede deshacer.', boton: 'Borrar galería' }))) return;
  error.textContent = '';
  try {
    await api('borrar', { id: g.id, galeria: true });
    await deleteDoc(doc(db, 'galerias', g.id));
    abrirGalerias();
  } catch (e) { error.textContent = 'No se pudo borrar: ' + e.message; }
});

const copiar = (boton, texto) => async () => {
  const antes = boton.textContent;
  try { await navigator.clipboard.writeText(texto()); boton.textContent = 'Copiado'; setTimeout(() => { boton.textContent = antes; }, 1800); }
  catch { error.textContent = 'No se pudo copiar. Selecciona el texto y cópialo a mano.'; }
};
$('galeriaCopiarEnlace').addEventListener('click', copiar($('galeriaCopiarEnlace'), () => enlaceDe(actual)));
$('galeriaCopiarPin').addEventListener('click', copiar($('galeriaCopiarPin'), () => actual.pin));
$('galeriaCopiarMensaje').addEventListener('click', copiar($('galeriaCopiarMensaje'),
  () => `¡Hola! Ya está lista tu galería "${actual.titulo}". Entra aquí: ${enlaceDe(actual)}\nTu PIN es: ${actual.pin}`));

/* ---------- Subida a Backblaze ---------- */
// Sello "AS Content Media" repetido en diagonal, solo en las vistas; el original se sube sin marca.
async function marcaDeAgua(ctx, ancho, alto) {
  const letra = Math.max(14, Math.round(Math.min(ancho, alto) / 16));
  try { await document.fonts.load(`600 ${letra}px Epilogue`); } catch { /* si no carga, usa la letra por defecto */ }
  ctx.save();
  ctx.font = `600 ${letra}px Epilogue, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = letra / 6;
  ctx.translate(ancho / 2, alto / 2); ctx.rotate(-Math.PI / 8);
  const pasoX = ctx.measureText(MARCA).width + letra * 2, pasoY = letra * 4, radio = Math.hypot(ancho, alto) / 2;
  for (let y = -radio, fila = 0; y <= radio; y += pasoY, fila++)
    for (let x = -radio + (fila % 2) * pasoX / 2; x <= radio; x += pasoX) ctx.fillText(MARCA, x, y);
  ctx.restore();
}

async function miniatura(file) {
  const bmp = await createImageBitmap(file);
  const escala = Math.min(1, LADO_MINIATURA / Math.max(bmp.width, bmp.height));
  const lienzo = document.createElement('canvas');
  lienzo.width = Math.round(bmp.width * escala);
  lienzo.height = Math.round(bmp.height * escala);
  const ctx = lienzo.getContext('2d');
  ctx.drawImage(bmp, 0, 0, lienzo.width, lienzo.height);
  bmp.close();
  await marcaDeAgua(ctx, lienzo.width, lienzo.height);
  return new Promise((ok, no) => lienzo.toBlob(b => (b ? ok(b) : no(new Error('sin miniatura'))), 'image/jpeg', 0.8));
}

function poner(url, cuerpo, alProgreso) {
  return new Promise((ok, no) => {
    const x = new XMLHttpRequest();
    x.open('PUT', url);
    x.upload.addEventListener('progress', e => { if (e.lengthComputable) alProgreso(e.loaded / e.total); });
    x.addEventListener('load', () => (x.status < 300 ? ok() : no(new Error('Backblaze respondió ' + x.status))));
    x.addEventListener('error', () => no(new Error('Error de red')));
    x.send(cuerpo);
  });
}

function filaCola(file) {
  const li = document.createElement('li');
  li.className = 'cola__item';
  const mini = document.createElement('div');
  mini.className = 'cola__mini';
  mini.innerHTML = file.type.startsWith('video/') ? ICONOS.video : ICONOS.foto;
  const info = document.createElement('div');
  info.className = 'cola__info';
  info.innerHTML = '<p class="cola__nombre"></p><div class="cola__barra"><div class="cola__progreso"></div></div><p class="cola__estado">En espera…</p>';
  info.querySelector('.cola__nombre').textContent = file.name;
  li.append(mini, info);
  return li;
}

async function subirTodo(files) {
  const g = actual;
  const validos = [...files].filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'));
  const filas = new Map(validos.map(f => [f, filaCola(f)]));
  $('galeriaCola').append(...filas.values());
  error.textContent = '';
  for (let i = 0; i < validos.length; i += POR_LLAMADA) {
    const lote = validos.slice(i, i + POR_LLAMADA);
    let respuesta;
    try {
      respuesta = await api('subir', { id: g.id, archivos: lote.map(f => ({ nombre: f.name, tipo: f.type.startsWith('video/') ? 'video' : 'foto', tamano: f.size })) });
    } catch (e) {
      error.textContent = 'No se pudo preparar la subida: ' + e.message;
      lote.forEach(f => { const el = filas.get(f); el.classList.add('error'); el.querySelector('.cola__estado').textContent = 'No se subió'; });
      continue;
    }
    let siguiente = 0;
    const trabajador = async () => {
      while (siguiente < lote.length) {
        const k = siguiente++;
        const f = lote[k], dest = respuesta.archivos[k], el = filas.get(f);
        const barra = el.querySelector('.cola__progreso'), estado = el.querySelector('.cola__estado');
        try {
          estado.textContent = 'Subiendo…';
          await poner(dest.urlArchivo, f, p => { barra.style.width = Math.round(p * 100) + '%'; estado.textContent = `Subiendo… ${Math.round(p * 100)}%`; });
          if (dest.urlMiniatura) {
            try { await poner(dest.urlMiniatura, await miniatura(f), () => {}); }
            catch (err) { console.warn('Sin miniatura para', f.name, err); } // la foto sí se subió; en la galería se verá sin vista previa
          }
          barra.style.width = '100%';
          estado.textContent = 'Listo';
          el.classList.add('listo');
        } catch (err) {
          console.error('Error al subir', f.name, err);
          estado.textContent = 'No se pudo subir. Revisa tu conexión e inténtalo otra vez.';
          el.classList.add('error');
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(A_LA_VEZ, lote.length) }, trabajador));
  }
  if (actual === g) await cargarArchivos(); // la lista y el total salen de lo que de verdad hay en Backblaze
}

const input = $('galeriaArchivo'), zona = $('galeriaZona');
$('galeriaSubirBtn').addEventListener('click', () => input.click());
input.addEventListener('change', () => { subirTodo(input.files); input.value = ''; });
zona.addEventListener('dragover', e => { e.preventDefault(); zona.classList.add('arrastrando'); });
zona.addEventListener('dragleave', () => zona.classList.remove('arrastrando'));
zona.addEventListener('drop', e => { e.preventDefault(); zona.classList.remove('arrastrando'); subirTodo(e.dataTransfer.files); });
