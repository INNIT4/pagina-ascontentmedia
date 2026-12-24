// Pendientes del negocio para el Inicio del admin: cotizaciones, contratos, cuestionarios y galerías.
// Recibe lo que ya leyó inicio.js y devuelve filas { href, titulo, detalle, cifra }; no lee ni escribe nada.
import { hoySonora } from './galeria-expira.js';

const nombres = lista => {
  const n = lista.map(x => x.cliente || x.titulo || 'Sin nombre');
  return n.length > 3 ? `${n.slice(0, 3).join(', ')} y ${n.length - 3} más` : n.join(', ');
};
const dias = f => Math.round((new Date(f + 'T12:00:00Z') - new Date(hoySonora() + 'T12:00:00Z')) / 864e5);

// eventos: [{id, ...}]; contratos, cotizaciones, cuestionarios: Map id → datos; galerias: [{id, titulo, expira}]
export function pendientesDeNegocio({ eventos, contratos, cotizaciones, cuestionarios, galerias, solicitudes }) {
  const filas = [];
  if (solicitudes?.length) filas.push({ href: '#/clientes', titulo: 'Solicitudes nuevas del formulario', detalle: `Conviértelas en evento o descártalas: ${nombres(solicitudes.map(s => ({ cliente: s.nombre })))}.`, cifra: solicitudes.length });
  const hoy = hoySonora();
  const activos = (eventos || []).filter(e => e.estado !== 'cancelado' && (!e.fecha || e.fecha >= hoy));

  if (cotizaciones) {
    const aceptadas = activos.filter(e => e.estado === 'cotizando' && cotizaciones.get(e.id)?.aceptada);
    if (aceptadas.length) filas.push({ href: '#/clientes', titulo: 'Cotizaciones aceptadas', detalle: `Pásalas a Apartado y mándales el contrato: ${nombres(aceptadas)}.`, cifra: aceptadas.length });
    const esperando = activos.filter(e => { const c = cotizaciones.get(e.id); return c && !c.aceptada; });
    if (esperando.length) filas.push({ href: '#/clientes', titulo: 'Cotizaciones sin respuesta', detalle: nombres(esperando), cifra: esperando.length });
  }
  if (contratos) {
    const sinFirma = activos.filter(e => { const c = contratos.get(e.id); return c && !c.firmado; });
    if (sinFirma.length) filas.push({ href: '#/clientes', titulo: 'Contratos sin firmar', detalle: nombres(sinFirma), cifra: sinFirma.length });
  }
  if (cuestionarios) {
    const sinContestar = activos.filter(e => e.estado === 'apartado' && cuestionarios.has(e.id) && !cuestionarios.get(e.id).enviado);
    if (sinContestar.length) filas.push({ href: '#/clientes', titulo: 'Cuestionarios sin contestar', detalle: `Eventos apartados: ${nombres(sinContestar)}.`, cifra: sinContestar.length });
  }
  if (galerias) {
    const porVencer = galerias.filter(g => g.expira && dias(g.expira) >= 0 && dias(g.expira) <= 7);
    if (porVencer.length) filas.push({ href: '#/galerias', titulo: 'Galerías por vencer', detalle: `En 7 días o menos: ${nombres(porVencer)}. Avísale al cliente que descargue sus fotos.`, cifra: porVencer.length });
    const vencidas = galerias.filter(g => g.expira && dias(g.expira) < 0);
    if (vencidas.length) filas.push({ href: '#/galerias', titulo: 'Galerías vencidas', detalle: `Si ya no las necesitas, bórralas para liberar espacio: ${nombres(vencidas)}.`, cifra: vencidas.length });
  }
  return filas;
}
