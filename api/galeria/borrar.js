// Admin: quita archivos de una galería ({ id, nombres: [...] }) o borra la galería completa ({ id, galeria: true }).
// Solo borra lo que está en la lista de la galería, nunca una ruta arbitraria.
const { funcion, fallo } = require('../_http');
const { verificarAdmin } = require('../_auth');
const { firmar } = require('../_s3');
const { rutaManifiesto, rutaFavoritos, rutaEstadisticas, leerJson, leerFavoritos, escribirJson, idValido } = require('../_b2');

async function quitar(clave) {
  const res = await fetch(firmar({ metodo: 'DELETE', clave, segundos: 60 }), { method: 'DELETE' });
  if (!res.ok && res.status !== 404) throw new Error('B2 borrar ' + res.status);
}

// De 8 en 8 para no saturar a Backblaze
async function quitarTodo(claves) {
  for (let i = 0; i < claves.length; i += 8) await Promise.all(claves.slice(i, i + 8).map(quitar));
}

const clavesDe = (id, a) => [`galerias/${id}/${a.n}`, `galerias/${id}/t/${a.n}.jpg`]; // la miniatura puede no existir (video que el navegador no pudo leer): borrar algo ausente no da error

module.exports = funcion(async ({ id, nombres, galeria }, req) => {
  try { await verificarAdmin(req); } catch { throw fallo(401, 'Inicia sesión en el admin'); }
  if (!idValido(id)) throw fallo(400, 'Datos incorrectos');
  const m = await leerJson(rutaManifiesto(id));
  if (!m) throw fallo(404, 'No existe esa galería');

  if (galeria === true) {
    await quitarTodo(m.archivos.flatMap(a => clavesDe(id, a)));
    await quitar(rutaFavoritos(id));
    await quitar(rutaEstadisticas(id));
    await quitar(rutaManifiesto(id));
    return { total: 0 };
  }
  if (!Array.isArray(nombres) || !nombres.length || nombres.length > 200) throw fallo(400, 'Datos incorrectos');
  const fuera = new Set(nombres);
  const borrados = m.archivos.filter(a => fuera.has(a.n));
  m.archivos = m.archivos.filter(a => !fuera.has(a.n));
  await escribirJson(rutaManifiesto(id), m); // primero la lista: si falla el borrado, solo queda un archivo huérfano sin verse
  const favoritos = await leerFavoritos(id);
  if (favoritos.some(n => fuera.has(n))) await escribirJson(rutaFavoritos(id), { favoritos: favoritos.filter(n => !fuera.has(n)) });
  await quitarTodo(borrados.flatMap(a => clavesDe(id, a)));
  return { total: m.archivos.length };
});
