// Qué panel se ve según la dirección: #/ (Inicio), #/portafolio, #/portafolio/<servicio>, #/blog, #/blog/nueva, #/promo, #/fechas, #/clientes, #/galerias, #/minisesiones.
// Al recargar la página se queda en la misma sección.
import { EVENTOS } from './eventos.js';
import { abrirInicio } from './inicio.js';
import { abrirPortafolio } from './portafolio.js';
import { abrirEvento } from './evento.js';
import { abrirBlog } from './blog.js';
import { abrirPromo } from './promo.js';
import { abrirFechas } from './fechas.js';
import { abrirClientes } from './clientes.js';
import { abrirGalerias } from './galerias.js';
import { abrirMinisesiones } from './minisesiones.js';

const TITULOS = { inicio: 'Panel', portafolio: 'Portafolio', blog: 'Blog', promo: 'Promo', fechas: 'Fechas', clientes: 'Clientes', galerias: 'Galerías', minisesiones: 'Mini sesiones' };

function mostrar(panel) {
  document.querySelectorAll('.panel').forEach(p => { p.hidden = p.id !== `panel-${panel}`; });
}

function marcarMenu(seccion) {
  document.querySelectorAll('[data-seccion]').forEach(a => {
    if (a.dataset.seccion === seccion) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

async function ir() {
  const [, seccion = '', sub] = location.hash.split('/');
  const nombre = seccion || 'inicio';
  if (!TITULOS[nombre] || (nombre === 'portafolio' && sub && !EVENTOS[sub])) {
    location.replace('#/');
    return;
  }
  marcarMenu(nombre);
  document.title = `${TITULOS[nombre]} — AS Content Media`;
  window.scrollTo(0, 0);

  if (nombre === 'inicio') { mostrar('inicio'); return abrirInicio(); }
  if (nombre === 'portafolio' && sub) { mostrar('evento'); return abrirEvento(sub); }
  if (nombre === 'portafolio') { mostrar('portafolio'); return abrirPortafolio(); }
  if (nombre === 'promo') { mostrar('promo'); return abrirPromo(); }
  if (nombre === 'fechas') { mostrar('fechas'); return abrirFechas(); }
  if (nombre === 'galerias') { mostrar('galerias'); return abrirGalerias(); }
  if (nombre === 'minisesiones') { mostrar('minisesiones'); return abrirMinisesiones(); }
  if (nombre === 'clientes') {
    mostrar('clientes');
    await abrirClientes();
    if (sub === 'nuevo') document.getElementById('clientesNuevo').click();
    return;
  }
  mostrar('blog');
  await abrirBlog();
  if (sub === 'nueva') document.getElementById('blogNueva').click();
}

export function iniciarRutas() {
  window.addEventListener('hashchange', ir);
  ir();
}
