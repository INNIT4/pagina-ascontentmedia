// Solicitudes del formulario de contacto (solicitudes/<id>): se muestran arriba de la lista de Clientes
// para convertirlas en evento con un clic o descartarlas.
import { db } from '../firebase-config.js';
import { collection, getDocs, doc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { confirmar } from './dialogo.js';
import { fechaLarga } from './mensajes.js';

export const borrarSolicitud = id => deleteDoc(doc(db, 'solicitudes', id));

// Notas del evento con lo que el formulario trae y el evento no tiene campo propio
export const notasDe = s => [
  s.ciudad && `Ciudad: ${s.ciudad}`, s.invitados && `Invitados: ${s.invitados}`, s.origen,
  s.via && `Prefiere que lo contacten por ${s.via}.`, s.mensaje && `Mensaje: ${s.mensaje}`,
  `Llegó por el formulario el ${new Date(s.creada).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}.`,
].filter(Boolean).join('\n');

// alCrear(solicitud): abre el formulario de evento con sus datos
export async function pintarSolicitudes(caja, alCrear) {
  let lista;
  try {
    const snap = await getDocs(collection(db, 'solicitudes'));
    lista = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.creada || '').localeCompare(a.creada || ''));
  } catch (e) { console.error('Error al cargar solicitudes:', e); caja.replaceChildren(); return; }
  if (!lista.length) return caja.replaceChildren();
  const h = document.createElement('h2');
  h.className = 'bloque-titulo';
  h.textContent = `Solicitudes del formulario (${lista.length})`;
  const ul = document.createElement('ul');
  ul.className = 'blog-lista';
  ul.append(...lista.map(s => {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const t = document.createElement('p');
    t.className = 'blog-lista__titulo';
    t.textContent = s.nombre || 'Sin nombre';
    const m = document.createElement('p');
    m.className = 'blog-lista__meta';
    m.textContent = [s.tipo, s.fecha ? fechaLarga(s.fecha) : 'Sin fecha', s.telefono || 'Sin teléfono',
      `Recibida el ${new Date(s.creada).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}`].join(' · ');
    info.append(t, m);
    const botones = document.createElement('div');
    botones.className = 'mensajes';
    const crear = document.createElement('button');
    crear.type = 'button'; crear.className = 'btn-ghost-sm'; crear.textContent = 'Crear evento';
    crear.addEventListener('click', () => alCrear(s));
    const quitar = document.createElement('button');
    quitar.type = 'button'; quitar.className = 'btn-ghost-sm'; quitar.textContent = 'Descartar';
    quitar.addEventListener('click', async () => {
      if (!(await confirmar({ titulo: '¿Descartar esta solicitud?', texto: `Se borra la solicitud de ${s.nombre || 'esta persona'}. No se puede deshacer.`, boton: 'Descartar' }))) return;
      try { await borrarSolicitud(s.id); pintarSolicitudes(caja, alCrear); }
      catch (e) { console.error(e); m.textContent = 'No se pudo descartar. Intenta otra vez.'; }
    });
    botones.append(crear, quitar);
    li.append(info, botones);
    return li;
  }));
  caja.replaceChildren(h, ul);
}
