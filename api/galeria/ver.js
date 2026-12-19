// Admin: lista los archivos de una galería, con enlace temporal a la miniatura de cada foto (para mostrarlos en el admin).
const { funcion, fallo } = require('../_http');
const { verificarAdmin } = require('../_auth');
const { firmar } = require('../_s3');
const { rutaManifiesto, leerJson, leerFavoritos, leerEstadisticas, idValido } = require('../_b2');

module.exports = funcion(async ({ id }, req) => {
  try { await verificarAdmin(req); } catch { throw fallo(401, 'Inicia sesión en el admin'); }
  if (!idValido(id)) throw fallo(400, 'Datos incorrectos');
  const m = await leerJson(rutaManifiesto(id));
  if (!m) throw fallo(404, 'No existe esa galería');
  return {
    titulo: m.titulo,
    favoritos: await leerFavoritos(id),
    expira: m.expira || '',
    estadisticas: await leerEstadisticas(id),
    archivos: m.archivos.map(a => ({
      nombre: a.n, tipo: a.t, peso: a.p,
      miniatura: firmar({ clave: `galerias/${id}/t/${a.n}.jpg`, segundos: 7200 }),
    })),
  };
});
