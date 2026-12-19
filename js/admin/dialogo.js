// Diálogos propios del admin (en vez de prompt() y confirm() del navegador).
const $ = id => document.getElementById(id);

// Espera a que se cierre el <dialog> y devuelve el botón con que se cerró ('ok' o 'cancelar')
function esperar(dlg) {
  return new Promise(resolve => {
    dlg.returnValue = 'cancelar';
    dlg.addEventListener('close', () => resolve(dlg.returnValue), { once: true });
    dlg.showModal();
  });
}

// Pide un texto. Devuelve el texto escrito o null si cancela.
export async function pedirTexto({ titulo, etiqueta, ayuda = '', valor = '', foto = '' }) {
  const dlg = $('dlgTexto'), campo = $('dlgTextoCampo'), caja = $('dlgTextoFoto');
  $('dlgTextoTitulo').textContent = titulo;
  $('dlgTextoEtiqueta').textContent = etiqueta;
  $('dlgTextoAyuda').textContent = ayuda;
  campo.value = valor;
  caja.hidden = !foto;
  caja.replaceChildren();
  if (foto) {
    const img = document.createElement('img');
    img.src = foto;
    img.alt = '';
    caja.appendChild(img);
  }
  const resultado = esperar(dlg);
  campo.focus();
  return (await resultado) === 'ok' ? campo.value.trim() : null;
}

// Pide confirmar una acción que no se puede deshacer. Devuelve true si confirma.
export async function confirmar({ titulo, texto = 'Esta acción no se puede deshacer.', boton = 'Eliminar' }) {
  const dlg = $('dlgConfirmar');
  $('dlgConfirmarTitulo').textContent = titulo;
  $('dlgConfirmarTexto').textContent = texto;
  $('dlgConfirmarOk').textContent = boton;
  return (await esperar(dlg)) === 'ok';
}
