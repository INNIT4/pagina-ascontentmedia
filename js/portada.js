// Tira de fotos (portada del inicio y carrusel de cada servicio): da la vuelta sin fin (siempre hay una foto a cada lado
// de la del centro), puntitos, arrastre con el mouse, avance automático cada 5 s y botón de pausa.
// Las tiras con data-tira-espera se llenan después (fotos del admin) y las arranca js/home-portafolio.js con window.iniciarTira.
(function () {
function iniciarTira(tira) {
  var pista = tira.querySelector('.tira__pista');
  var originales = Array.prototype.slice.call(pista.children);
  var N = originales.length;
  var cajaPuntos = tira.querySelector('[data-tira="puntos"]');
  var btnPausa = tira.querySelector('[data-tira="pausa"]');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pausado = quieto;
  var encima = false;
  var arrastre = null;
  var reloj;

  // Una copia de todas las fotos antes y otra después: al llegar a una copia se salta sin animación a la original
  function copias() {
    var f = document.createDocumentFragment();
    originales.forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.inert = true;
      c.querySelectorAll('img').forEach(function (img) { img.removeAttribute('fetchpriority'); img.loading = 'lazy'; });
      f.appendChild(c);
    });
    return f;
  }
  pista.insertBefore(copias(), pista.firstChild);
  pista.appendChild(copias());
  var items = Array.prototype.slice.call(pista.children); // copias, originales, copias

  function centroDe(li) { return li.offsetLeft + li.offsetWidth / 2; }
  function actual() {
    var c = pista.scrollLeft + pista.clientWidth / 2, mejor = 0, dist = Infinity;
    items.forEach(function (li, i) {
      var d = Math.abs(centroDe(li) - c);
      if (d < dist) { dist = d; mejor = i; }
    });
    return mejor;
  }
  function irA(i, sinAnimar) {
    i = Math.min(Math.max(i, 0), items.length - 1);
    pista.scrollTo({ left: centroDe(items[i]) - pista.clientWidth / 2, behavior: sinAnimar || quieto ? 'auto' : 'smooth' });
  }
  function siguiente() { irA(actual() + 1); }

  // Si la tira quedó en una copia, pasa a la foto original equivalente (se ve igual, así que no se nota)
  function normalizar() {
    if (arrastre) return;
    var a = actual();
    if (a < N) irA(a + N, true);
    else if (a >= 2 * N) irA(a - N, true);
  }

  // Un puntito por foto
  var puntos = originales.map(function (li, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tira__punto';
    b.setAttribute('aria-label', 'Foto ' + (i + 1) + ' de ' + N);
    b.addEventListener('click', function () { irA(N + i); reiniciar(); });
    cajaPuntos.appendChild(b);
    return b;
  });
  function pintarPuntos() {
    var a = actual() % N;
    puntos.forEach(function (p, i) { p.setAttribute('aria-current', String(i === a)); });
  }

  var pendiente = false, espera;
  pista.addEventListener('scroll', function () {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(function () { pendiente = false; pintarPuntos(); });
    }
    clearTimeout(espera);
    espera = setTimeout(normalizar, 150);
  }, { passive: true });

  // Arrastrar con el mouse (en celular ya se desliza con el dedo)
  pista.addEventListener('pointerdown', function (e) {
    reiniciar();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    arrastre = { x: e.clientX, left: pista.scrollLeft, inicio: actual(), movio: false, id: e.pointerId };
  });
  pista.addEventListener('pointermove', function (e) {
    if (!arrastre) return;
    var dx = e.clientX - arrastre.x;
    // la captura empieza hasta que de verdad arrastra, para que un clic normal siga llegando a la foto (visor)
    if (!arrastre.movio && Math.abs(dx) > 4) { arrastre.movio = true; pista.classList.add('is-arrastrando'); pista.setPointerCapture(arrastre.id); }
    pista.scrollLeft = arrastre.left - dx;
  });
  function soltar() {
    if (!arrastre) return;
    var movio = arrastre.movio, inicio = arrastre.inicio, dx = pista.scrollLeft - arrastre.left;
    arrastre = null;
    pista.classList.remove('is-arrastrando');
    if (!movio) return;
    // el clic que sigue a un arrastre no abre la foto
    var tapar = function (ev) { ev.stopPropagation(); ev.preventDefault(); };
    pista.addEventListener('click', tapar, true);
    setTimeout(function () { pista.removeEventListener('click', tapar, true); }, 0);
    // termina en la foto más cercana; con un arrastre corto, pasa a la de al lado
    var a = actual();
    if (a === inicio && Math.abs(dx) > 40) a += dx > 0 ? 1 : -1;
    irA(a);
  }
  pista.addEventListener('pointerup', soltar);
  pista.addEventListener('pointercancel', soltar);
  pista.addEventListener('dragstart', function (e) { e.preventDefault(); });

  function reiniciar() {
    clearInterval(reloj);
    reloj = setInterval(function () {
      if (!pausado && !encima && !document.hidden) siguiente();
    }, 5000);
  }

  function pintarPausa() {
    tira.toggleAttribute('data-pausado', pausado);
    btnPausa.setAttribute('aria-label', pausado ? 'Reanudar el avance de las fotos' : 'Pausar el avance de las fotos');
  }
  btnPausa.addEventListener('click', function () { pausado = !pausado; pintarPausa(); reiniciar(); });

  // Mientras la persona mira o usa la tira, no avanza sola
  pista.addEventListener('pointerenter', function () { encima = true; });
  pista.addEventListener('pointerleave', function () { encima = false; });
  tira.addEventListener('focusin', function () { encima = true; });
  tira.addEventListener('focusout', function () { encima = false; });

  // Al cambiar el tamaño de la ventana, vuelve a centrar la foto actual
  var reacomodo;
  window.addEventListener('resize', function () {
    clearTimeout(reacomodo);
    reacomodo = setTimeout(function () { irA(N + actual() % N, true); }, 150);
  });

  irA(N, true); // empieza en la primera foto, con la última asomando a la izquierda
  pintarPausa();
  pintarPuntos();
  reiniciar();
}

window.iniciarTira = iniciarTira;
document.querySelectorAll('.tira:not([data-tira-espera])').forEach(iniciarTira);
})();
