// Llena las listas de fotos (carrusel del servicio y cuadrícula de la galería) con lo que Ana Sofía sube desde admin.html
// (colección "portafolio" de Firestore). Usa la API REST: una sola petición, sin el SDK.
const URL_PORTAFOLIO =
  'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/portafolio?pageSize=100';

// Cloudinary entrega la foto ya reducida y en el mejor formato para el navegador.
const ligera = url => url.includes('res.cloudinary.com') ? url.replace('/upload/', '/upload/f_auto,q_auto,h_1080/') : url;

// La API REST envuelve cada valor en su tipo: { url: { stringValue: '...' } }
const leerItem = v => {
  const f = v.mapValue.fields;
  return { type: f.type?.stringValue, url: f.url?.stringValue, thumb: f.thumb?.stringValue, alt: f.alt?.stringValue };
};

function crearMedio(item, titulo) {
  if (item.type === 'video') {
    const video = document.createElement('video');
    video.src = item.url;
    video.controls = true;
    video.preload = 'metadata';
    if (item.thumb) video.poster = ligera(item.thumb);
    return video;
  }
  const img = document.createElement('img');
  img.src = ligera(item.url);
  img.alt = item.alt || `Foto de ${titulo} por AS Content Media`; // la descripción que pone Ana Sofía en el admin
  img.loading = 'lazy';
  img.decoding = 'async';
  // Botón que abre la foto en el visor (js/home-visor.js) en tamaño completo
  const abrir = document.createElement('button');
  abrir.type = 'button';
  abrir.className = 'rail__open';
  abrir.dataset.full = item.url.includes('res.cloudinary.com') ? item.url.replace('/upload/', '/upload/f_auto,q_auto/') : item.url;
  abrir.setAttribute('aria-label', `Ver en grande: ${img.alt}`);
  abrir.appendChild(img);
  return abrir;
}

function llenarRiel(riel, items) {
  const titulo = riel.getAttribute('aria-label').replace(/^Fotos de /, '');
  const max = Number(riel.dataset.max) || Infinity; // el riel del servicio muestra solo unas cuantas
  const conUrl = items.filter(i => i.url).slice(0, max);
  if (!conUrl.length) {
    riel.innerHTML = '<li class="rail__empty">Pronto subiremos fotos aquí.</li>';
    return;
  }
  riel.replaceChildren(...conUrl.map(item => {
    const li = document.createElement('li');
    li.appendChild(crearMedio(item, titulo));
    return li;
  }));
}

// Carrusel del servicio (la misma tira del inicio): cada foto toma su forma real (--r = ancho / alto)
// y luego arranca js/portada.js. Con menos de 2 fotos no hay vuelta ni puntitos: la foto queda al centro.
async function armarTira(riel) {
  const tira = riel.closest('.tira');
  const imgs = [...riel.querySelectorAll('img')];
  await Promise.all(imgs.map(img => {
    img.loading = 'eager'; // son pocas y la tira necesita su tamaño para centrarlas
    const lista = img.complete ? Promise.resolve() : new Promise(fin => { img.onload = img.onerror = fin; setTimeout(fin, 5000); });
    return lista.then(() => { if (img.naturalWidth) img.style.setProperty('--r', (img.naturalWidth / img.naturalHeight).toFixed(4)); });
  }));
  if (imgs.length < 2) tira.toggleAttribute('data-sola', true);
  else window.iniciarTira(tira);
}

async function cargarPortafolio() {
  const rieles = document.querySelectorAll('ul[data-event]');
  let porEvento = {};
  try {
    const res = await fetch(URL_PORTAFOLIO);
    if (!res.ok) throw new Error(res.status);
    const { documents = [] } = await res.json();
    for (const doc of documents) {
      const clave = doc.name.split('/').pop();
      porEvento[clave] = (doc.fields?.items?.arrayValue?.values || []).map(leerItem);
    }
  } catch {
    porEvento = {}; // sin conexión o sin permiso: cada riel muestra su aviso
  }
  rieles.forEach(riel => {
    llenarRiel(riel, porEvento[riel.dataset.event] || []);
    if (riel.classList.contains('tira__pista')) armarTira(riel);
  });
  // Para las fotos que cambian solas en "Así trabajamos" (js/servicio-trabajo.js)
  document.dispatchEvent(new CustomEvent('portafolio', { detail: { porEvento, ligera } }));
}

// Igual que la home anterior: se carga cuando el portafolio está por entrar en pantalla.
const seccion = document.getElementById('portafolio');
const observador = new IntersectionObserver(entradas => {
  if (!entradas[0].isIntersecting) return;
  observador.disconnect();
  cargarPortafolio();
}, { rootMargin: '600px' });
observador.observe(seccion);
