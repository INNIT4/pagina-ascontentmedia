// Cotizaciones: paquetes y extras que el cliente elige en /cotizacion?c=<id del evento>.
// cotizaciones/<id> = { cliente, paquetes:[{nombre,precio,incluye}], extras:[{nombre,precio}], vence, nota, creado } y, al aceptar el cliente,
// eleccion:{paquete, extras:[nombres]} y aceptada. El total siempre se calcula aquí con los precios guardados, no con lo que mande el cliente.
import { db } from '../firebase-config.js';
import { doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { dinero } from './dinero.js';
import { SITIO } from './mensajes.js';
import { filas } from './cotizacion-filas.js';

const $ = id => document.getElementById(id);
export const enlaceCotizacion = id => `${SITIO}/cotizacion?c=${id}`;

const paq = filas($('cotPaquetes'), [{ k: 'nombre', etiqueta: 'Nombre del paquete' }, { k: 'precio', etiqueta: 'Precio (MXN)', numero: true }, { k: 'incluye', etiqueta: 'Qué incluye', largo: true }]);
const ext = filas($('cotExtras'), [{ k: 'nombre', etiqueta: 'Nombre del extra' }, { k: 'precio', etiqueta: 'Precio (MXN)', numero: true }]);

export function totalElegido(c) {
  const p = (c.paquetes || []).find(x => x.nombre === c.eleccion?.paquete);
  if (!p) return null;
  const extras = (c.extras || []).filter(x => (c.eleccion.extras || []).includes(x.nombre));
  return { paquete: p, extras, total: p.precio + extras.reduce((s, x) => s + x.precio, 0) };
}

const baseDe = async () => { const s = await getDoc(doc(db, 'sitio', 'cotizacion')); return s.exists() ? s.data() : { paquetes: [], extras: [] }; };

// e = evento guardado. alAplicar(paquete, total): pone el paquete y el precio en el formulario del evento.
export async function pintarCotizacion(e, alAplicar) {
  const estado = $('cotEstado'), forma = $('cotForma'), fila = $('cotEnlaceFila'), aplicar = $('cotAplicar');
  forma.hidden = true; fila.hidden = true; aplicar.hidden = true; $('cotAbrir').hidden = true;
  estado.textContent = 'Revisando…';
  let c = null;
  try { const s = await getDoc(doc(db, 'cotizaciones', e.id)); c = s.exists() ? s.data() : null; }
  catch (err) { console.error(err); estado.textContent = 'No se pudo leer la cotización.'; return; }
  $('cotEnlace').value = enlaceCotizacion(e.id);
  const elegido = c?.aceptada ? totalElegido(c) : null;
  if (c?.aceptada && elegido) {
    const extras = elegido.extras.map(x => x.nombre).join(', ');
    estado.textContent = `Aceptada el ${new Date(c.aceptada).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}: ${elegido.paquete.nombre}${extras ? ' + ' + extras : ''}. Total ${dinero(elegido.total)}.`;
    if (c.vence && c.aceptada.slice(0, 10) > c.vence) estado.textContent += ' Ojo: la aceptó después de su fecha de vigencia, confirma que el precio siga igual.';
    aplicar.hidden = false;
    aplicar.onclick = () => { alAplicar(elegido.paquete.nombre + (extras ? ' + ' + extras : ''), elegido.total); estado.textContent += ' Puesto en el evento: pulsa Guardar para conservarlo.'; };
    return;
  }
  fila.hidden = !c; $('cotAbrir').hidden = !c; $('cotAbrir').href = enlaceCotizacion(e.id);
  estado.textContent = c ? 'Enviada, aún sin respuesta. Puedes cambiarla antes de que el cliente la acepte.' : 'Todavía no hay cotización para este evento.';
  $('cotArmar').textContent = c ? 'Cambiar la cotización' : 'Armar cotización';
  $('cotArmar').onclick = async () => {
    forma.hidden = !forma.hidden;
    if (forma.hidden) return;
    const base = c || await baseDe();
    paq.vaciar(); ext.vaciar();
    (base.paquetes?.length ? base.paquetes : [{}]).forEach(paq.agregar);
    (base.extras || []).forEach(ext.agregar);
    $('cotVence').value = c?.vence || ''; $('cotNota').value = c?.nota || '';
    $('cotError').textContent = '';
  };
  $('cotGuardar').onclick = async () => {
    const paquetes = paq.leer(), extras = ext.leer();
    if (!paquetes.length) { $('cotError').textContent = 'Agrega al menos un paquete con nombre y precio.'; return; }
    if (paquetes.some(p => !p.precio)) { $('cotError').textContent = 'Todos los paquetes necesitan un precio.'; return; }
    if (new Set([...paquetes, ...extras].map(x => x.nombre)).size !== paquetes.length + extras.length) { $('cotError').textContent = 'Dos opciones tienen el mismo nombre. Cámbiale el nombre a una.'; return; }
    $('cotGuardar').disabled = true;
    try {
      await setDoc(doc(db, 'cotizaciones', e.id), { cliente: e.cliente, paquetes, extras, vence: $('cotVence').value, nota: $('cotNota').value.trim(), creado: c?.creado || new Date().toISOString() });
      await pintarCotizacion(e, alAplicar);
    } catch (err) { console.error(err); $('cotError').textContent = 'No se pudo guardar. Revisa tu conexión.'; }
    finally { $('cotGuardar').disabled = false; }
  };
  $('cotAgregarPaquete').onclick = () => paq.agregar();
  $('cotAgregarExtra').onclick = () => ext.agregar();
  $('cotComoBase').onclick = async () => {
    try { await setDoc(doc(db, 'sitio', 'cotizacion'), { paquetes: paq.leer(), extras: ext.leer() }); $('cotError').textContent = 'Guardado: las cotizaciones nuevas empiezan con estos paquetes.'; }
    catch (err) { console.error(err); $('cotError').textContent = 'No se pudo guardar como base.'; }
  };
}
