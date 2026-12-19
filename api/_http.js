// Pequeños ayudantes para las funciones: solo POST con JSON, respuesta JSON y errores sin detalles internos.
function funcion(manejador) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
    try {
      const cuerpo = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const salida = await manejador(cuerpo, req);
      res.status(200).json(salida);
    } catch (e) {
      const estado = e.estado || 500;
      if (estado === 500) console.error(e);
      res.status(estado).json({ error: estado === 500 ? 'Error del servidor' : e.message });
    }
  };
}
const fallo = (estado, mensaje) => Object.assign(new Error(mensaje), { estado });

module.exports = { funcion, fallo };
