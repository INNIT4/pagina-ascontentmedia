// Lista de archivos ya subidos a una galería (con vista previa), para quitarlos uno por uno.
import { ICONOS } from './iconos.js';
import { confirmar } from './dialogo.js';

const $ = id => document.getElementById(id);

// api(ruta, cuerpo): llamada autenticada a /api/galeria/*. alCambiar(total): se avisa cuando cambia la cantidad.
export async function mostrarArchivos(g, api, alCambiar) {
  const ul = $('galeriaArchivos');
  ul.replaceChildren();
  $('galeriaTotal').textContent = 'Cargando…';
  let datos;
  try { datos = await api('ver', { id: g.id }); }
  catch (e) { $('galeriaTotal').textContent = 'No se pudieron cargar los archivos: ' + e.message; return; }
  const pintar = () => {
    ul.replaceChildren(...datos.archivos.map(a => tarjeta(a, quitar)));
    $('galeriaTotal').textContent = datos.archivos.length
      ? `${datos.archivos.length} archivo${datos.archivos.length === 1 ? '' : 's'} subido${datos.archivos.length === 1 ? '' : 's'}`
      : 'Todavía no hay archivos. Sube las fotos y videos del evento.';
  };
  async function quitar(a) {
    if (!(await confirmar({ titulo: '¿Quitar este archivo?', texto: `"${a.nombre}" dejará de verse en la galería del cliente y se borra de Backblaze.`, boton: 'Quitar' }))) return;
    try {
      const { total } = await api('borrar', { id: g.id, nombres: [a.nombre] });
      datos.archivos = datos.archivos.filter(x => x.nombre !== a.nombre);
      pintar();
      alCambiar(total);
    } catch (e) { $('galeriaError').textContent = 'No se pudo quitar: ' + e.message; }
  }
  pintar();
  if (datos.archivos.length !== (g.total || 0)) alCambiar(datos.archivos.length);
}

function tarjeta(a, quitar) {
  const li = document.createElement('li');
  li.className = 'foto';
  const marco = document.createElement('div');
  marco.className = 'foto__marco';
  if (a.miniatura) {
    const img = document.createElement('img');
    img.src = a.miniatura; img.alt = a.nombre; img.loading = 'lazy';
    marco.appendChild(img);
  } else marco.insertAdjacentHTML('beforeend', `<div class="foto__play"><span>${a.tipo === 'video' ? ICONOS.play : ICONOS.foto}</span></div>`);
  const pie = document.createElement('div');
  pie.className = 'foto__pie';
  const desc = document.createElement('p');
  desc.className = 'foto__desc';
  desc.textContent = (a.tipo === 'video' ? 'Video: ' : '') + a.nombre;
  const botones = document.createElement('div');
  botones.className = 'foto__botones';
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'foto__boton foto__boton--borrar'; b.innerHTML = ICONOS.basura;
  b.setAttribute('aria-label', 'Quitar ' + a.nombre); b.title = 'Quitar';
  b.addEventListener('click', () => quitar(a));
  botones.appendChild(b);
  pie.append(desc, botones);
  li.append(marco, pie);
  return li;
}
