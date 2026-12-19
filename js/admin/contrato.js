// Contratos: plantilla editable, crear el contrato de un evento y ver si ya lo firmó el cliente.
// sitio/contrato = { texto } (plantilla). contratos/<id del evento> = { texto, cliente, creado } y, al firmar el cliente, firma, nombreFirma, firmado, huella.
import { db } from '../firebase-config.js';
import { doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { dinero, saldoDe } from './dinero.js';
import { SITIO } from './mensajes.js';
import { PLANTILLA } from './contrato-plantilla.js';

const $ = id => document.getElementById(id);
const fechaCompleta = f => new Date(f + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });

export const enlaceContrato = id => `${SITIO}/contrato?c=${id}`;

// Llena los {{campos}} con los datos del evento; lo que falte queda como [COMPLETAR: …] para que se note
export function rellenar(plantilla, e) {
  const datos = {
    cliente: e.cliente, tipo: (e.tipo || '').toLowerCase(), fecha: e.fecha ? fechaCompleta(e.fecha) : '', lugar: e.lugar, horario: e.horario,
    paquete: e.paquete, precio: e.precio === '' || e.precio == null ? '' : dinero(e.precio), anticipo: e.anticipo === '' || e.anticipo == null ? '' : dinero(e.anticipo),
    saldo: e.precio === '' || e.precio == null ? '' : dinero(saldoDe(e)),
  };
  return plantilla.replace(/\{\{(\w+)\}\}/g, (_, k) => datos[k] || `[COMPLETAR: ${k} del evento]`);
}

async function plantillaActual() {
  const s = await getDoc(doc(db, 'sitio', 'contrato'));
  return (s.exists() && s.data().texto) || PLANTILLA;
}

/* ---------- Editor de la plantilla ---------- */
export async function iniciarPlantilla() {
  const area = $('contratoTexto'), estado = $('contratoPlantillaEstado');
  $('contratoPlantilla').addEventListener('toggle', async ev => {
    if (!ev.target.open || area.dataset.cargado) return;
    estado.textContent = 'Cargando…';
    try { area.value = await plantillaActual(); area.dataset.cargado = '1'; estado.textContent = ''; }
    catch (e) { console.error(e); estado.textContent = 'No se pudo cargar la plantilla.'; }
  });
  $('contratoGuardarPlantilla').addEventListener('click', async () => {
    estado.textContent = 'Guardando…';
    try { await setDoc(doc(db, 'sitio', 'contrato'), { texto: area.value }); estado.textContent = 'Guardada. Se usa en los contratos nuevos.'; }
    catch (e) { console.error(e); estado.textContent = 'No se pudo guardar. Revisa tu conexión.'; }
  });
  $('contratoRestaurar').addEventListener('click', () => { area.value = PLANTILLA; estado.textContent = 'Texto de ejemplo puesto. Pulsa "Guardar plantilla" para conservarlo.'; });
}

/* ---------- Contrato de un evento ---------- */
// e = evento guardado ({ id, ... }). Pinta el bloque del formulario según el estado del contrato.
export async function pintarContrato(e) {
  const estado = $('cContratoEstado'), crear = $('cContratoCrear'), fila = $('cContratoEnlaceFila');
  const verBtn = $('cContratoVer');
  fila.hidden = true; crear.hidden = true; verBtn.hidden = true;
  estado.textContent = 'Revisando…';
  let c = null;
  try { const s = await getDoc(doc(db, 'contratos', e.id)); c = s.exists() ? s.data() : null; }
  catch (err) { console.error(err); estado.textContent = 'No se pudo leer el contrato.'; return; }
  $('cContratoEnlace').value = enlaceContrato(e.id);
  if (c?.firmado) {
    estado.textContent = `Firmado por ${c.nombreFirma}, el ${new Date(c.firmado).toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' })}`;
    verBtn.hidden = false; verBtn.href = enlaceContrato(e.id);
    return;
  }
  fila.hidden = false; crear.hidden = false;
  estado.textContent = c ? 'Creado, aún sin firmar. Si cambiaste datos del evento, actualízalo antes de mandarlo.' : 'Todavía no hay contrato para este evento.';
  crear.textContent = c ? 'Actualizar contrato con los datos del evento' : 'Crear contrato';
  verBtn.hidden = !c; verBtn.href = enlaceContrato(e.id);
  crear.onclick = async () => {
    crear.disabled = true;
    try {
      const texto = rellenar(await plantillaActual(), e);
      const faltan = [...new Set(texto.match(/\[COMPLETAR:[^\]]*\]/g) || [])];
      if (faltan.length) { estado.textContent = `Falta completar: ${faltan.map(f => f.slice(11, -1).trim()).join('; ')}. Edita el evento o el texto del contrato (en la lista de Clientes).`; return; }
      await setDoc(doc(db, 'contratos', e.id), { texto, cliente: e.cliente, creado: c?.creado || new Date().toISOString(), actualizado: new Date().toISOString() });
      await pintarContrato(e);
    } catch (err) { console.error(err); estado.textContent = 'No se pudo crear el contrato. Revisa tu conexión.'; }
    finally { crear.disabled = false; }
  };
}
