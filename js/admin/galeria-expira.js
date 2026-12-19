// Fecha en que vence una galería: pasada esa fecha, el cliente ya no puede abrirla con su PIN.
const $ = id => document.getElementById(id);

// Hoy en Sonora (UTC-7 todo el año), igual que en api/_pin.js
export const hoySonora = () => new Date(Date.now() - 7 * 3600e3).toISOString().slice(0, 10);

// Texto corto para la lista y el detalle: "Vence el 5 de enero", "Vence mañana", "Venció el 2 de diciembre"
export function textoVence(expira) {
  if (!expira) return '';
  const dias = Math.round((new Date(expira + 'T12:00:00Z') - new Date(hoySonora() + 'T12:00:00Z')) / 864e5);
  const fecha = new Date(expira + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long' });
  if (dias < 0) return `Venció el ${fecha}`;
  if (dias === 0) return 'Vence hoy';
  if (dias === 1) return 'Vence mañana';
  return dias <= 7 ? `Vence en ${dias} días (${fecha})` : `Vence el ${fecha}`;
}

// api(ruta, cuerpo): llamada autenticada. alCambiar(expira): para guardar la fecha también en Firestore.
export function iniciarExpiracion(g, api, expira, alCambiar) {
  const campo = $('galeriaExpira'), estado = $('galeriaExpiraEstado'), quitar = $('galeriaExpiraQuitar'), guardar = $('galeriaExpiraGuardar');
  const pintar = fecha => {
    campo.value = fecha || '';
    quitar.hidden = !fecha;
    estado.textContent = fecha ? textoVence(fecha) + '. Después de esa fecha el cliente ya no puede abrirla.' : 'Sin fecha: el cliente puede abrirla siempre.';
  };
  const poner = async fecha => {
    guardar.disabled = quitar.disabled = true;
    try { await api('expiracion', { id: g.id, expira: fecha }); g.expira = fecha; pintar(fecha); alCambiar(fecha); }
    catch (e) { estado.textContent = 'No se pudo guardar: ' + e.message; }
    finally { guardar.disabled = quitar.disabled = false; }
  };
  pintar(expira);
  guardar.onclick = () => (campo.value ? poner(campo.value) : (estado.textContent = 'Elige primero una fecha.'));
  quitar.onclick = () => poner('');
}
