// Público: el cliente avisa que descargó fotos ({ id, pin, cantidad }); solo suma al conteo que ve Ana Sofía.
const { funcion } = require('../_http');
const { validarPin } = require('../_pin');
const { sumarEstadistica } = require('../_b2');

module.exports = funcion(async ({ id, pin, cantidad }, req) => {
  const m = await validarPin(id, pin, req);
  const n = Math.min(Math.max(Math.floor(Number(cantidad)) || 0, 0), m.archivos.length); // nunca más que las fotos que tiene la galería
  if (n) await sumarEstadistica(id, { descargas: n });
  return { ok: true };
});
