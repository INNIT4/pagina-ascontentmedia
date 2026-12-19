// Leer y escribir los pequeños archivos JSON de cada galería (api/_s3.js firma, fetch hace la llamada).
const { firmar } = require('./_s3');

const rutaManifiesto = id => `galerias/${id}/_galeria.json`;
// Las favoritas del cliente van en su propio archivo: así el cliente nunca reescribe la lista de archivos que maneja el admin
const rutaFavoritos = id => `galerias/${id}/_favoritos.json`;
const leerFavoritos = async id => ((await leerJson(rutaFavoritos(id))) || {}).favoritos || [];

async function leerJson(clave) {
  const res = await fetch(firmar({ metodo: 'GET', clave, segundos: 60 }));
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('B2 leer ' + res.status);
  return res.json();
}

async function escribirJson(clave, objeto) {
  const res = await fetch(firmar({ metodo: 'PUT', clave, segundos: 60 }), { method: 'PUT', body: JSON.stringify(objeto) });
  if (!res.ok) throw new Error('B2 escribir ' + res.status);
}

const idValido = id => /^[a-f0-9]{24}$/.test(id || '');

module.exports = { rutaManifiesto, rutaFavoritos, leerFavoritos, leerJson, escribirJson, idValido };
