// Horarios de una jornada de mini sesiones: armarlos, escribirlos bonito y ver quién apartó cada uno.
import { db } from '../firebase-config.js';
import { collection, getDocs, doc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { confirmar } from './dialogo.js';
import { urlWhatsApp, fechaLarga } from './mensajes.js';

const $ = id => document.getElementById(id);

// '10:00' a '13:00' cada 20 min → ['1000', '1020', …, '1240'] (cada sesión termina a más tardar a la hora de fin)
export function armarHorarios(inicio, fin, cada) {
  const min = t => { const [h, m] = (t || '').split(':').map(Number); return h * 60 + m; };
  const lista = [];
  for (let t = min(inicio); t + cada <= min(fin); t += cada) lista.push(String(Math.floor(t / 60)).padStart(2, '0') + String(t % 60).padStart(2, '0'));
  return lista;
}

export const horaBonita = h => new Date(`2000-01-01T${h.slice(0, 2)}:${h.slice(2)}:00`).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });

export async function leerReservas(id) {
  const snap = await getDocs(collection(db, 'minisesiones', id, 'reservas'));
  return new Map(snap.docs.map(d => [d.id, d.data()]));
}

// Libera un horario: borra la reserva y la marca de ocupado
export async function liberar(id, h) {
  await deleteDoc(doc(db, 'minisesiones', id, 'reservas', h));
  await deleteDoc(doc(db, 'minisesiones', id, 'ocupados', h));
}

// Lista de horarios con su reserva. j = { id, titulo, fecha, lugar, horarios }
export async function pintarHorarios(j) {
  const ul = $('minisHorarios'), resumen = $('minisResumen');
  resumen.textContent = 'Cargando…';
  let reservas;
  try { reservas = await leerReservas(j.id); }
  catch (e) { console.error(e); resumen.textContent = 'No se pudieron cargar las reservas.'; return; }
  resumen.textContent = `${reservas.size} de ${j.horarios.length} horarios apartados.`;
  ul.replaceChildren(...j.horarios.map(h => {
    const li = document.createElement('li');
    li.className = 'minis-horario';
    const hora = document.createElement('strong');
    hora.textContent = horaBonita(h);
    const quien = document.createElement('span');
    const r = reservas.get(h);
    li.append(hora, quien);
    if (!r) { quien.textContent = 'Libre'; quien.className = 'minis-horario__libre'; return li; }
    quien.textContent = `${r.nombre} · ${r.telefono}`;
    const wa = document.createElement('a');
    wa.className = 'btn-ghost-sm'; wa.target = '_blank'; wa.rel = 'noopener'; wa.textContent = 'Confirmar por WhatsApp';
    wa.href = urlWhatsApp(r.telefono, `Hola ${r.nombre.split(/\s+/)[0]}, te confirmo tu lugar en "${j.titulo}" el ${fechaLarga(j.fecha)} a las ${horaBonita(h)}${j.lugar ? ' en ' + j.lugar : ''}, ¡te espero!`);
    const quitar = document.createElement('button');
    quitar.type = 'button'; quitar.className = 'btn-ghost-sm'; quitar.textContent = 'Cancelar reserva';
    quitar.addEventListener('click', async () => {
      if (!(await confirmar({ titulo: '¿Cancelar esta reserva?', texto: `El horario de las ${horaBonita(h)} queda libre otra vez para que alguien más lo aparte.`, boton: 'Cancelar reserva' }))) return;
      try { await liberar(j.id, h); pintarHorarios(j); }
      catch (e) { console.error(e); resumen.textContent = 'No se pudo cancelar. Intenta otra vez.'; }
    });
    li.append(wa, quitar);
    return li;
  }));
}
