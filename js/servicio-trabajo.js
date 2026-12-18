// "Así trabajamos": cambia el cuadro pendiente por fotos del admin que se van turnando solas (fundido cada 4 s).
// Las fotos llegan con el evento "portafolio" que lanza js/home-portafolio.js. Con movimiento reducido se queda la primera.
const caja = document.querySelector('[data-fotos-trabajo]');
const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('portafolio', e => {
  if (!caja) return;
  const { porEvento, ligera } = e.detail;
  const fotos = (porEvento[caja.dataset.fotosTrabajo] || []).filter(i => i.type !== 'video' && i.url).slice(0, 6);
  if (!fotos.length) return; // sin fotos: se queda el cuadro pendiente

  const imgs = fotos.map((f, i) => {
    const img = document.createElement('img');
    img.src = ligera(f.url);
    img.alt = '';
    img.decoding = 'async';
    if (i === 0) img.classList.add('is-visible');
    return img;
  });
  caja.replaceChildren(...imgs);
  if (imgs.length < 2 || quieto) return;

  let actual = 0;
  setInterval(() => {
    imgs[actual].classList.remove('is-visible');
    actual = (actual + 1) % imgs.length;
    imgs[actual].classList.add('is-visible');
  }, 4000);
}, { once: true });
