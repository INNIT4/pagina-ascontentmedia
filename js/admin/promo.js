// Admin de la promo: un solo documento, sitio/promo. Si "activa" está marcada,
// el sitio muestra "Promo" en el menú y la página /promo con estos datos.
import { db } from '../firebase-config.js';
import { doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { subirArchivo } from './cloudinary.js';

const $ = id => document.getElementById(id);
const form = $('promoForm'), estado = $('promoEstado'), error = $('promoError'), guardarBtn = $('promoGuardar');
const campos = { activa: $('pActiva'), titulo: $('pTitulo'), frase: $('pFrase'), fechas: $('pFechas'), lugar: $('pLugar') };
const bloques = [...document.querySelectorAll('[data-paquete]')];
const ref = doc(db, 'sitio', 'promo');

let foto = '';
let subiendo = false;

const pintarEstado = activa => { estado.textContent = activa ? 'Activa: se ve en el sitio' : 'Apagada: no se ve en el sitio'; };

function pintarFoto() {
  const caja = $('pFotoVista');
  $('pFotoBtn').textContent = foto ? 'Cambiar foto' : 'Elegir foto';
  $('pFotoQuitar').hidden = !foto;
  if (!foto) return caja.replaceChildren();
  const img = document.createElement('img');
  img.src = foto.replace('/upload/', '/upload/c_fill,w_720,h_480,q_auto,f_auto/');
  img.alt = 'Foto de la promo';
  caja.replaceChildren(img);
}

export async function abrirPromo() {
  estado.textContent = 'Cargando...';
  error.textContent = '';
  try {
    const snap = await getDoc(ref);
    const d = snap.exists() ? snap.data() : {};
    campos.activa.checked = Boolean(d.activa);
    ['titulo', 'frase', 'fechas', 'lugar'].forEach(k => { campos[k].value = d[k] || ''; });
    foto = d.foto || '';
    bloques.forEach((b, i) => {
      const p = d.paquetes?.[i] || {};
      b.querySelector('[data-campo="nombre"]').value = p.nombre || '';
      b.querySelector('[data-campo="precio"]').value = p.precio || '';
      b.querySelector('[data-campo="incluye"]').value = (p.incluye || []).join('\n');
    });
    pintarFoto();
    pintarEstado(Boolean(d.activa));
  } catch (e) {
    console.error('Error al cargar la promo:', e);
    estado.textContent = 'No se pudo cargar la promo.';
  }
}

$('pFotoBtn').addEventListener('click', () => $('pFotoArchivo').click());
$('pFotoQuitar').addEventListener('click', () => { foto = ''; pintarFoto(); });
$('pFotoArchivo').addEventListener('change', async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file || !file.type.startsWith('image/')) return;
  const aviso = $('pFotoEstado');
  subiendo = true;
  try {
    const res = await subirArchivo(file, 'promo', undefined, pct => { aviso.textContent = `Subiendo... ${pct}%`; });
    foto = res.secure_url;
    aviso.textContent = 'Listo';
    pintarFoto();
  } catch (err) {
    console.error('Error al subir:', err);
    aviso.textContent = 'No se pudo subir la foto.';
  } finally {
    subiendo = false;
  }
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  campos.titulo.removeAttribute('aria-invalid');
  if (subiendo) { error.textContent = 'Espera a que termine de subir la foto.'; return; }
  if (campos.activa.checked && !campos.titulo.value.trim()) {
    error.textContent = 'Para activarla, escribe el título de la promo.';
    campos.titulo.setAttribute('aria-invalid', 'true');
    campos.titulo.focus();
    return;
  }
  error.textContent = '';

  const paquetes = bloques.map(b => ({
    nombre: b.querySelector('[data-campo="nombre"]').value.trim(),
    precio: b.querySelector('[data-campo="precio"]').value.trim(),
    incluye: b.querySelector('[data-campo="incluye"]').value.split('\n').map(l => l.trim()).filter(Boolean),
  })).filter(p => p.nombre);

  guardarBtn.disabled = true;
  guardarBtn.textContent = 'Guardando...';
  try {
    await setDoc(ref, {
      activa: campos.activa.checked,
      titulo: campos.titulo.value.trim(),
      frase: campos.frase.value.trim(),
      fechas: campos.fechas.value.trim(),
      lugar: campos.lugar.value.trim(),
      foto,
      paquetes,
      actualizado: new Date().toISOString(),
    });
    pintarEstado(campos.activa.checked);
    error.textContent = '';
    estado.textContent += '. Guardado.';
  } catch (err) {
    console.error('Error al guardar la promo:', err);
    error.textContent = 'No se pudo guardar. Revisa tu conexión e intenta otra vez.';
  } finally {
    guardarBtn.disabled = false;
    guardarBtn.textContent = 'Guardar';
  }
});
