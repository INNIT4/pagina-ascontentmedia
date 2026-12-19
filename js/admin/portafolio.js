// Portafolio: la lista de los 12 servicios, cada uno con su portada y cuántas fotos tiene.
import { leerPortafolio, fotoDe, miniatura, cuantos } from './eventos.js';
import { ICONOS } from './iconos.js';

const lista = document.getElementById('listaEventos');

function tarjeta(e) {
  const a = document.createElement('a');
  a.className = 'evento-tarjeta';
  a.href = `#/portafolio/${e.clave}`;

  const marco = document.createElement('span');
  marco.className = 'evento-tarjeta__foto';
  const foto = fotoDe(e);
  if (foto) {
    const img = document.createElement('img');
    img.src = miniatura(foto, 480);
    img.alt = '';
    img.loading = 'lazy';
    marco.appendChild(img);
  } else marco.innerHTML = ICONOS.foto;

  const nombre = document.createElement('span');
  nombre.className = 'evento-tarjeta__nombre';
  nombre.textContent = e.titulo;

  const meta = document.createElement('span');
  meta.className = 'evento-tarjeta__meta';
  meta.textContent = e.items.length ? cuantos(e.fotos, e.videos) : 'Sin fotos todavía';
  if (e.sinDescripcion) {
    const etiqueta = document.createElement('span');
    etiqueta.className = 'etiqueta';
    etiqueta.textContent = `${e.sinDescripcion} sin descripción`;
    meta.appendChild(etiqueta);
  }

  a.append(marco, nombre, meta);
  const li = document.createElement('li');
  li.appendChild(a);
  return li;
}

export async function abrirPortafolio() {
  lista.replaceChildren(...Array.from({ length: 8 }, () => {
    const li = document.createElement('li');
    li.className = 'cargando';
    return li;
  }));
  try {
    lista.replaceChildren(...(await leerPortafolio()).map(tarjeta));
  } catch (err) {
    console.error('Error al cargar el portafolio:', err);
    const li = document.createElement('li');
    li.className = 'vacio';
    li.textContent = 'No se pudo cargar el portafolio. Revisa tu conexión y recarga la página.';
    lista.replaceChildren(li);
  }
}
