// Clientes y eventos: lista, formulario, cuestionario del cliente y mensajes de WhatsApp.
// eventos/<id> es privado (cliente, teléfono, precios). cuestionarios/<id> lo abre el cliente con su enlace.
// Al guardar, la fecha del evento queda apartada en disponibilidad/<AAAA-MM> (la misma que usa la sección Fechas).
import { db } from '../firebase-config.js';
import {
  collection, getDocs, doc, getDoc, setDoc, deleteDoc, arrayUnion, arrayRemove
} from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { confirmar } from './dialogo.js';
import { dinero, saldoDe } from './dinero.js';
import { ESTADOS, pintarTablero } from './clientes-tablero.js';
import { pintarContrato, iniciarPlantilla } from './contrato.js';
import { pintarCotizacion } from './cotizacion.js';
import { pintarSolicitudes, borrarSolicitud, notasDe } from './solicitudes.js';
import { MENSAJES, SITIO, fechaLarga, urlWhatsApp, numeroWhatsApp } from './mensajes.js';
import { TIPOS, preguntasDe, CAMPOS_FACTURA } from '../cuestionario-preguntas.js';

const $ = id => document.getElementById(id);
const lista = $('clientesLista'), contador = $('clientesCount'), form = $('clientesForm'), error = $('clientesError');
const guardarBtn = $('clientesGuardar'), borrarBtn = $('clientesBorrar');
const c = {
  cliente: $('cCliente'), telefono: $('cTelefono'), tipo: $('cTipo'), fecha: $('cFecha'), lugar: $('cLugar'),
  horario: $('cHorario'), paquete: $('cPaquete'), estado: $('cEstado'), precio: $('cPrecio'),
  anticipo: $('cAnticipo'), galeria: $('cGaleria'), notas: $('cNotas'),
};
let vista = 'lista'; // 'lista' (próximos y anteriores) o 'etapas' (columnas)

let eventos = [];
let editando = null; // el evento que se edita; null si es nuevo
let idNuevo = '';    // id del evento nuevo (largo, no se adivina: es el del enlace del cuestionario)
let deSolicitud = null; // id de la solicitud del formulario con la que se está creando el evento

TIPOS.forEach(t => c.tipo.add(new Option(t, t)));

const hoy = () => new Date().toLocaleDateString('en-CA');
const nuevoId = () => crypto.randomUUID().replaceAll('-', '');
const mes = f => f.slice(0, 7);

/* ---------- Lista ---------- */
export async function abrirClientes() {
  form.hidden = true;
  lista.hidden = false;
  $('contratoPlantilla').hidden = false;
  $('clientesSolicitudes').hidden = false;
  $('clientesNuevo').hidden = false;
  pintarSolicitudes($('clientesSolicitudes'), desdeSolicitud);
  contador.textContent = 'Cargando…';
  lista.replaceChildren();
  try {
    const snap = await getDocs(collection(db, 'eventos'));
    eventos = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    pintarLista();
  } catch (e) {
    console.error('Error al cargar los clientes:', e);
    contador.textContent = 'No se pudo cargar. Revisa tu conexión y recarga la página.';
  }
}

function pintarLista() {
  const ahora = hoy();
  const proximos = eventos.filter(e => e.estado !== 'cancelado' && (!e.fecha || e.fecha >= ahora))
    .sort((a, b) => (a.fecha || '9999').localeCompare(b.fecha || '9999'));
  const anteriores = eventos.filter(e => !proximos.includes(e)).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  const conSaldo = eventos.filter(e => saldoDe(e) > 0);
  const debe = conSaldo.reduce((s, e) => s + saldoDe(e), 0);
  contador.textContent = eventos.length
    ? `${eventos.length} evento${eventos.length !== 1 ? 's' : ''}${conSaldo.length ? ` · ${dinero(debe)} por cobrar` : ''}`
    : 'Todavía no hay eventos.';

  if (!eventos.length) {
    const p = document.createElement('p');
    p.className = 'blog-lista__vacia';
    p.textContent = 'Aún no hay eventos. Usa "Nuevo evento" cuando un cliente aparte su fecha.';
    return lista.replaceChildren(p);
  }
  if (vista === 'etapas') return lista.replaceChildren(pintarTablero(eventos, { abrir: abrirForm, mover: moverEtapa }));
  lista.replaceChildren(...[['Próximos', proximos], ['Anteriores y cancelados', anteriores]]
    .filter(([, l]) => l.length).map(([titulo, l]) => {
      const bloque = document.createElement('section');
      const h = document.createElement('h2');
      h.className = 'bloque-titulo';
      h.textContent = titulo;
      const ul = document.createElement('ul');
      ul.className = 'blog-lista';
      ul.append(...l.map(fila));
      bloque.append(h, ul);
      return bloque;
    }));
}

function fila(e) {
  const li = document.createElement('li');
  const info = document.createElement('div');
  const titulo = document.createElement('p');
  titulo.className = 'blog-lista__titulo';
  titulo.textContent = e.cliente || 'Sin nombre';
  const meta = document.createElement('p');
  meta.className = 'blog-lista__meta';
  const saldo = saldoDe(e);
  meta.textContent = [e.tipo, e.fecha ? fechaLarga(e.fecha) : 'Sin fecha', ESTADOS[e.estado] || '', saldo ? `Debe ${dinero(saldo)}` : ''].filter(Boolean).join(' · ');
  info.append(titulo, meta);
  const editar = document.createElement('button');
  editar.type = 'button';
  editar.className = 'btn-ghost-sm';
  editar.textContent = 'Abrir';
  editar.addEventListener('click', () => abrirForm(e));
  li.append(info, editar);
  return li;
}

/* ---------- Formulario ---------- */
function abrirForm(e = null) {
  editando = e;
  deSolicitud = null;
  idNuevo = e ? '' : nuevoId();
  $('clientesFormTitulo').textContent = e ? 'Evento de ' + (e.cliente || 'cliente') : 'Nuevo evento';
  c.cliente.value = e?.cliente || '';
  c.telefono.value = e?.telefono || '';
  c.tipo.value = e?.tipo || TIPOS[0];
  c.fecha.value = e?.fecha || '';
  c.lugar.value = e?.lugar || '';
  c.horario.value = e?.horario || '';
  c.paquete.value = e?.paquete || '';
  c.estado.value = e?.estado || 'cotizando';
  c.precio.value = e?.precio ?? '';
  c.anticipo.value = e?.anticipo ?? '';
  c.galeria.value = e?.galeria || '';
  c.notas.value = e?.notas || '';
  error.textContent = '';
  Object.values(c).forEach(x => x.removeAttribute('aria-invalid'));
  borrarBtn.hidden = !e;
  $('cCuestionario').hidden = !e;
  $('cMensajes').hidden = false;
  pintarSaldo();
  pintarMensajes();
  $('cContrato').hidden = !e;
  $('cCotizacion').hidden = !e;
  if (e) { pintarCuestionario(e); pintarContrato(e); pintarCotizacion(e, aplicarCotizacion); }
  lista.hidden = true;
  $('contratoPlantilla').hidden = true;
  $('clientesSolicitudes').hidden = true;
  $('clientesNuevo').hidden = true;
  form.hidden = false;
  c.cliente.focus();
}

// Evento nuevo con los datos de una solicitud del formulario; al guardarlo, la solicitud se borra
function desdeSolicitud(s) {
  abrirForm();
  deSolicitud = s.id;
  c.cliente.value = s.nombre || '';
  c.telefono.value = s.telefono || '';
  if (TIPOS.includes(s.tipo)) c.tipo.value = s.tipo;
  c.fecha.value = /^\d{4}-\d{2}-\d{2}$/.test(s.fecha || '') ? s.fecha : '';
  c.lugar.value = s.lugar || '';
  c.horario.value = s.horario || '';
  c.notas.value = notasDe(s);
  pintarMensajes();
}

// Lo que hay escrito en el formulario ahora mismo
function datos() {
  const num = x => (x.value === '' ? '' : Math.max(0, Number(x.value) || 0));
  const e = {
    cliente: c.cliente.value.trim(), telefono: c.telefono.value.trim(), tipo: c.tipo.value, fecha: c.fecha.value,
    lugar: c.lugar.value.trim(), horario: c.horario.value.trim(), paquete: c.paquete.value.trim(),
    estado: c.estado.value, precio: num(c.precio), anticipo: num(c.anticipo),
    galeria: c.galeria.value.trim(), notas: c.notas.value.trim(),
  };
  return e;
}

function pintarSaldo() {
  const e = datos();
  const saldo = saldoDe(e);
  $('cSaldo').textContent = e.precio === '' ? '' : saldo ? `Falta por pagar: ${dinero(saldo)}` : 'Pagado por completo.';
}

function pintarMensajes() {
  const e = { ...datos(), id: editando?.id || '' };
  e.saldo = saldoDe(e);
  $('cMensajesBotones').replaceChildren(...MENSAJES.map(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-ghost-sm';
    b.textContent = m.titulo;
    const ok = m.disponible(e);
    b.disabled = !ok;
    if (!ok) b.title = m.ayudaNo || (m.id === 'cuestionario' ? 'Guarda el evento primero' : '');
    b.addEventListener('click', () => {
      if (numeroWhatsApp(e.telefono).length < 12) { error.textContent = 'Escribe el WhatsApp del cliente (10 números) para mandarle el mensaje.'; c.telefono.focus(); return; }
      error.textContent = '';
      window.open(urlWhatsApp(e.telefono, m.texto(e)), '_blank', 'noopener');
    });
    return b;
  }));
}

async function pintarCuestionario(e) {
  const enlace = `${SITIO}/cuestionario?c=${e.id}`;
  $('cEnlace').value = enlace;
  $('cCopiar').textContent = 'Copiar enlace';
  const estado = $('cCuestionarioEstado'), caja = $('cRespuestas');
  estado.textContent = 'Revisando si ya contestó…';
  caja.replaceChildren();
  try {
    const snap = await getDoc(doc(db, 'cuestionarios', e.id));
    const d = snap.exists() ? snap.data() : null;
    if (!d) { estado.textContent = 'Este evento todavía no tiene cuestionario. Guárdalo otra vez para crearlo.'; return; }
    if (!d.enviado) { estado.textContent = 'Aún no lo contesta. Mándale el enlace con el botón de abajo.'; return; }
    estado.textContent = `Respondido el ${new Date(d.enviado).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
    const par = (t, v) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = t; dd.textContent = v; return [dt, dd]; };
    const resp = d.respuestas || {};
    const items = preguntasDe(e.tipo).filter(p => resp[p.id]).flatMap(p => par(p.texto, resp[p.id]));
    const f = d.factura || {};
    const fact = CAMPOS_FACTURA.filter(x => f[x.id]).flatMap(x => par('Factura · ' + x.texto, f[x.id]));
    caja.replaceChildren(...items, ...fact);
  } catch (err) {
    console.error('Error al leer el cuestionario:', err);
    estado.textContent = 'No se pudo leer el cuestionario.';
  }
}

// La fecha de un evento (que no esté cancelado) cuenta como apartada
const fechaApartada = e => (e && e.estado !== 'cancelado' && e.fecha ? e.fecha : '');

async function sincronizarFecha(nueva, vieja, id) {
  if (vieja && vieja !== nueva && !eventos.some(e => e.id !== id && fechaApartada(e) === vieja)) {
    await setDoc(doc(db, 'disponibilidad', mes(vieja)), { fechas: arrayRemove(vieja) }, { merge: true });
  }
  if (nueva) await setDoc(doc(db, 'disponibilidad', mes(nueva)), { fechas: arrayUnion(nueva) }, { merge: true });
}

// La cotización aceptada pasa al formulario del evento (paquete y precio); Ana Sofía pulsa Guardar
function aplicarCotizacion(paquete, total) {
  c.paquete.value = paquete;
  c.precio.value = total;
  pintarSaldo();
  pintarMensajes();
}

// Cambia solo la etapa desde el tablero; si pasa a/de Cancelado, la fecha se libera/aparta
async function moverEtapa(e, estado) {
  const antes = e.estado;
  const nuevo = { ...e, estado };
  try {
    await setDoc(doc(db, 'eventos', e.id), { estado }, { merge: true });
    e.estado = estado;
    await sincronizarFecha(fechaApartada(nuevo), fechaApartada({ ...e, estado: antes }), e.id);
  } catch (err) {
    console.error('Error al mover de etapa:', err);
    e.estado = antes;
    pintarLista();
    contador.textContent = 'No se pudo cambiar la etapa. Revisa tu conexión.';
    return;
  }
  pintarLista();
}

document.querySelectorAll('[data-vista]').forEach(b => b.addEventListener('click', () => {
  vista = b.dataset.vista;
  document.querySelectorAll('[data-vista]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  pintarLista();
}));

form.addEventListener('input', () => { pintarSaldo(); pintarMensajes(); });

form.addEventListener('submit', async ev => {
  ev.preventDefault();
  error.textContent = '';
  const e = datos();
  if (!e.cliente) { c.cliente.setAttribute('aria-invalid', 'true'); error.textContent = 'Escribe el nombre del cliente.'; c.cliente.focus(); return; }
  if (e.galeria && !/^https?:\/\//i.test(e.galeria)) { c.galeria.setAttribute('aria-invalid', 'true'); error.textContent = 'El enlace de la galería debe empezar con https://'; c.galeria.focus(); return; }
  const id = editando?.id || idNuevo;
  guardarBtn.disabled = true;
  guardarBtn.textContent = 'Guardando…';
  try {
    await setDoc(doc(db, 'eventos', id), { ...e, creado: editando?.creado || new Date().toISOString() });
    if (editando) await setDoc(doc(db, 'cuestionarios', id), { tipo: e.tipo, nombre: e.cliente.split(/\s+/)[0] }, { merge: true });
    else await setDoc(doc(db, 'cuestionarios', id), { tipo: e.tipo, nombre: e.cliente.split(/\s+/)[0], creado: new Date().toISOString() });
    await sincronizarFecha(fechaApartada(e), fechaApartada(editando), id);
    if (deSolicitud) await borrarSolicitud(deSolicitud).catch(err => console.error('No se pudo borrar la solicitud:', err));
    abrirClientes();
  } catch (err) {
    console.error('Error al guardar el evento:', err);
    error.textContent = 'No se pudo guardar. Revisa tu conexión e intenta otra vez.';
  } finally {
    guardarBtn.disabled = false;
    guardarBtn.textContent = 'Guardar';
  }
});

iniciarPlantilla();
$('clientesNuevo').addEventListener('click', () => abrirForm());
$('clientesCancelar').addEventListener('click', abrirClientes);

$('cotCopiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('cotEnlace').value); $('cotCopiar').textContent = 'Copiado'; }
  catch { $('cotEnlace').select(); }
});

$('cContratoCopiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('cContratoEnlace').value); $('cContratoCopiar').textContent = 'Copiado'; }
  catch { $('cContratoEnlace').select(); }
});

$('cCopiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('cEnlace').value); $('cCopiar').textContent = 'Copiado'; }
  catch { $('cEnlace').select(); }
});

borrarBtn.addEventListener('click', async () => {
  if (!editando || !(await confirmar({ titulo: '¿Borrar este evento?', texto: 'Se borran también sus respuestas del cuestionario. Esta acción no se puede deshacer.', boton: 'Borrar evento' }))) return;
  try {
    await deleteDoc(doc(db, 'eventos', editando.id));
    await deleteDoc(doc(db, 'cuestionarios', editando.id));
    await sincronizarFecha('', fechaApartada(editando), editando.id);
    abrirClientes();
  } catch (err) {
    console.error('Error al borrar el evento:', err);
    error.textContent = 'No se pudo borrar. Intenta otra vez.';
  }
});
