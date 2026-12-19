// Admin del blog: lista, crear, editar, publicar y borrar entradas (colección "blog").
// El id de cada documento es su slug, que también es su dirección: /blog/<slug>.
import { db } from '../firebase-config.js';
import {
  collection, getDocs, doc, getDoc, setDoc, deleteDoc
} from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { subirArchivo } from './cloudinary.js';
import { fechaLarga } from '../blog-firestore.js';
import { confirmar } from './dialogo.js';

const $ = id => document.getElementById(id);
const lista = $('blogLista'), contador = $('blogCount'), form = $('blogForm');
const campos = {
  titulo: $('bTitulo'), slug: $('bSlug'), resumen: $('bResumen'), categoria: $('bCategoria'),
  fecha: $('bFecha'), texto: $('bTexto'), publicado: $('bPublicado'),
};
const error = $('blogError'), guardarBtn = $('blogGuardar'), borrarBtn = $('blogBorrar');

let editando = null;      // slug original de la entrada que se edita; null si es nueva
let slugTocado = false;   // si ella escribió la dirección a mano, ya no se arma sola del título
let portada = '';
let fotos = [];
let subiendo = 0;

// "Mi boda en Álamos!" → "mi-boda-en-alamos"
const hacerSlug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

const miniatura = url => url.replace('/upload/', '/upload/c_fill,w_300,h_300,q_auto,f_auto/');
const hoy = () => new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD en la hora local

/* ---------- Lista ---------- */
export async function abrirBlog() {
  form.hidden = true;
  lista.hidden = false;
  $('blogNueva').hidden = false;
  contador.textContent = 'Cargando...';
  lista.replaceChildren();
  try {
    const snap = await getDocs(collection(db, 'blog'));
    const entradas = snap.docs.map(d => d.data()).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
    pintarLista(entradas);
  } catch (e) {
    console.error('Error al cargar el blog:', e);
    contador.textContent = 'No se pudo cargar el blog.';
  }
}

function pintarLista(entradas) {
  const publicadas = entradas.filter(e => e.publicado).length;
  contador.textContent = `${entradas.length} entrada${entradas.length !== 1 ? 's' : ''}, ${publicadas} publicada${publicadas !== 1 ? 's' : ''}`;
  if (!entradas.length) {
    const li = document.createElement('li');
    li.className = 'blog-lista__vacia';
    li.textContent = 'Aún no hay entradas. Usa "Nueva entrada" para escribir la primera.';
    lista.replaceChildren(li);
    return;
  }
  lista.replaceChildren(...entradas.map(filaEntrada));
}

function filaEntrada(e) {
  const li = document.createElement('li');
  const info = document.createElement('div');
  const titulo = document.createElement('p');
  titulo.className = 'blog-lista__titulo';
  titulo.textContent = e.titulo;
  const meta = document.createElement('p');
  meta.className = 'blog-lista__meta';
  const estado = document.createElement('span');
  estado.className = e.publicado ? '' : 'blog-lista__estado--borrador';
  estado.textContent = e.publicado ? 'Publicada' : 'Borrador';
  meta.append(estado, `. ${fechaLarga(e.fecha) || 'Sin fecha'}`);
  info.append(titulo, meta);

  const botones = document.createElement('div');
  botones.className = 'blog-lista__botones';
  const editar = document.createElement('button');
  editar.type = 'button';
  editar.className = 'btn-ghost-sm';
  editar.textContent = 'Editar';
  editar.addEventListener('click', () => abrirForm(e));
  botones.appendChild(editar);
  if (e.publicado) {
    const ver = document.createElement('a');
    ver.className = 'btn-ghost-sm';
    ver.href = `/blog/${encodeURIComponent(e.slug)}`;
    ver.target = '_blank';
    ver.rel = 'noopener';
    ver.textContent = 'Ver';
    botones.appendChild(ver);
  }
  li.append(info, botones);
  return li;
}

/* ---------- Formulario ---------- */
function abrirForm(e = null) {
  editando = e ? e.slug : null;
  slugTocado = Boolean(e);
  $('blogFormTitulo').textContent = e ? 'Editar entrada' : 'Nueva entrada';
  campos.titulo.value = e?.titulo || '';
  campos.slug.value = e?.slug || '';
  campos.resumen.value = e?.resumen || '';
  campos.categoria.value = e?.categoria || 'Bodas';
  campos.fecha.value = e?.fecha || hoy();
  campos.texto.value = e?.texto || '';
  campos.publicado.checked = Boolean(e?.publicado);
  portada = e?.portada || '';
  fotos = [...(e?.fotos || [])];
  error.textContent = '';
  Object.values(campos).forEach(c => c.removeAttribute('aria-invalid'));
  borrarBtn.hidden = !e;
  $('bPortadaEstado').textContent = '';
  $('bFotosEstado').textContent = '';
  pintarSlug();
  pintarPortada();
  pintarFotos();
  lista.hidden = true;
  $('blogNueva').hidden = true;
  form.hidden = false;
  campos.titulo.focus();
}

function pintarSlug() { $('bSlugVista').textContent = campos.slug.value || '...'; }

function pintarPortada() {
  const caja = $('bPortadaVista');
  $('bPortadaBtn').textContent = portada ? 'Cambiar portada' : 'Elegir foto de portada';
  if (!portada) return caja.replaceChildren();
  const img = document.createElement('img');
  img.src = portada.replace('/upload/', '/upload/c_fill,w_720,h_480,q_auto,f_auto/');
  img.alt = 'Portada de la entrada';
  caja.replaceChildren(img);
}

function pintarFotos() {
  $('bFotos').replaceChildren(...fotos.map((url, i) => {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = miniatura(url);
    img.alt = `Foto ${i + 1}`;
    const quitar = document.createElement('button');
    quitar.type = 'button';
    quitar.textContent = 'Quitar';
    quitar.addEventListener('click', () => { fotos.splice(i, 1); pintarFotos(); });
    li.append(img, quitar);
    return li;
  }));
}

campos.titulo.addEventListener('input', () => {
  if (!slugTocado) { campos.slug.value = hacerSlug(campos.titulo.value); pintarSlug(); }
});
campos.slug.addEventListener('input', () => { slugTocado = true; pintarSlug(); });
campos.slug.addEventListener('blur', () => { campos.slug.value = hacerSlug(campos.slug.value); pintarSlug(); });

/* ---------- Fotos ---------- */
async function subir(files, estado, alTerminar) {
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;
    subiendo++;
    try {
      const res = await subirArchivo(file, 'blog', undefined, pct => { estado.textContent = `Subiendo ${file.name}... ${pct}%`; });
      alTerminar(res.secure_url);
      estado.textContent = 'Listo';
    } catch (e) {
      console.error('Error al subir:', e);
      estado.textContent = `No se pudo subir ${file.name}.`;
    } finally {
      subiendo--;
    }
  }
}

$('bPortadaBtn').addEventListener('click', () => $('bPortadaArchivo').click());
$('bPortadaArchivo').addEventListener('change', e => {
  const files = [...e.target.files].slice(0, 1);
  e.target.value = '';
  subir(files, $('bPortadaEstado'), url => { portada = url; pintarPortada(); });
});
$('bFotosBtn').addEventListener('click', () => $('bFotosArchivo').click());
$('bFotosArchivo').addEventListener('change', e => {
  const files = [...e.target.files];
  e.target.value = '';
  subir(files, $('bFotosEstado'), url => { fotos.push(url); pintarFotos(); });
});

/* ---------- Guardar y borrar ---------- */
function validar() {
  campos.slug.value = hacerSlug(campos.slug.value);
  pintarSlug();
  const faltan = ['titulo', 'slug', 'fecha'].filter(k => !campos[k].value.trim());
  Object.values(campos).forEach(c => c.removeAttribute('aria-invalid'));
  faltan.forEach(k => campos[k].setAttribute('aria-invalid', 'true'));
  if (faltan.length) {
    campos[faltan[0]].focus();
    return 'Falta el título, la dirección o la fecha.';
  }
  if (subiendo) return 'Espera a que terminen de subir las fotos.';
  if (campos.publicado.checked && !campos.texto.value.trim()) return 'Para publicarla, escribe el texto de la entrada.';
  return '';
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  error.textContent = validar();
  if (error.textContent) return;

  const slug = campos.slug.value;
  const datos = {
    slug,
    titulo: campos.titulo.value.trim(),
    resumen: campos.resumen.value.trim(),
    categoria: campos.categoria.value,
    fecha: campos.fecha.value,
    portada,
    texto: campos.texto.value.trim(),
    fotos,
    publicado: campos.publicado.checked,
    actualizado: new Date().toISOString(),
  };

  guardarBtn.disabled = true;
  guardarBtn.textContent = 'Guardando...';
  try {
    if (slug !== editando && (await getDoc(doc(db, 'blog', slug))).exists()) {
      error.textContent = 'Ya hay otra entrada con esa dirección. Cámbiala un poco.';
      campos.slug.setAttribute('aria-invalid', 'true');
      campos.slug.focus();
      return;
    }
    await setDoc(doc(db, 'blog', slug), datos);
    // Si cambió la dirección, se borra el documento viejo para no dejar la entrada repetida
    if (editando && editando !== slug) await deleteDoc(doc(db, 'blog', editando));
    abrirBlog();
  } catch (err) {
    console.error('Error al guardar:', err);
    error.textContent = 'No se pudo guardar. Revisa tu conexión e intenta otra vez.';
  } finally {
    guardarBtn.disabled = false;
    guardarBtn.textContent = 'Guardar';
  }
});

borrarBtn.addEventListener('click', async () => {
  if (!editando || !(await confirmar({ titulo: '¿Borrar esta entrada?', boton: 'Borrar entrada' }))) return;
  try {
    await deleteDoc(doc(db, 'blog', editando));
    abrirBlog();
  } catch (err) {
    console.error('Error al borrar:', err);
    error.textContent = 'No se pudo borrar. Intenta otra vez.';
  }
});

$('blogNueva').addEventListener('click', () => abrirForm());
$('blogCancelar').addEventListener('click', abrirBlog);
