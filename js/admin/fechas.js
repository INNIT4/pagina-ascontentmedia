// Fechas apartadas: un calendario donde Ana Sofía marca los días que ya tiene ocupados.
// Se guardan en disponibilidad/<AAAA-MM> como { fechas: ['AAAA-MM-DD', ...] }.
// El formulario de contacto (js/contacto.js) lee el mes elegido y avisa si ese día ya está apartado.
import { db } from '../firebase-config.js';
import {
  collection, getDocs, doc, setDoc, arrayUnion, arrayRemove
} from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';

const $ = id => document.getElementById(id);
const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const dos = n => String(n).padStart(2, '0');
const clave = (a, m, d) => `${a}-${dos(m + 1)}-${dos(d)}`;
const hoy = () => new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD en la hora local
const legible = f => new Date(f + 'T12:00:00').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

let apartadas = new Set();
let vista = new Date(); // mes que se ve
vista.setDate(1);

export async function abrirFechas() {
  $('fechasEstado').textContent = 'Cargando…';
  $('fechasError').textContent = '';
  try {
    const snap = await getDocs(collection(db, 'disponibilidad'));
    apartadas = new Set(snap.docs.flatMap(d => d.data().fechas || []));
    $('fechasEstado').textContent = '';
  } catch (e) {
    console.error('Error al cargar las fechas:', e);
    $('fechasEstado').textContent = 'No se pudieron cargar las fechas. Revisa tu conexión y recarga la página.';
  }
  pintar();
}

function pintar() {
  const a = vista.getFullYear(), m = vista.getMonth();
  const nombre = vista.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
  $('fechasMes').textContent = nombre.charAt(0).toUpperCase() + nombre.slice(1);
  const actual = new Date(); actual.setDate(1);
  $('fechasAntes').disabled = a === actual.getFullYear() && m === actual.getMonth();

  const celdas = DIAS.map(d => {
    const s = document.createElement('span');
    s.className = 'cal__dia-semana';
    s.textContent = d;
    s.setAttribute('aria-hidden', 'true');
    return s;
  });
  const hueco = (new Date(a, m, 1).getDay() + 6) % 7; // el calendario empieza en lunes
  for (let i = 0; i < hueco; i++) celdas.push(document.createElement('span'));
  const total = new Date(a, m + 1, 0).getDate();
  const ahora = hoy();
  for (let d = 1; d <= total; d++) {
    const f = clave(a, m, d);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cal__dia';
    b.textContent = d;
    b.dataset.fecha = f;
    b.setAttribute('aria-pressed', String(apartadas.has(f)));
    b.setAttribute('aria-label', `${legible(f)}${apartadas.has(f) ? ', apartada' : ''}`);
    if (f < ahora) b.disabled = true;
    if (f === ahora) b.classList.add('cal__dia--hoy');
    celdas.push(b);
  }
  $('fechasCal').replaceChildren(...celdas);
  pintarLista();
}

function pintarLista() {
  const ahora = hoy();
  const proximas = [...apartadas].filter(f => f >= ahora).sort();
  $('fechasCuantas').textContent = proximas.length
    ? `${proximas.length} ${proximas.length === 1 ? 'fecha apartada' : 'fechas apartadas'} de hoy en adelante`
    : 'No tienes fechas apartadas de hoy en adelante.';
  $('fechasLista').replaceChildren(...proximas.map(f => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fechas-lista__ir';
    b.textContent = legible(f);
    b.addEventListener('click', () => {
      const [a, m] = f.split('-').map(Number);
      vista = new Date(a, m - 1, 1);
      pintar();
    });
    li.appendChild(b);
    return li;
  }));
}

// Al volver a pintar, el foco se queda en el mismo día (para quien usa el teclado)
const enfocar = f => $('fechasCal').querySelector(`[data-fecha="${f}"]`)?.focus();

async function alternar(f) {
  const apartar = !apartadas.has(f);
  if (apartar) apartadas.add(f); else apartadas.delete(f);
  pintar();
  enfocar(f);
  $('fechasError').textContent = '';
  try {
    await setDoc(doc(db, 'disponibilidad', f.slice(0, 7)),
      { fechas: apartar ? arrayUnion(f) : arrayRemove(f) }, { merge: true });
    $('fechasEstado').textContent = `${legible(f)}: ${apartar ? 'apartada' : 'libre otra vez'}.`;
  } catch (e) {
    console.error('Error al guardar la fecha:', e);
    if (apartar) apartadas.delete(f); else apartadas.add(f);
    pintar();
    enfocar(f);
    $('fechasError').textContent = 'No se pudo guardar. Intenta otra vez.';
  }
}

$('fechasCal').addEventListener('click', e => {
  const b = e.target.closest('.cal__dia');
  if (b && !b.disabled) alternar(b.dataset.fecha);
});
$('fechasAntes').addEventListener('click', () => { vista.setMonth(vista.getMonth() - 1); pintar(); });
$('fechasDespues').addEventListener('click', () => { vista.setMonth(vista.getMonth() + 1); pintar(); });
