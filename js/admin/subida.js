// Subida de fotos y videos al servicio abierto: arrastrar o elegir, cola con progreso y guardado en orden.
import { subirArchivo, nuevoId } from './cloudinary.js';
import { ICONOS } from './iconos.js';

const $ = id => document.getElementById(id);

// claveActual: función que dice qué servicio está abierto. guardar(clave, item): lo agrega a Firestore.
export function prepararSubida(claveActual, guardar) {
  const zona = $('zonaSubida'), input = $('archivoSubida'), cola = $('colaSubida');

  // Una subida tras otra: así dos archivos no leen y escriben la lista al mismo tiempo
  let cadena = Promise.resolve();
  const encolar = files => {
    const clave = claveActual();   // se fija al soltar, por si ella cambia de servicio mientras sube
    [...files].filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'))
      .forEach(f => { const el = filaCola(f); cola.appendChild(el); cadena = cadena.then(() => subir(f, clave, el, guardar)); });
  };

  $('eventoSubir').addEventListener('click', () => input.click());
  input.addEventListener('change', () => { encolar(input.files); input.value = ''; });
  zona.addEventListener('dragover', e => { e.preventDefault(); zona.classList.add('arrastrando'); });
  zona.addEventListener('dragleave', () => zona.classList.remove('arrastrando'));
  zona.addEventListener('drop', e => { e.preventDefault(); zona.classList.remove('arrastrando'); encolar(e.dataTransfer.files); });
}

function filaCola(file) {
  const li = document.createElement('li');
  li.className = 'cola__item';
  const mini = document.createElement('div');
  mini.className = 'cola__mini';
  if (file.type.startsWith('image/')) {
    const img = document.createElement('img');
    const url = URL.createObjectURL(file);
    img.src = url;
    img.alt = '';
    img.onload = () => URL.revokeObjectURL(url);
    mini.appendChild(img);
  } else mini.innerHTML = ICONOS.video;

  const info = document.createElement('div');
  info.className = 'cola__info';
  const nombre = document.createElement('p');
  nombre.className = 'cola__nombre';
  nombre.textContent = file.name;
  const barra = document.createElement('div');
  barra.className = 'cola__barra';
  barra.innerHTML = '<div class="cola__progreso"></div>';
  const estado = document.createElement('p');
  estado.className = 'cola__estado';
  estado.textContent = 'En espera…';
  info.append(nombre, barra, estado);
  li.append(mini, info);
  return li;
}

async function subir(file, clave, el, guardar) {
  const esVideo = file.type.startsWith('video/');
  const id = nuevoId();
  const progreso = el.querySelector('.cola__progreso'), estado = el.querySelector('.cola__estado');
  try {
    const res = await subirArchivo(file, `portafolio/${clave}`, id, pct => {
      progreso.style.width = pct + '%';
      estado.textContent = `Subiendo… ${pct}%`;
    });
    // Cloudinary saca la miniatura del video del segundo 2
    const thumb = esVideo
      ? res.secure_url.replace('/video/upload/', '/video/upload/so_2,w_800,c_fill,q_auto/').replace(/\.(mp4|mov|avi|webm)$/i, '.jpg')
      : null;
    await guardar(clave, {
      id,
      type: esVideo ? 'video' : 'image',
      url: res.secure_url,
      name: file.name,
      uploadedAt: new Date().toISOString(),
      ...(thumb && { thumb }),
    });
    progreso.style.width = '100%';
    estado.textContent = 'Listo';
    el.classList.add('listo');
    setTimeout(() => el.remove(), 2500);
  } catch (err) {
    console.error('Error al subir:', err);
    estado.textContent = 'No se pudo subir. Revisa tu conexión e inténtalo otra vez.';
    el.classList.add('error');
  }
}
