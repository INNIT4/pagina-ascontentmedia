// Público: el cliente manda el id de su galería y su PIN; si coinciden, recibe los enlaces temporales (2 horas)
// de cada foto, su miniatura y su descarga, y las fotos que ya marcó como favoritas. El PIN nunca viaja guardado en claro.
const { funcion } = require('../_http');
const { firmar } = require('../_s3');
const { validarPin } = require('../_pin');
const { leerFavoritos, sumarEstadistica } = require('../_b2');

module.exports = funcion(async ({ id, pin }, req) => {
  const m = await validarPin(id, pin, req);
  const seg = 7200;
  await sumarEstadistica(id, { visitas: 1 });
  return {
    titulo: m.titulo,
    favoritos: await leerFavoritos(id),
    archivos: m.archivos.map(a => ({
      nombre: a.n, tipo: a.t, tamano: a.p,
      miniatura: firmar({ clave: `galerias/${id}/t/${a.n}.jpg`, segundos: seg }),
      url: firmar({ clave: `galerias/${id}/${a.n}`, segundos: seg }),
      descarga: firmar({ clave: `galerias/${id}/${a.n}`, segundos: seg, extra: { 'response-content-disposition': `attachment; filename="${a.n.replace(/"/g, '')}"` } }),
    })),
  };
});
