// Visor de fotos del portafolio: abre la foto en pantalla completa,
// con anterior/siguiente (botones, flechas del teclado o deslizando) y Esc para cerrar.
const visor = document.getElementById('visor');
const foto = visor.querySelector('.visor__stage').appendChild(new Image());
foto.className = 'visor__img';
const cuenta = visor.querySelector('.visor__count');
let fotos = [];
let actual = 0;

function mostrar(i) {
  actual = (i + fotos.length) % fotos.length;
  const boton = fotos[actual];
  foto.src = boton.dataset.full;
  foto.alt = boton.querySelector('img').alt;
  cuenta.textContent = `${actual + 1} / ${fotos.length}`;
  visor.classList.toggle('visor--sola', fotos.length < 2);
}

// Las fotos llegan después desde Firestore, así que se escucha en la sección
document.getElementById('portafolio').addEventListener('click', e => {
  const boton = e.target.closest('.rail__open');
  if (!boton) return;
  // solo las fotos originales: las copias del carrusel (aria-hidden) no cuentan
  fotos = [...boton.closest('[data-event]').querySelectorAll('li:not([aria-hidden]) .rail__open')];
  mostrar(fotos.indexOf(boton));
  visor.showModal();
});

visor.querySelector('.visor__prev').addEventListener('click', () => mostrar(actual - 1));
visor.querySelector('.visor__next').addEventListener('click', () => mostrar(actual + 1));
visor.querySelector('.visor__close').addEventListener('click', () => visor.close());
// Tocar el fondo oscuro (fuera de la foto y los botones) cierra
visor.addEventListener('click', e => { if (e.target === visor || e.target.classList.contains('visor__stage')) visor.close(); });
visor.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') mostrar(actual - 1);
  if (e.key === 'ArrowRight') mostrar(actual + 1);
});
visor.addEventListener('close', () => { foto.removeAttribute('src'); fotos[actual]?.focus(); });

let inicioX = null;
visor.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
visor.addEventListener('touchend', e => {
  if (inicioX === null) return;
  const dx = e.changedTouches[0].clientX - inicioX;
  if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
  inicioX = null;
});
