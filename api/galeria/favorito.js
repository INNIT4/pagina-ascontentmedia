// Público: el cliente marca o desmarca una foto como favorita ({ id, pin, nombre, marcado }).
// Solo escribe _favoritos.json (nunca la lista de archivos de la galería, que maneja el admin).
const { funcion, fallo } = require('../_http');
const { validarPin } = require('../_pin');
const { rutaFavoritos, leerFavoritos, escribirJson } = require('../_b2');

module.exports = funcion(async ({ id, pin, nombre, marcado }, req) => {
  const m = await validarPin(id, pin, req);
  if (!m.archivos.some(a => a.n === nombre)) throw fallo(400, 'Esa foto no está en la galería');
  const favoritos = new Set(await leerFavoritos(id));
  if (marcado) favoritos.add(nombre); else favoritos.delete(nombre);
  const lista = m.archivos.map(a => a.n).filter(n => favoritos.has(n)); // solo nombres que existen, en el orden de la galería
  await escribirJson(rutaFavoritos(id), { favoritos: lista });
  return { favoritos: lista };
});
