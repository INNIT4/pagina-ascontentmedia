// Público: el cliente manda el id de su galería y su PIN; si coinciden, recibe los enlaces temporales (2 horas)
// de cada foto, su miniatura y su descarga. El PIN nunca viaja guardado en claro.
const crypto = require('crypto');
const { funcion, fallo } = require('../_http');
const { firmar } = require('../_s3');
const { rutaManifiesto, leerJson, idValido } = require('../_b2');
const { cifrar } = require('./crear');

// Límite de intentos por galería y por dirección (en memoria de cada instancia: frena a quien adivina, sin base de datos)
const intentos = new Map();
const VENTANA = 15 * 60e3, MAX = 8;
function contar(clave) {
  const ahora = Date.now();
  const lista = (intentos.get(clave) || []).filter(t => ahora - t < VENTANA);
  intentos.set(clave, lista);
  return lista;
}

module.exports = funcion(async ({ id, pin: pinEscrito }, req) => {
  const pin = String(pinEscrito || '').trim().toUpperCase();
  if (!idValido(id) || !/^[A-Z2-9]{10}$/.test(pin)) throw fallo(400, 'Revisa el enlace y el PIN de 10 letras y números');
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const claves = [id, id + '|' + ip];
  if (claves.some(c => contar(c).length >= MAX)) throw fallo(429, 'Demasiados intentos. Espera unos minutos.');

  const m = await leerJson(rutaManifiesto(id));
  const bueno = m && crypto.timingSafeEqual(Buffer.from(cifrar(pin, m.sal)), Buffer.from(m.pin));
  if (!bueno) { claves.forEach(c => contar(c).push(Date.now())); throw fallo(403, 'PIN incorrecto'); }

  const seg = 7200;
  return {
    titulo: m.titulo,
    archivos: m.archivos.map(a => ({
      nombre: a.n, tipo: a.t, tamano: a.p,
      miniatura: a.t === 'foto' ? firmar({ clave: `galerias/${id}/t/${a.n}.jpg`, segundos: seg }) : null,
      url: firmar({ clave: `galerias/${id}/${a.n}`, segundos: seg }),
      descarga: firmar({ clave: `galerias/${id}/${a.n}`, segundos: seg, extra: { 'response-content-disposition': `attachment; filename="${a.n.replace(/"/g, '')}"` } }),
    })),
  };
});
