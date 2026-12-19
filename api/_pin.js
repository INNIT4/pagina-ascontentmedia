// Valida el PIN de una galería (lo usan api/galeria/abrir y api/galeria/favorito). Devuelve la lista de archivos (manifiesto).
const crypto = require('crypto');
const { fallo } = require('./_http');
const { rutaManifiesto, leerJson, idValido } = require('./_b2');
const { cifrar } = require('./galeria/crear');

// Límite de intentos por galería y por dirección (en memoria de cada instancia: frena a quien adivina, sin base de datos)
const intentos = new Map();
const VENTANA = 15 * 60e3, MAX = 8;
function contar(clave) {
  const ahora = Date.now();
  const lista = (intentos.get(clave) || []).filter(t => ahora - t < VENTANA);
  intentos.set(clave, lista);
  return lista;
}

async function validarPin(id, pinEscrito, req) {
  const pin = String(pinEscrito || '').trim().toUpperCase();
  if (!idValido(id) || !/^[A-Z2-9]{10}$/.test(pin)) throw fallo(400, 'Revisa el enlace y el PIN de 10 letras y números');
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const claves = [id, id + '|' + ip];
  if (claves.some(c => contar(c).length >= MAX)) throw fallo(429, 'Demasiados intentos. Espera unos minutos.');

  const m = await leerJson(rutaManifiesto(id));
  const bueno = m && crypto.timingSafeEqual(Buffer.from(cifrar(pin, m.sal)), Buffer.from(m.pin));
  if (!bueno) { claves.forEach(c => contar(c).push(Date.now())); throw fallo(403, 'PIN incorrecto'); }
  // Vence al terminar el día indicado (hora de Sonora, UTC-7 todo el año). Se avisa solo a quien ya tiene el PIN correcto
  const hoy = new Date(Date.now() - 7 * 3600e3).toISOString().slice(0, 10);
  if (m.expira && hoy > m.expira) throw fallo(410, 'Esta galería ya venció. Pídele a Ana Sofía que la vuelva a activar.');
  return m;
}

module.exports = { validarPin };
