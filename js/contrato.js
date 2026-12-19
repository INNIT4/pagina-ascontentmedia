// Página /contrato?c=<id>: el cliente lee su contrato y lo firma con el dedo o el mouse. Sin SDK, por la API REST de Firestore.
// contratos/<id> lo crea Ana Sofía desde el admin; aquí solo se lee y, una única vez, se guardan firma, nombre, fecha y huella del texto.
const BASE = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/contratos/';
const id = new URLSearchParams(location.search).get('c') || '';
const $ = i => document.getElementById(i);
const txt = (campos, k) => campos?.[k]?.stringValue || '';

function mostrarError(msg) { const e = $('ctr-error'); e.textContent = msg; e.hidden = !msg; }

// Huella (SHA-256) del texto que se firmó, para poder comprobar después que no cambió
async function huella(texto) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function mostrarFirmado(c) {
  $('ctr-form').hidden = true;
  const firma = txt(c, 'firma');
  if (/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(firma)) $('ctr-firma-img').src = firma; // solo una imagen PNG, nunca otra dirección
  const cuando = new Date(txt(c, 'firmado')).toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' });
  $('ctr-firmado-texto').textContent = `Firmado por ${txt(c, 'nombreFirma')}, el ${cuando}`;
  $('ctr-firmado').hidden = false;
  $('ctr-acciones').hidden = false;
  $('ctr-intro').textContent = 'Este contrato ya está firmado. Guarda una copia en PDF con el botón de abajo.';
}

function iniciarLienzo() {
  const lienzo = $('ctr-lienzo'), g = lienzo.getContext('2d');
  g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#111';
  let dibujando = false, trazos = 0;
  const punto = e => { const r = lienzo.getBoundingClientRect(); return [(e.clientX - r.left) * lienzo.width / r.width, (e.clientY - r.top) * lienzo.height / r.height]; };
  lienzo.addEventListener('pointerdown', e => { dibujando = true; lienzo.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...punto(e)); g.lineTo(...punto(e)); g.stroke(); trazos++; });
  lienzo.addEventListener('pointermove', e => { if (!dibujando) return; g.lineTo(...punto(e)); g.stroke(); });
  const fin = () => { dibujando = false; };
  lienzo.addEventListener('pointerup', fin); lienzo.addEventListener('pointercancel', fin);
  $('ctr-borrar').addEventListener('click', () => { g.clearRect(0, 0, lienzo.width, lienzo.height); trazos = 0; });
  return { vacia: () => trazos === 0, png: () => lienzo.toDataURL('image/png') };
}

async function iniciar() {
  if (!/^[A-Za-z0-9]{20,64}$/.test(id)) return $('ctr-intro').textContent = 'Este enlace no es válido. Pídele a Ana Sofía que te lo mande otra vez.';
  let c;
  try {
    const res = await fetch(BASE + id);
    if (res.status === 404 || res.status === 403) return $('ctr-intro').textContent = 'No encontramos este contrato. Pídele a Ana Sofía que te mande el enlace otra vez.';
    if (!res.ok) throw new Error(res.status);
    c = (await res.json()).fields || {};
  } catch (e) {
    return $('ctr-intro').textContent = 'No se pudo abrir el contrato. Revisa tu conexión e intenta de nuevo.';
  }
  const texto = txt(c, 'texto');
  $('ctr-texto').textContent = texto;
  $('ctr-papel').hidden = false;
  $('ctr-pdf').addEventListener('click', () => window.print());
  if (txt(c, 'firmado')) return mostrarFirmado(c);

  $('ctr-intro').textContent = 'Lee el contrato con calma. Al final, escribe tu nombre, dibuja tu firma y pulsa "Firmar contrato".';
  $('ctr-nombre').value = txt(c, 'cliente');
  $('ctr-form').hidden = false;
  const lienzo = iniciarLienzo();

  $('ctr-form').addEventListener('submit', async e => {
    e.preventDefault();
    mostrarError('');
    const nombre = $('ctr-nombre').value.trim();
    if (nombre.length < 3) { $('ctr-nombre').focus(); return mostrarError('Escribe tu nombre completo.'); }
    if (lienzo.vacia()) return mostrarError('Dibuja tu firma en el recuadro.');
    if (!$('ctr-acepto').checked) return mostrarError('Marca la casilla para confirmar que leíste el contrato.');
    const boton = $('ctr-enviar');
    boton.disabled = true; boton.textContent = 'Firmando…';
    try {
      const firma = lienzo.png(), firmado = new Date().toISOString();
      const mascara = ['firma', 'nombreFirma', 'firmado', 'huella'].map(k => 'updateMask.fieldPaths=' + k).join('&');
      const campos = { firma: { stringValue: firma }, nombreFirma: { stringValue: nombre }, firmado: { stringValue: firmado }, huella: { stringValue: await huella(texto) } };
      const res = await fetch(`${BASE}${id}?${mascara}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: campos }) });
      if (!res.ok) throw new Error(res.status);
      mostrarFirmado(campos);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error(err);
      mostrarError('No se pudo firmar. Revisa tu conexión e intenta otra vez.');
      boton.disabled = false; boton.textContent = 'Firmar contrato';
    }
  });
}

iniciar();
