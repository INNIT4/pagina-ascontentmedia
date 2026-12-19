// Admin: registra archivos nuevos en una galería y devuelve enlaces temporales para subirlos directo a Backblaze
// (la foto original y, si es foto, su miniatura). Los archivos no pasan por Vercel.
const { funcion, fallo } = require('../_http');
const { verificarAdmin } = require('../_auth');
const { firmar } = require('../_s3');
const { rutaManifiesto, leerJson, escribirJson, idValido } = require('../_b2');

const MAX_POR_LLAMADA = 100, MAX_TOTAL = 2000;

// "Foto de la boda?.JPG" → "Foto de la boda_.JPG": sin rutas ni caracteres raros
const limpiar = n => String(n || 'archivo').split(/[\\/]/).pop().replace(/[^\w.\- ()]/g, '_').slice(0, 100) || 'archivo';

module.exports = funcion(async ({ id, archivos }, req) => {
  try { await verificarAdmin(req); } catch { throw fallo(401, 'Inicia sesión en el admin'); }
  if (!idValido(id) || !Array.isArray(archivos) || !archivos.length || archivos.length > MAX_POR_LLAMADA) throw fallo(400, 'Datos incorrectos');
  const manifiesto = await leerJson(rutaManifiesto(id));
  if (!manifiesto) throw fallo(404, 'No existe esa galería');
  if (manifiesto.archivos.length + archivos.length > MAX_TOTAL) throw fallo(400, 'La galería ya tiene demasiados archivos');

  const usados = new Set(manifiesto.archivos.map(a => a.n));
  const salida = archivos.map(a => {
    let nombre = limpiar(a.nombre);
    const punto = nombre.lastIndexOf('.');
    const base = punto > 0 ? nombre.slice(0, punto) : nombre, ext = punto > 0 ? nombre.slice(punto) : '';
    for (let i = 2; usados.has(nombre); i++) nombre = `${base}-${i}${ext}`;
    usados.add(nombre);
    const tipo = a.tipo === 'video' ? 'video' : 'foto';
    manifiesto.archivos.push({ n: nombre, t: tipo, p: Number(a.tamano) || 0 });
    return {
      nombre, tipo,
      urlArchivo: firmar({ metodo: 'PUT', clave: `galerias/${id}/${nombre}`, segundos: 3600 }),
      urlMiniatura: tipo === 'foto' ? firmar({ metodo: 'PUT', clave: `galerias/${id}/t/${nombre}.jpg`, segundos: 3600 }) : null,
    };
  });
  await escribirJson(rutaManifiesto(id), manifiesto);
  return { archivos: salida };
});
