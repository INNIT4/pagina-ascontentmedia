// Formulario de contacto: no guarda nada; arma el mensaje y abre WhatsApp con él.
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
    lineas.push('Prefiero que me contacten por ' + form.elements.via.value + '.');
    var mensaje = form.elements.mensaje.value.trim();
    if (mensaje) lineas.push(mensaje);

    window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(lineas.join('\n')), '_blank', 'noopener');
  });

  // Al corregir un campo marcado, el aviso se va
  [form.elements.nombre, form.elements.tipo].forEach(function (campo) {
    campo.addEventListener('input', function () { if (campo.getAttribute('aria-invalid') === 'true') revisar(campo); });
  });
})();
