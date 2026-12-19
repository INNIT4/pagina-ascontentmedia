// Lista de archivos ya subidos a una galería (con vista previa), para quitarlos uno por uno y ver cuáles marcó el cliente como favoritas.
import { ICONOS } from './iconos.js';
import { confirmar } from './dialogo.js';
import { iniciarExpiracion } from './galeria-expira.js';

const $ = id => document.getElementById(id);

// api(ruta, cuerpo): llamada autenticada a /api/galeria/*. alCambiar(total): se avisa cuando cambia la cantidad.
export async function mostrarArchivos(g, api, alCambiar, alExpirar) {
  const ul = $('galeriaArchivos');
  ul.replaceChildren();
  $('galeriaTotal').textContent = 'Cargando…';
  let datos;
  try { datos = await api('ver', { id: g.id }); }
  catch (e) { $('galeriaTotal').textContent = 'No se pudieron cargar los archivos: ' + e.message; return; }
  const favoritas = new Set(datos.favoritos || []);
  iniciarExpiracion(g, api, datos.expira || '', alExpirar);
  const st = datos.estadisticas || {};
  const vez = n => `${n} ${n === 1 ? 'vez' : 'veces'}`;
  $('galeriaStats').hidden = false;
  $('galeriaStats').textContent = st.visitas
    ? `Abierta ${vez(st.visitas)} · ${st.descargas || 0} descarga${st.descargas === 1 ? '' : 's'} · última visita: ${new Date(st.ultima).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}`
    : 'Tu cliente todavía no ha abierto la galería.';
  let soloFavoritas = false;
  const solo = $('galeriaFavsSolo');
  solo.setAttribute('aria-pressed', 'false');
  solo.onclick = () => { soloFavoritas = !soloFavoritas; solo.setAttribute('aria-pressed', soloFavoritas); pintar(); };
  $('galeriaFavsCopiar').onclick = async () => {
    const boton = $('galeriaFavsCopiar');
    try { await navigator.clipboard.writeText([...favoritas].join('\n')); boton.textContent = 'Copiado'; setTimeout(() => { boton.textContent = 'Copiar lista'; }, 1800); }
    catch { $('galeriaError').textContent = 'No se pudo copiar la lista.'; }
  };
  const pintar = () => {
    for (const n of [...favoritas]) if (!datos.archivos.some(a => a.nombre === n)) favoritas.delete(n);
    if (!favoritas.size) soloFavoritas = false;
    $('galeriaFavsBarra').hidden = !favoritas.size;
    $('galeriaFavsTexto').textContent = `♥ ${favoritas.size} favorita${favoritas.size === 1 ? '' : 's'} del cliente`;
    solo.setAttribute('aria-pressed', soloFavoritas);
    ul.replaceChildren(...datos.archivos.filter(a => !soloFavoritas || favoritas.has(a.nombre)).map(a => tarjeta(a, quitar, favoritas.has(a.nombre))));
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

function tarjeta(a, quitar, esFavorita) {
  const li = document.createElement('li');
  li.className = 'foto';
  const marco = document.createElement('div');
  marco.className = 'foto__marco';
  const esVideo = a.tipo === 'video';
  const icono = () => marco.insertAdjacentHTML('beforeend', `<div class="foto__play"><span>${esVideo ? ICONOS.play : ICONOS.foto}</span></div>`);
  if (a.miniatura) {
    const img = document.createElement('img');
    img.src = a.miniatura; img.alt = a.nombre; img.loading = 'lazy';
    img.addEventListener('error', () => { img.remove(); if (!esVideo) icono(); }); // video sin vista previa (el navegador no pudo leerlo al subirlo)
    marco.appendChild(img);
    if (esVideo) icono();
  } else icono();
  if (esFavorita) marco.insertAdjacentHTML('beforeend', '<span class="foto__corazon" title="Favorita del cliente"><svg viewBox="0 0 24 24" aria-label="Favorita del cliente"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></span>');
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
