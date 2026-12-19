// Admin: pone o quita la fecha en que vence una galería ({ id, expira: 'AAAA-MM-DD' o '' }).
// Pasada esa fecha, el PIN deja de abrirla (api/_pin.js); las fotos siguen guardadas hasta que se borre la galería.
const { funcion, fallo } = require('../_http');
const { verificarAdmin } = require('../_auth');
const { rutaManifiesto, leerJson, escribirJson, idValido } = require('../_b2');

module.exports = funcion(async ({ id, expira }, req) => {
  try { await verificarAdmin(req); } catch { throw fallo(401, 'Inicia sesión en el admin'); }
  if (!idValido(id)) throw fallo(400, 'Datos incorrectos');
  expira = String(expira || '');
  if (expira && (!/^\d{4}-\d{2}-\d{2}$/.test(expira) || new Date(expira + 'T12:00:00Z').toISOString().slice(0, 10) !== expira)) throw fallo(400, 'Fecha incorrecta');
  const m = await leerJson(rutaManifiesto(id));
  if (!m) throw fallo(404, 'No existe esa galería');
  if (expira) m.expira = expira; else delete m.expira;
  await escribirJson(rutaManifiesto(id), m);
  return { expira };
});
