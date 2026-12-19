// Comprueba que quien llama es una persona con sesión iniciada en el admin (token de Firebase Auth).
// Verifica la firma RS256 con los certificados públicos de Google, el proyecto, el emisor y que no haya vencido.
const crypto = require('crypto');

const PROYECTO = 'anafotos-f945f';
const CERTS = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let cache = { certs: null, hasta: 0 };

async function certificados() {
  if (cache.certs && Date.now() < cache.hasta) return cache.certs;
  const res = await fetch(CERTS);
  if (!res.ok) throw new Error('No se pudieron leer los certificados de Google');
  cache = { certs: await res.json(), hasta: Date.now() + 3600e3 };
  return cache.certs;
}

const b64 = t => Buffer.from(t, 'base64url');

// Devuelve { uid } o lanza un error. `claves` solo se usa en las pruebas.
async function verificarToken(token, { claves, ahora = Date.now() } = {}) {
  const partes = (token || '').split('.');
  if (partes.length !== 3) throw new Error('Token mal formado');
  const cabecera = JSON.parse(b64(partes[0]));
  const datos = JSON.parse(b64(partes[1]));
  if (cabecera.alg !== 'RS256') throw new Error('Algoritmo no permitido');
  const pem = (claves || await certificados())[cabecera.kid];
  if (!pem) throw new Error('Llave desconocida');
  const ok = crypto.createVerify('RSA-SHA256').update(partes[0] + '.' + partes[1]).verify(crypto.createPublicKey(pem), b64(partes[2]));
  if (!ok) throw new Error('Firma inválida');
  const seg = Math.floor(ahora / 1000);
  if (datos.aud !== PROYECTO || datos.iss !== 'https://securetoken.google.com/' + PROYECTO) throw new Error('Token de otro proyecto');
  if (!datos.exp || datos.exp < seg || !datos.sub) throw new Error('Token vencido');
  return { uid: datos.sub };
}

async function verificarAdmin(req) {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  return verificarToken(m && m[1]);
}

module.exports = { verificarToken, verificarAdmin };
