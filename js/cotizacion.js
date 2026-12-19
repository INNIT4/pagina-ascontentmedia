// Página /cotizacion?c=<id>: el cliente elige un paquete y extras y acepta. Sin SDK, por la API REST de Firestore.
// cotizaciones/<id> lo crea Ana Sofía desde el admin; aquí solo se lee y, una única vez, se guarda eleccion y aceptada.
const BASE = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/cotizaciones/';
const id = new URLSearchParams(location.search).get('c') || '';
const $ = i => document.getElementById(i);
const dinero = n => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);

const txt = c => c?.stringValue || '';
const num = c => Number(c?.integerValue ?? c?.doubleValue ?? 0);
const lista = campo => (campo?.arrayValue?.values || []).map(v => v.mapValue?.fields || {});
const opcion = (tipo, nombre, precio, incluye) => {
  const l = document.createElement('label'); l.className = 'cot__opcion';
  const i = document.createElement('input'); i.type = tipo; i.name = tipo === 'radio' ? 'paquete' : 'extra'; i.value = nombre;
  const n = document.createElement('span'); n.className = 'cot__nombre'; n.textContent = nombre;
  const p = document.createElement('span'); p.className = 'cot__precio'; p.textContent = (tipo === 'checkbox' ? '+ ' : '') + dinero(precio);
  l.append(i, n, p);
  if (incluye) { const d = document.createElement('p'); d.className = 'cot__incluye'; d.textContent = incluye; l.appendChild(d); }
  return l;
};
const mostrarError = m => { const e = $('cot-error'); e.textContent = m; e.hidden = !m; };

function resumen(paquete, extras, total) {
  const l = $('cot-listo');
  l.textContent = `¡Gracias! Ana Sofía ya recibió tu elección:\n${paquete}${extras.length ? ' + ' + extras.join(', ') : ''}\nTotal: ${dinero(total)}\nTe va a contactar para confirmar la fecha y mandarte el contrato.`;
  l.hidden = false; $('cot-form').hidden = true;
  $('cot-intro').textContent = '';
}

async function iniciar() {
  if (!/^[A-Za-z0-9]{20,64}$/.test(id)) return $('cot-intro').textContent = 'Este enlace no es válido. Pídele a Ana Sofía que te lo mande otra vez.';
  let c;
  try {
    const res = await fetch(BASE + id);
    if (res.status === 404 || res.status === 403) return $('cot-intro').textContent = 'No encontramos esta cotización. Pídele a Ana Sofía que te mande el enlace otra vez.';
    if (!res.ok) throw new Error(res.status);
    c = (await res.json()).fields || {};
  } catch (e) {
    return $('cot-intro').textContent = 'No se pudo abrir la cotización. Revisa tu conexión e intenta de nuevo.';
  }
  const paquetes = lista(c.paquetes).map(f => ({ nombre: txt(f.nombre), precio: num(f.precio), incluye: txt(f.incluye) }));
  const extras = lista(c.extras).map(f => ({ nombre: txt(f.nombre), precio: num(f.precio) }));
  const nombre = txt(c.cliente).split(/\s+/)[0];
  const elegido = c.eleccion?.mapValue?.fields;
  if (txt(c.aceptada) && elegido) {
    const p = paquetes.find(x => x.nombre === txt(elegido.paquete));
    const elegidos = (elegido.extras?.arrayValue?.values || []).map(v => v.stringValue);
    const ex = extras.filter(x => elegidos.includes(x.nombre));
    if (p) return resumen(p.nombre, ex.map(x => x.nombre), p.precio + ex.reduce((s, x) => s + x.precio, 0));
  }
  const vence = txt(c.vence);
  if (vence && new Date().toLocaleDateString('en-CA', { timeZone: 'America/Hermosillo' }) > vence) return $('cot-intro').textContent = 'Esta cotización ya venció. Pídele a Ana Sofía que te mande una actualizada.';

  $('cot-intro').textContent = `${nombre ? nombre + ', e' : 'E'}lige el paquete que más te guste y los extras que quieras. El total se actualiza solo.`;
  $('cot-paquetes').replaceChildren(...paquetes.map(p => opcion('radio', p.nombre, p.precio, p.incluye)));
  $('cot-extras').replaceChildren(...extras.map(x => opcion('checkbox', x.nombre, x.precio)));
  $('cot-extras-caja').hidden = !extras.length;
  if (txt(c.nota)) { $('cot-nota').textContent = txt(c.nota); $('cot-nota').hidden = false; }
  $('cot-form').hidden = false;

  const calcular = () => {
    const p = paquetes.find(x => x.nombre === ($('cot-form').querySelector('input[name="paquete"]:checked')?.value));
    const ex = extras.filter(x => [...$('cot-extras').querySelectorAll('input:checked')].some(i => i.value === x.nombre));
    return { p, ex, total: p ? p.precio + ex.reduce((s, x) => s + x.precio, 0) : 0 };
  };
  $('cot-form').addEventListener('change', () => { mostrarError(''); const { p, total } = calcular(); $('cot-total').textContent = p ? `Total: ${dinero(total)}` : 'Total: elige un paquete'; });

  $('cot-form').addEventListener('submit', async e => {
    e.preventDefault(); mostrarError('');
    const { p, ex, total } = calcular();
    if (!p) return mostrarError('Elige un paquete.');
    const boton = $('cot-enviar'); boton.disabled = true; boton.textContent = 'Enviando…';
    try {
      const mascara = ['eleccion', 'aceptada'].map(k => 'updateMask.fieldPaths=' + k).join('&');
      const campos = {
        eleccion: { mapValue: { fields: { paquete: { stringValue: p.nombre }, extras: { arrayValue: { values: ex.map(x => ({ stringValue: x.nombre })) } } } } },
        aceptada: { stringValue: new Date().toISOString() },
      };
      const res = await fetch(`${BASE}${id}?${mascara}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: campos }) });
      if (!res.ok) throw new Error(res.status);
      resumen(p.nombre, ex.map(x => x.nombre), total);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error(err);
      mostrarError('No se pudo enviar. Revisa tu conexión e intenta otra vez.');
      boton.disabled = false; boton.textContent = 'Aceptar esta cotización';
    }
  });
}

iniciar();
