// Inicio del admin: datos de cada sección, portafolio reciente y pendientes. Solo lee; no cambia nada.
import { db } from '../firebase-config.js';
import { collection, getDocs, doc, getDoc } from 'https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js';
import { leerPortafolio, fotoDe, miniatura } from './eventos.js';
import { ICONOS } from './iconos.js';
import { dinero, saldoDe } from './dinero.js';
import { pendientesDeNegocio } from './pendientes.js';

const $ = id => document.getElementById(id);
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const fechaCorta = iso => new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });

function fila({ href, foto, titulo, detalle, numeros, cifra }) {
  const a = document.createElement('a');
  a.className = 'fila';
  a.href = href;
  if (foto !== undefined) {
    const img = document.createElement('img');
    img.className = 'fila__foto';
    img.alt = '';
    img.loading = 'lazy';
    if (foto) img.src = miniatura(foto, 144);
    a.appendChild(img);
  }
  const texto = document.createElement('span');
  texto.className = 'fila__texto';
  const fuerte = document.createElement('strong');
  fuerte.textContent = titulo;
  const chico = document.createElement('small');
  chico.textContent = detalle;
  texto.append(fuerte, chico);
  if (numeros) {
    const n = document.createElement('span');
    n.className = 'fila__numeros';
    n.innerHTML = numeros;
    texto.appendChild(n);
  }
  a.appendChild(texto);
  if (cifra !== undefined) {
    const c = document.createElement('span');
    c.className = 'fila__cifra';
    c.textContent = cifra;
    a.appendChild(c);
  }
  const li = document.createElement('li');
  li.appendChild(a);
  return li;
}

function quieta(texto) {
  const li = document.createElement('li');
  li.className = 'fila fila--quieta';
  li.textContent = texto;
  return li;
}

function cargandoFilas(lista, n) {
  lista.replaceChildren(...Array.from({ length: n }, () => {
    const li = document.createElement('li');
    li.className = 'fila fila--cargando';
    li.innerHTML = '<span class="fila__texto"><span class="cargando" style="width:55%"></span><span class="cargando" style="width:35%"></span></span>';
    return li;
  }));
}

export async function abrirInicio() {
  $('inicioFecha').textContent = new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  const DATOS = ['datoPortafolio', 'datoBlog', 'datoPromo', 'datoFechas', 'datoClientes', 'datoGalerias'];
  DATOS.forEach(id => { $(id).textContent = ''; $(id).classList.add('cargando'); });
  cargandoFilas($('inicioRecientes'), 4);
  cargandoFilas($('inicioPendientes'), 2);

  const porId = c => getDocs(collection(db, c)).then(s => new Map(s.docs.map(d => [d.id, d.data()])));
  const [portafolio, blog, promo, fechas, clientes, galerias, contratos, cotizaciones, cuestionarios, solicitudes] = await Promise.allSettled([
    leerPortafolio(),
    getDocs(collection(db, 'blog')).then(s => s.docs.map(d => d.data())),
    getDoc(doc(db, 'sitio', 'promo')).then(s => (s.exists() ? s.data() : {})),
    getDocs(collection(db, 'disponibilidad')).then(s => s.docs.flatMap(d => d.data().fechas || [])),
    getDocs(collection(db, 'eventos')).then(s => s.docs.map(d => ({ id: d.id, ...d.data() }))),
    getDocs(collection(db, 'galerias')).then(s => s.docs.map(d => ({ id: d.id, ...d.data() }))),
    porId('contratos'), porId('cotizaciones'), porId('cuestionarios'),
    getDocs(collection(db, 'solicitudes')).then(s => s.docs.map(d => d.data())),
  ]);
  DATOS.forEach(id => $(id).classList.remove('cargando'));

  pintarPortafolio(portafolio);
  const borradores = blog.status === 'fulfilled' ? blog.value.filter(e => !e.publicado).length : 0;
  if (blog.status === 'fulfilled') {
    const pub = blog.value.length - borradores;
    $('datoBlog').textContent = blog.value.length
      ? `${plural(pub, 'publicada', 'publicadas')} · ${plural(borradores, 'borrador', 'borradores')}`
      : 'Aún no hay entradas';
  } else $('datoBlog').textContent = 'No se pudo cargar';
  $('datoPromo').textContent = promo.status === 'fulfilled'
    ? (promo.value.activa ? `Activa: ${promo.value.titulo || 'sin título'}` : 'Apagada: no se ve en el sitio')
    : 'No se pudo cargar';
  if (fechas.status === 'fulfilled') {
    const hoy = new Date().toLocaleDateString('en-CA');
    const proximas = fechas.value.filter(f => f >= hoy).length;
    $('datoFechas').textContent = proximas ? `${plural(proximas, 'fecha apartada', 'fechas apartadas')} por venir` : 'Sin fechas apartadas';
  } else $('datoFechas').textContent = 'No se pudo cargar';

  const eventos = clientes.status === 'fulfilled' ? clientes.value : null;
  const hoyIso = new Date().toLocaleDateString('en-CA');
  const proximos = eventos ? eventos.filter(e => e.estado !== 'cancelado' && e.fecha && e.fecha >= hoyIso).sort((a, b) => a.fecha.localeCompare(b.fecha)) : [];
  $('datoClientes').textContent = eventos ? (proximos.length ? plural(proximos.length, 'evento próximo', 'eventos próximos') : 'Sin eventos próximos') : 'No se pudo cargar';

  $('datoGalerias').textContent = galerias.status === 'fulfilled' ? (galerias.value.length ? plural(galerias.value.length, 'galería', 'galerías') : 'Aún no hay galerías') : 'No se pudo cargar';

  const ok = r => (r.status === 'fulfilled' ? r.value : null);
  const negocio = pendientesDeNegocio({ eventos, contratos: ok(contratos), cotizaciones: ok(cotizaciones), cuestionarios: ok(cuestionarios), galerias: ok(galerias), solicitudes: ok(solicitudes) });
  pintarPendientes(ok(portafolio), borradores, eventos, proximos, negocio);
}

function pintarPortafolio(res) {
  const lista = $('inicioRecientes');
  if (res.status !== 'fulfilled') {
    $('datoPortafolio').textContent = 'No se pudo cargar';
    lista.replaceChildren(quieta('No se pudo cargar el portafolio. Revisa tu conexión y recarga la página.'));
    return;
  }
  const servicios = res.value;
  const total = servicios.reduce((s, e) => s + e.items.length, 0);
  const conFotos = servicios.filter(e => e.items.length).length;
  $('datoPortafolio').textContent = `${plural(total, 'archivo', 'archivos')} en ${conFotos} de ${servicios.length} servicios`;

  const recientes = servicios.filter(e => e.items.length).sort((a, b) => b.ultima.localeCompare(a.ultima)).slice(0, 4);
  if (!recientes.length) {
    lista.replaceChildren(quieta('Todavía no hay fotos. Entra a Portafolio y elige un servicio para subir las primeras.'));
    return;
  }
  lista.replaceChildren(...recientes.map(e => fila({
    href: `#/portafolio/${e.clave}`,
    foto: fotoDe(e),
    titulo: e.titulo,
    detalle: e.ultima ? `Actualizado el ${fechaCorta(e.ultima)}` : 'Sin fecha',
    numeros: `<span>${ICONOS.foto}${e.fotos}</span>` + (e.videos ? `<span>${ICONOS.video}${e.videos}</span>` : ''),
  })));
}

function pintarPendientes(servicios, borradores, eventos, proximos, negocio) {
  const lista = $('inicioPendientes');
  const filas = negocio.map(fila); // lo del negocio primero: es lo que espera respuesta de alguien
  if (eventos) {
    const conSaldo = eventos.filter(e => saldoDe(e) > 0);
    if (conSaldo.length) filas.push(fila({
      href: '#/clientes',
      titulo: 'Saldos por cobrar',
      detalle: `${dinero(conSaldo.reduce((s, e) => s + saldoDe(e), 0))} en total`,
      cifra: conSaldo.length,
    }));
    if (proximos[0]) {
      const dias = Math.round((new Date(proximos[0].fecha + 'T12:00:00') - new Date(new Date().toLocaleDateString('en-CA') + 'T12:00:00')) / 864e5);
      filas.push(fila({
        href: '#/clientes',
        titulo: 'Próximo evento',
        detalle: `${proximos[0].cliente || 'Sin nombre'} · ${proximos[0].tipo || ''}`,
        cifra: dias === 0 ? 'Hoy' : dias === 1 ? 'Mañana' : `${dias} días`,
      }));
    }
  }
  if (servicios) {
    const sinDesc = servicios.reduce((s, e) => s + e.sinDescripcion, 0);
    if (sinDesc) {
      const peor = [...servicios].sort((a, b) => b.sinDescripcion - a.sinDescripcion)[0];
      $('accionDescribir').href = `#/portafolio/${peor.clave}`;
      filas.push(fila({
        href: `#/portafolio/${peor.clave}`,
        titulo: 'Fotos sin descripción',
        detalle: `Google las lee para entender tus fotos. Empieza por ${peor.titulo}.`,
        cifra: sinDesc,
      }));
    }
    const vacios = servicios.filter(e => !e.items.length);
    if (vacios.length) filas.push(fila({
      href: `#/portafolio/${vacios[0].clave}`,
      titulo: 'Servicios sin fotos',
      detalle: vacios.map(e => e.titulo).join(', '),
      cifra: vacios.length,
    }));
  }
  if (borradores) filas.push(fila({
    href: '#/blog',
    titulo: 'Borradores del blog',
    detalle: 'Entradas guardadas que aún no se publican.',
    cifra: borradores,
  }));
  lista.replaceChildren(...(filas.length ? filas : [quieta('Todo al día. No hay nada pendiente.')]));
}
