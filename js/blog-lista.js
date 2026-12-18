// Pinta las entradas publicadas en cada <ul data-blog-lista>.
// En el inicio (data-limite="3") la sección se queda oculta si no hay entradas;
// en /blog se muestra un aviso. Todo el texto entra con textContent.
import { entradasPublicadas, ligera, fechaLarga } from './blog-firestore.js';

function tarjeta(e, nivel) {
  const li = document.createElement('li');
  li.className = 'entrada-tarjeta';
  const a = document.createElement('a');
  a.href = `/blog/${encodeURIComponent(e.slug)}`;

  if (e.portada) {
    const img = document.createElement('img');
    img.src = ligera(e.portada, 900);
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    a.appendChild(img);
  } else {
    // sin portada: un recuadro del mismo tamaño para que las tarjetas queden alineadas
    const vacio = document.createElement('span');
    vacio.className = 'entrada-tarjeta__sinfoto';
    a.appendChild(vacio);
  }
  if (e.categoria) {
    const cat = document.createElement('span');
    cat.className = 'tag';
    cat.textContent = e.categoria;
    a.appendChild(cat);
  }
  const h = document.createElement(`h${nivel}`);
  h.textContent = e.titulo;
  a.appendChild(h);
  if (e.resumen) {
    const p = document.createElement('p');
    p.textContent = e.resumen;
    a.appendChild(p);
  }
  const fecha = fechaLarga(e.fecha);
  if (fecha) {
    const t = document.createElement('time');
    t.className = 'caption';
    t.dateTime = e.fecha;
    t.textContent = fecha;
    a.appendChild(t);
  }
  li.appendChild(a);
  return li;
}

function aviso(lista, texto) {
  const li = document.createElement('li');
  li.className = 'entrada-aviso';
  li.textContent = texto;
  lista.replaceChildren(li);
}

async function llenar() {
  const listas = document.querySelectorAll('[data-blog-lista]');
  if (!listas.length) return;
  let entradas = null;
  try { entradas = await entradasPublicadas(); } catch { entradas = null; }

  listas.forEach(lista => {
    const seccion = lista.closest('[data-blog-inicio]');
    const limite = Number(lista.dataset.limite) || Infinity;
    const nivel = lista.dataset.nivel || '3';
    if (!entradas || !entradas.length) {
      if (seccion) return; // en el inicio queda la franja con el botón al blog
      aviso(lista, entradas ? 'Pronto habrá historias aquí.' : 'No pudimos cargar las entradas. Intenta de nuevo más tarde.');
      return;
    }
    lista.replaceChildren(...entradas.slice(0, limite).map(e => tarjeta(e, nivel)));
    if (seccion) lista.hidden = false;
  });
}

llenar();
