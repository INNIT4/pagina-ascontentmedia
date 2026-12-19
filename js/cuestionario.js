// Página /cuestionario?c=<id>: el cliente contesta las preguntas de su evento. Sin SDK, por la API REST de Firestore.
// El documento cuestionarios/<id> lo crea Ana Sofía desde el admin; aquí solo se leen y se guardan respuestas y factura.
import { preguntasDe, CAMPOS_FACTURA } from './cuestionario-preguntas.js';

const BASE = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/cuestionarios/';
const id = new URLSearchParams(location.search).get('c') || '';
const $ = i => document.getElementById(i);
const form = $('form-cuestionario');

const texto = (campos, k) => campos?.[k]?.stringValue || '';
const mapa = campo => Object.fromEntries(Object.entries(campo?.mapValue?.fields || {}).map(([k, v]) => [k, v.stringValue || '']));
const aFirestore = obj => ({ mapValue: { fields: Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, { stringValue: v }])) } });

function campo(p, valor) {
  const caja = document.createElement('div');
  caja.className = 'campo';
  const etiqueta = document.createElement('label');
  etiqueta.htmlFor = 'q-' + p.id;
  etiqueta.textContent = p.texto;
  let entrada;
  if (p.tipo === 'largo') { entrada = document.createElement('textarea'); entrada.rows = 3; }
  else if (p.tipo === 'si-no') {
    entrada = document.createElement('select');
    ['', 'Sí', 'No'].forEach(o => entrada.add(new Option(o || 'Elige una opción', o)));
  } else { entrada = document.createElement('input'); entrada.type = 'text'; }
  entrada.id = 'q-' + p.id;
  entrada.name = p.id;
  entrada.value = valor || '';
  caja.append(etiqueta, entrada);
  return caja;
}

function error(msg) { const e = $('cq-error'); e.textContent = msg; e.hidden = !msg; }

async function iniciar() {
  if (!/^[A-Za-z0-9]{20,64}$/.test(id)) return $('cq-intro').textContent = 'Este enlace no es válido. Pídele a Ana Sofía que te lo mande otra vez.';
  let doc;
  try {
    const res = await fetch(BASE + id);
    if (res.status === 404 || res.status === 403) return $('cq-intro').textContent = 'No encontramos este cuestionario. Pídele a Ana Sofía que te mande el enlace otra vez.';
    if (!res.ok) throw new Error(res.status);
    doc = (await res.json()).fields || {};
  } catch (e) {
    return $('cq-intro').textContent = 'No se pudo abrir el cuestionario. Revisa tu conexión e intenta de nuevo.';
  }

  const tipo = texto(doc, 'tipo'), nombre = texto(doc, 'nombre');
  const resp = mapa(doc.respuestas), factura = mapa(doc.factura);
  $('cq-intro').textContent = `${nombre ? nombre + ', ' : ''}estas preguntas ayudan a Ana Sofía a preparar tu evento (${tipo || 'evento'}). Toma unos 5 minutos y puedes dejar en blanco lo que no sepas todavía.` +
    (texto(doc, 'enviado') ? ' Ya enviaste tus respuestas; puedes cambiarlas y volver a enviar.' : '');

  const preguntas = preguntasDe(tipo);
  $('cq-preguntas').replaceChildren(...preguntas.map(p => campo(p, resp[p.id])));

  const quiere = $('cq-quiere-factura'), cajaFactura = $('cq-factura-campos');
  cajaFactura.replaceChildren(...CAMPOS_FACTURA.map(c => campo({ id: 'f-' + c.id, texto: c.texto, tipo: 'texto' }, factura[c.id])));
  const correo = $('q-f-correo'); correo.type = 'email'; correo.autocomplete = 'email';
  quiere.checked = Object.values(factura).some(Boolean);
  cajaFactura.hidden = !quiere.checked;
  quiere.addEventListener('change', () => { cajaFactura.hidden = !quiere.checked; });
  form.hidden = false;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    error('');
    const respuestas = {};
    preguntas.forEach(p => { const v = form.elements[p.id].value.trim(); if (v) respuestas[p.id] = v; });
    const datosFactura = {};
    if (quiere.checked) {
      CAMPOS_FACTURA.forEach(c => { const v = form.elements['f-' + c.id].value.trim(); if (v) datosFactura[c.id] = v; });
      if (!datosFactura.rfc || !datosFactura.razon || !/^\d{5}$/.test(datosFactura.cp || '')) {
        error('Para la factura escribe al menos el RFC, el nombre o razón social y el código postal de 5 números.');
        return;
      }
      datosFactura.rfc = datosFactura.rfc.toUpperCase();
    }
    const boton = $('cq-enviar');
    boton.disabled = true;
    boton.textContent = 'Enviando…';
    try {
      const mascara = ['respuestas', 'factura', 'enviado'].map(k => 'updateMask.fieldPaths=' + k).join('&');
      const res = await fetch(`${BASE}${id}?${mascara}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: {
          respuestas: aFirestore(respuestas),
          factura: aFirestore(datosFactura),
          enviado: { stringValue: new Date().toISOString() },
        } }),
      });
      if (!res.ok) throw new Error(res.status);
      form.hidden = true;
      $('cq-intro').textContent = '';
      const listo = $('cq-listo');
      listo.textContent = '¡Gracias! Ana Sofía ya recibió tus respuestas. Si necesitas cambiar algo, vuelve a abrir este mismo enlace.';
      listo.hidden = false;
      window.scrollTo(0, 0);
    } catch (err) {
      error('No se pudo enviar. Revisa tu conexión e intenta otra vez.');
      boton.disabled = false;
      boton.textContent = 'Enviar mis respuestas';
    }
  });
}

iniciar();
