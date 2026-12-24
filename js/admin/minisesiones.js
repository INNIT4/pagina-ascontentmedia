// Mini sesiones: jornadas (minisesiones/<id>) con horarios que el cliente aparta solo en /mini-sesiones.
import { db } from '../firebase-config.js';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { confirmar } from './dialogo.js';
import { dinero } from './dinero.js';
import { fechaLarga } from './mensajes.js';
import { armarHorarios, horaBonita, leerReservas, liberar, pintarHorarios } from './minisesiones-horarios.js';

const $ = id => document.getElementById(id);
const lista = $('minisLista'), form = $('minisForm'), error = $('minisError'), contador = $('minisCount');
const f = { titulo: $('mTitulo'), fecha: $('mFecha'), lugar: $('mLugar'), precio: $('mPrecio'), cada: $('mCada'), inicio: $('mInicio'), fin: $('mFin'), detalles: $('mDetalles'), abierta: $('mAbierta') };
let jornadas = [], editando = null;

export async function abrirMinisesiones() {
  form.hidden = true; lista.hidden = false; $('minisNueva').hidden = false;
  contador.textContent = 'Cargando…';
  try {
    const snap = await getDocs(collection(db, 'minisesiones'));
    jornadas = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  } catch (e) { console.error(e); contador.textContent = 'No se pudo cargar. Revisa tu conexión y recarga la página.'; return; }
  contador.textContent = jornadas.length ? `${jornadas.length} jornada${jornadas.length === 1 ? '' : 's'}` : 'Todavía no hay jornadas.';
  if (!jornadas.length) {
    const li = document.createElement('li');
    li.className = 'blog-lista__vacia';
    li.textContent = 'Crea una jornada (por ejemplo, "Mini sesiones navideñas") con su día y horarios. Tus clientes apartan su horario en la página de mini sesiones.';
    return lista.replaceChildren(li);
  }
  const hoy = new Date().toLocaleDateString('en-CA');
  lista.replaceChildren(...jornadas.map(j => {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const t = document.createElement('p'); t.className = 'blog-lista__titulo'; t.textContent = j.titulo;
    const m = document.createElement('p'); m.className = 'blog-lista__meta';
    const estado = j.fecha < hoy ? 'Ya pasó' : j.abierta ? 'Abierta' : 'Cerrada';
    m.textContent = [fechaLarga(j.fecha), `${j.horarios.length} horarios`, j.precio ? dinero(j.precio) : '', estado].filter(Boolean).join(' · ');
    info.append(t, m);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn-ghost-sm'; b.textContent = 'Abrir';
    b.addEventListener('click', () => abrirForm(j));
    li.append(info, b);
    return li;
  }));
}

function ayudaHorarios() {
  const h = armarHorarios(f.inicio.value, f.fin.value, Number(f.cada.value));
  $('mHorariosAyuda').textContent = h.length
    ? `${h.length} horarios, de ${horaBonita(h[0])} a ${horaBonita(h[h.length - 1])}`
    : 'Con esas horas no cabe ninguna sesión. Revisa la primera sesión y la hora en que terminas.';
}

function abrirForm(j = null) {
  editando = j;
  $('minisFormTitulo').textContent = j ? j.titulo : 'Nueva jornada';
  f.titulo.value = j?.titulo || ''; f.fecha.value = j?.fecha || ''; f.lugar.value = j?.lugar || '';
  f.precio.value = j?.precio ?? ''; f.cada.value = String(j?.cada || 20); f.inicio.value = j?.inicio || '10:00';
  f.fin.value = j?.fin || '13:00'; f.detalles.value = j?.detalles || ''; f.abierta.checked = j ? j.abierta : true;
  error.textContent = '';
  $('minisBorrar').hidden = !j;
  $('minisReservasBloque').hidden = !j;
  if (j) pintarHorarios(j);
  ayudaHorarios();
  lista.hidden = true; $('minisNueva').hidden = true; form.hidden = false;
  f.titulo.focus();
}

[f.inicio, f.fin, f.cada].forEach(x => x.addEventListener('input', ayudaHorarios));

form.addEventListener('submit', async ev => {
  ev.preventDefault();
  error.textContent = '';
  const datos = {
    titulo: f.titulo.value.trim(), fecha: f.fecha.value, lugar: f.lugar.value.trim(),
    precio: f.precio.value === '' ? '' : Math.max(0, Math.round(Number(f.precio.value) || 0)),
    cada: Number(f.cada.value), inicio: f.inicio.value, fin: f.fin.value, detalles: f.detalles.value.trim(), abierta: f.abierta.checked,
  };
  datos.horarios = armarHorarios(datos.inicio, datos.fin, datos.cada);
  if (!datos.titulo) { error.textContent = 'Escribe el nombre de la jornada.'; return f.titulo.focus(); }
  if (!datos.fecha) { error.textContent = 'Elige el día.'; return f.fecha.focus(); }
  if (!datos.horarios.length) { error.textContent = 'Con esas horas no cabe ninguna sesión.'; return f.inicio.focus(); }
  const id = editando?.id || crypto.randomUUID().replaceAll('-', '').slice(0, 20);
  $('minisGuardar').disabled = true;
  try {
    if (editando) { // no dejar fuera un horario que alguien ya apartó
      const apartados = [...(await leerReservas(id)).keys()].filter(h => !datos.horarios.includes(h));
      if (apartados.length) { error.textContent = `Con esos horarios quedarían fuera reservas (${apartados.map(horaBonita).join(', ')}). Cancélalas primero o ajusta las horas.`; return; }
    }
    await setDoc(doc(db, 'minisesiones', id), { ...datos, creada: editando?.creada || new Date().toISOString() });
    abrirMinisesiones();
  } catch (e) { console.error(e); error.textContent = 'No se pudo guardar. Revisa tu conexión.'; }
  finally { $('minisGuardar').disabled = false; }
});

$('minisNueva').addEventListener('click', () => abrirForm());
$('minisCancelar').addEventListener('click', abrirMinisesiones);
$('minisBorrar').addEventListener('click', async () => {
  const j = editando;
  if (!j || !(await confirmar({ titulo: `¿Borrar "${j.titulo}"?`, texto: 'Se borran la jornada y todas sus reservas. No se puede deshacer.', boton: 'Borrar jornada' }))) return;
  try {
    for (const h of (await leerReservas(j.id)).keys()) await liberar(j.id, h);
    const ocupados = await getDocs(collection(db, 'minisesiones', j.id, 'ocupados')); // por si quedó alguno suelto
    for (const d of ocupados.docs) await deleteDoc(d.ref);
    await deleteDoc(doc(db, 'minisesiones', j.id));
    abrirMinisesiones();
  } catch (e) { console.error(e); error.textContent = 'No se pudo borrar. Intenta otra vez.'; }
});
