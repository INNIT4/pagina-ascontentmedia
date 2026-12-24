// Página /mini-sesiones: el cliente elige un horario libre y lo aparta con su nombre y WhatsApp. Sin SDK, por la API REST de Firestore.
// Apartar es una sola escritura (commit) que crea ocupados/<hora> y reservas/<hora>; si la hora ya existe, falla y nadie la pisa.
const PROYECTO = 'projects/anafotos-f945f/databases/(default)/documents';
const API = 'https://firestore.googleapis.com/v1/' + PROYECTO;
const NUMERO = '526471581483';
const $ = i => document.getElementById(i);
const dinero = n => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);
const fechaLarga = f => new Date(f + 'T12:00:00').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
const horaBonita = h => new Date(`2000-01-01T${h.slice(0, 2)}:${h.slice(2)}:00`).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });
const valor = c => c?.stringValue ?? c?.booleanValue ?? (c?.integerValue != null ? Number(c.integerValue) : c?.doubleValue ?? (c?.arrayValue ? (c.arrayValue.values || []).map(valor) : undefined));
const idDe = nombre => nombre.split('/').pop();

async function leerJornadas() {
  const res = await fetch(`${API}/minisesiones`);
  if (!res.ok) throw new Error(res.status);
  const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Hermosillo' });
  return ((await res.json()).documents || [])
    .map(d => ({ id: idDe(d.name), ...Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, valor(v)])) }))
    .filter(j => j.abierta === true && j.fecha >= hoy && (j.horarios || []).length)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
}

async function leerOcupados(id) {
  const res = await fetch(`${API}/minisesiones/${id}/ocupados?pageSize=300`);
  if (!res.ok) throw new Error(res.status);
  return new Set(((await res.json()).documents || []).map(d => idDe(d.name)));
}

function apartar(j, h, nombre, telefono) {
  const base = `${PROYECTO}/minisesiones/${j.id}`;
  return fetch(`${API}:commit`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ writes: [
      { update: { name: `${base}/ocupados/${h}`, fields: {} }, currentDocument: { exists: false } },
      { update: { name: `${base}/reservas/${h}`, fields: { nombre: { stringValue: nombre }, telefono: { stringValue: telefono }, creada: { stringValue: new Date().toISOString() } } }, currentDocument: { exists: false } },
    ] }),
  });
}

function tarjeta(j) {
  const art = document.createElement('article');
  art.className = 'ms__jornada';
  art.innerHTML = `<h2 class="ms__titulo"></h2><p class="ms__datos"></p><p class="ms__detalles"></p>
    <fieldset class="ms__horas"><legend>Elige tu horario</legend></fieldset>
    <form class="ms__form" novalidate hidden>
      <p class="ms__elegido"></p>
      <div class="campo"><label>Tu nombre</label><input type="text" name="nombre" maxlength="80" autocomplete="name"></div>
      <div class="campo"><label>Tu WhatsApp</label><input type="tel" name="telefono" maxlength="20" inputmode="tel" autocomplete="tel" placeholder="647 123 4567"></div>
      <p class="campo__error" role="alert" hidden></p>
      <button class="btn" type="submit">Apartar mi horario</button>
      <p class="ct__nota">Guardamos tu nombre y WhatsApp solo para confirmar tu sesión. Más en el <a class="link" href="/politica-privacidad">aviso de privacidad</a>.</p>
    </form>
    <div class="ms__listo" role="status" hidden><p></p><a class="btn" target="_blank" rel="noopener">Avisarle a Ana Sofía por WhatsApp</a></div>`;
  art.querySelector('.ms__titulo').textContent = j.titulo;
  art.querySelector('.ms__datos').textContent = [fechaLarga(j.fecha), j.lugar, j.precio ? dinero(j.precio) : ''].filter(Boolean).join(' · ');
  const det = art.querySelector('.ms__detalles');
  if (j.detalles) det.textContent = j.detalles; else det.remove();
  const form = art.querySelector('.ms__form'), err = art.querySelector('.campo__error'), horas = art.querySelector('.ms__horas');
  // Etiquetas unidas a sus campos (puede haber varias jornadas en la página)
  form.querySelectorAll('.campo').forEach((c, i) => { const id = `ms-${j.id}-${i}`; c.querySelector('label').htmlFor = id; c.querySelector('input').id = id; });
  let elegida = null;

  const pintarHoras = ocupados => {
    const libres = j.horarios.filter(h => !ocupados.has(h)).length;
    horas.querySelector('legend').textContent = libres ? `Elige tu horario (${libres} libre${libres === 1 ? '' : 's'})` : 'Ya no quedan horarios libres';
    horas.querySelectorAll('.ms__hora').forEach(b => b.remove());
    j.horarios.forEach(h => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ms__hora'; b.textContent = horaBonita(h);
      b.disabled = ocupados.has(h);
      b.setAttribute('aria-pressed', String(h === elegida));
      if (b.disabled) b.setAttribute('aria-label', `${horaBonita(h)}, ocupado`);
      b.addEventListener('click', () => {
        elegida = h;
        horas.querySelectorAll('.ms__hora').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        art.querySelector('.ms__elegido').textContent = `Horario elegido: ${horaBonita(h)}`;
        form.hidden = false; err.hidden = true;
        form.elements.nombre.focus();
      });
      horas.appendChild(b);
    });
    if (elegida && ocupados.has(elegida)) { elegida = null; form.hidden = true; }
  };
  leerOcupados(j.id).then(pintarHoras).catch(() => { horas.querySelector('legend').textContent = 'No se pudieron cargar los horarios. Recarga la página.'; });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const nombre = form.elements.nombre.value.trim(), telefono = form.elements.telefono.value.trim();
    const mal = m => { err.textContent = m; err.hidden = false; };
    if (nombre.length < 2) { form.elements.nombre.focus(); return mal('Escribe tu nombre.'); }
    if (telefono.replace(/\D/g, '').length < 10) { form.elements.telefono.focus(); return mal('Escribe tu WhatsApp a 10 números.'); }
    const boton = form.querySelector('button[type="submit"]');
    boton.disabled = true; boton.textContent = 'Apartando…';
    try {
      const res = await apartar(j, elegida, nombre, telefono);
      if (!res.ok) {
        const ocupados = await leerOcupados(j.id).catch(() => new Set());
        const ganada = ocupados.has(elegida);
        pintarHoras(ocupados);
        return mal(ganada ? 'Ese horario se acaba de apartar. Elige otro, por favor.' : 'No se pudo apartar. Revisa tu conexión e intenta otra vez.');
      }
      const listo = art.querySelector('.ms__listo');
      listo.querySelector('p').textContent = `¡Listo, ${nombre.split(/\s+/)[0]}! Apartaste las ${horaBonita(elegida)} del ${fechaLarga(j.fecha)}. Ana Sofía te escribirá para confirmar.`;
      listo.querySelector('a').href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(`Hola, soy ${nombre}. Aparté la mini sesión "${j.titulo}" el ${fechaLarga(j.fecha)} a las ${horaBonita(elegida)}.`.replace(/\.\.$/, '.'))}`;
      listo.hidden = false; form.hidden = true; horas.hidden = true;
    } catch (ex) {
      console.error(ex);
      mal('No se pudo apartar. Revisa tu conexión e intenta otra vez.');
    } finally { boton.disabled = false; boton.textContent = 'Apartar mi horario'; }
  });
  return art;
}

leerJornadas().then(lista => {
  $('ms-intro').textContent = lista.length
    ? 'Elige un horario libre, escribe tu nombre y tu WhatsApp, y listo: el horario queda apartado para ti.'
    : 'Por ahora no hay mini sesiones abiertas. Síguenos en Instagram para enterarte de las próximas, o escríbenos para una sesión completa.';
  $('ms-jornadas').replaceChildren(...lista.map(tarjeta));
}).catch(() => { $('ms-intro').textContent = 'No se pudieron cargar las mini sesiones. Revisa tu conexión y recarga la página.'; });
