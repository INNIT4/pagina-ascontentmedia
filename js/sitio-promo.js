// Muestra "Promo" en el menú solo si hay una promo activa (sitio/promo en Firestore).
// La respuesta se guarda por sesión para no consultar en cada página.
import { promoActiva } from './promo-firestore.js';

const CLAVE = 'promo-activa';

function mostrar(activa) {
  document.querySelectorAll('[data-promo]').forEach(li => { li.hidden = !activa; });
}

async function revisar() {
  let guardada = null;
  try { guardada = sessionStorage.getItem(CLAVE); } catch { /* modo privado sin almacenamiento */ }
  if (guardada !== null) return mostrar(guardada === '1');
  let activa;
  try { activa = Boolean(await promoActiva()); } catch { return mostrar(false); } // sin red: no se guarda
  try { sessionStorage.setItem(CLAVE, activa ? '1' : '0'); } catch { /* sin almacenamiento */ }
  mostrar(activa);
}

revisar();
