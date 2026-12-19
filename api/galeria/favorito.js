// Público: el cliente marca o desmarca una foto como favorita ({ id, pin, nombre, marcado }).
// La lista queda en la galería (favoritos) y Ana Sofía la ve en el admin.
const { funcion, fallo } = require('../_http');
const { validarPin } = require('../_pin');
const { rutaManifiesto, escribirJson } = require('../_b2');

module.exports = funcion(async ({ id, pin, nombre, marcado }, req) => {
  const m = await validarPin(id, pin, req);
  if (!m.archivos.some(a => a.n === nombre)) throw fallo(400, 'Esa foto no está en la galería');
  const favoritos = new Set(m.favoritos || []);
  if (marcado) favoritos.add(nombre); else favoritos.delete(nombre);
  m.favoritos = [...favoritos];
  await escribirJson(rutaManifiesto(id), m);
  return { favoritos: m.favoritos };
});
