// Leer y escribir los pequeños archivos JSON de cada galería (api/_s3.js firma, fetch hace la llamada).
const { firmar } = require('./_s3');

const rutaManifiesto = id => `galerias/${id}/_galeria.json`;
// Las favoritas del cliente van en su propio archivo: así el cliente nunca reescribe la lista de archivos que maneja el admin
const rutaFavoritos = id => `galerias/${id}/_favoritos.json`;
// Visitas y descargas de la galería, en su propio archivo (son conteos aproximados: dos visitas simultáneas pueden contar una)
const rutaEstadisticas = id => `galerias/${id}/_estadisticas.json`;
const leerEstadisticas = async id => ({ visitas: 0, descargas: 0, ultima: '', ...(await leerJson(rutaEstadisticas(id))) });
// Suma al conteo; si falla, no se rompe lo que el cliente estaba haciendo
async function sumarEstadistica(id, { visitas = 0, descargas = 0 }) {
  try {
    const e = await leerEstadisticas(id);
    await escribirJson(rutaEstadisticas(id), { visitas: e.visitas + visitas, descargas: e.descargas + descargas, ultima: new Date().toISOString() });
  } catch (err) { console.error('estadísticas:', err.message); }
}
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

module.exports = { rutaManifiesto, rutaFavoritos, rutaEstadisticas, leerEstadisticas, sumarEstadistica, leerFavoritos, leerJson, escribirJson, idValido };
