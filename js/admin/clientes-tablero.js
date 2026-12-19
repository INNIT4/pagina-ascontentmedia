// Clientes: vista por etapas (columnas). Cada tarjeta se abre o se mueve a otra etapa con su selector.
import { dinero, saldoDe } from './dinero.js';
import { fechaLarga } from './mensajes.js';

export const ESTADOS = { cotizando: 'Cotizando', apartado: 'Apartado', realizado: 'Realizado', entregado: 'Entregado', cancelado: 'Cancelado' };

const porFecha = (a, b) => (a.fecha || '9999').localeCompare(b.fecha || '9999');

function tarjeta(e, { abrir, mover }) {
  const li = document.createElement('li');
  li.className = 'tablero__tarjeta';
  const nombre = document.createElement('button');
  nombre.type = 'button';
  nombre.className = 'tablero__nombre';
  nombre.textContent = e.cliente || 'Sin nombre';
  nombre.addEventListener('click', () => abrir(e));
  const meta = document.createElement('p');
  meta.className = 'tablero__meta';
  const saldo = saldoDe(e);
  meta.textContent = [e.tipo, e.fecha ? fechaLarga(e.fecha) : 'Sin fecha'].join(' · ');
  if (saldo) {
    const s = document.createElement('span');
    s.className = 'tablero__saldo';
    s.textContent = `Debe ${dinero(saldo)}`;
    meta.append(document.createElement('br'), s);
  }
  const sel = document.createElement('select');
  sel.className = 'tablero__mover';
  sel.setAttribute('aria-label', `Mover a ${e.cliente || 'cliente'} a otra etapa`);
  Object.entries(ESTADOS).forEach(([v, t]) => sel.add(new Option(t, v, false, v === e.estado)));
  sel.addEventListener('change', () => mover(e, sel.value));
  li.append(nombre, meta, sel);
  return li;
}

export function pintarTablero(eventos, acciones) {
  const tablero = document.createElement('div');
  tablero.className = 'tablero';
  tablero.append(...Object.entries(ESTADOS).map(([estado, titulo]) => {
    const items = eventos.filter(e => (e.estado || 'cotizando') === estado).sort(porFecha);
    const col = document.createElement('section');
    col.className = `tablero__columna tablero__columna--${estado}`;
    const h = document.createElement('h2');
    h.className = 'tablero__titulo';
    const n = document.createElement('span');
    n.className = 'tablero__cuenta';
    n.textContent = items.length;
    h.append(titulo, n);
    const ul = document.createElement('ul');
    ul.className = 'tablero__lista';
    ul.append(...items.map(e => tarjeta(e, acciones)));
    if (items.length) col.append(h, ul);
    else {
      const vacia = document.createElement('p');
      vacia.className = 'tablero__vacia';
      vacia.textContent = 'Sin eventos';
      col.append(h, vacia);
    }
    return col;
  }));
  return tablero;
}
