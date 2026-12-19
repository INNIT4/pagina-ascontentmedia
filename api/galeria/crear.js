// Admin: crea una galería vacía con su PIN. Devuelve { id, pin }; el PIN solo se guarda cifrado en Backblaze
// (el admin lo guarda en Firestore, galerias/<id>, para poder dárselo al cliente).
const crypto = require('crypto');
const { funcion, fallo } = require('../_http');
const { verificarAdmin } = require('../_auth');
const { rutaManifiesto, escribirJson } = require('../_b2');

const cifrar = (pin, sal) => crypto.scryptSync(pin, sal, 32).toString('hex');

module.exports = funcion(async ({ titulo }, req) => {
  try { await verificarAdmin(req); } catch { throw fallo(401, 'Inicia sesión en el admin'); }
  titulo = String(titulo || '').trim().slice(0, 120);
  if (!titulo) throw fallo(400, 'Falta el título');
  const id = crypto.randomBytes(12).toString('hex');
  const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pin = Array.from({ length: 10 }, () => LETRAS[crypto.randomInt(LETRAS.length)]).join('');
  const sal = crypto.randomBytes(16).toString('hex');
  await escribirJson(rutaManifiesto(id), { titulo, sal, pin: cifrar(pin, sal), creada: new Date().toISOString(), archivos: [] });
  return { id, pin };
});
module.exports.cifrar = cifrar;
