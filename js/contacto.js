// Formulario de contacto: arma el mensaje y abre WhatsApp con él. Además guarda una copia en Firestore (solicitudes/<id>)
// para que Ana Sofía la vea en el admin aunque la persona no llegue a mandar el WhatsApp.
(function () {
  var form = document.getElementById('form-contacto');
  if (!form) return;
  var NUMERO = '526471581483';

  // Un campo obligatorio vacío muestra su aviso y queda marcado para el lector de pantalla
  var revisar = function (campo) {
    var error = document.getElementById(campo.id + '-error');
    var malo = !campo.value.trim();
    campo.setAttribute('aria-invalid', String(malo));
    if (error) {
      error.hidden = !malo;
      if (malo) campo.setAttribute('aria-describedby', error.id); else campo.removeAttribute('aria-describedby');
    }
    return !malo;
  };

  var fechaLegible = function (valor) {
    if (!valor) return '';
    var d = new Date(valor + 'T12:00:00');
    return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nombre = form.elements.nombre;
    var tipo = form.elements.tipo;
    var ok = [revisar(nombre), revisar(tipo)];
    if (ok.indexOf(false) !== -1) { (ok[0] ? tipo : nombre).focus(); return; }

    var lineas = ['Hola, soy ' + nombre.value.trim() + '.', 'Me interesa: ' + tipo.value + '.'];
    var fecha = fechaLegible(form.elements.fecha.value);
    if (fecha) lineas.push('Fecha: ' + fecha + '.');
    var ciudad = form.elements.ciudad.value.trim();
    if (ciudad) lineas.push('Ciudad: ' + ciudad + '.');
    var lugar = form.elements.lugar.value.trim();
    if (lugar) lineas.push('Lugar: ' + lugar + '.');
    var horario = form.elements.horario.value.trim();
    if (horario) lineas.push('Horario: ' + horario + '.');
    var invitados = form.elements.invitados.value.trim();
    if (invitados) lineas.push('Invitados: ' + invitados + '.');
    if (form.elements.origen.value) lineas.push(form.elements.origen.value);
    lineas.push('Prefiero que me contacten por ' + form.elements.via.value + '.');
    var telefono = form.elements.telefono.value.trim();
    if (telefono) lineas.push('Mi WhatsApp: ' + telefono + '.');
    var mensaje = form.elements.mensaje.value.trim();
    if (mensaje) lineas.push(mensaje);

    // Primero WhatsApp (el navegador solo deja abrirlo justo al pulsar el botón); luego la copia para el admin
    window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(lineas.join('\n')), '_blank', 'noopener');
    if (form.elements.web.value) return; // campo trampa: solo lo llenan los robots
    guardar({
      nombre: nombre.value.trim(), telefono: telefono, tipo: tipo.value, fecha: form.elements.fecha.value,
      ciudad: ciudad, lugar: lugar, horario: horario, invitados: invitados,
      origen: form.elements.origen.value, via: form.elements.via.value, mensaje: mensaje,
      creada: new Date().toISOString(),
    });
  });

  // Copia para el admin. Si falla no pasa nada: el WhatsApp ya se abrió
  var SOLICITUDES = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/solicitudes';
  function guardar(datos) {
    var campos = {};
    Object.keys(datos).forEach(function (k) { campos[k] = { stringValue: String(datos[k]).slice(0, k === 'mensaje' ? 1000 : 80) }; });
    fetch(SOLICITUDES, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: campos }), keepalive: true }).catch(function () {});
  }

  // Fechas apartadas: Ana Sofía las marca en el admin (disponibilidad/<AAAA-MM> en Firestore).
  // Solo avisa si el día está ocupado; nunca dice "libre", por si el calendario no está al día.
  var MESES = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/disponibilidad/';
  var campoFecha = form.elements.fecha;
  var aviso = document.getElementById('c-fecha-aviso');
  campoFecha.addEventListener('change', function () {
    var valor = campoFecha.value;
    aviso.textContent = '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return;
    fetch(MESES + valor.slice(0, 7))
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (d) {
        var fechas = (d && d.fields && d.fields.fechas && d.fields.fechas.arrayValue.values) || [];
        var ocupada = fechas.some(function (v) { return v.stringValue === valor; });
        if (ocupada && campoFecha.value === valor) {
          aviso.textContent = 'Esa fecha ya está apartada. Si es una sesión corta o tu fecha puede moverse, escríbenos de todos modos y lo vemos.';
        }
      })
      .catch(function () {});
  });

  // Al corregir un campo marcado, el aviso se va
  [form.elements.nombre, form.elements.tipo].forEach(function (campo) {
    campo.addEventListener('input', function () { if (campo.getAttribute('aria-invalid') === 'true') revisar(campo); });
  });
})();
