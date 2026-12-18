// Tira de fotos de la portada: puntitos, arrastre con el mouse, avance automático cada 5 s y botón de pausa.
(function () {
  var tira = document.querySelector('.tira');
  if (!tira) return;
  var pista = tira.querySelector('.tira__pista');
  var items = Array.prototype.slice.call(pista.children);
  var cajaPuntos = tira.querySelector('[data-tira="puntos"]');
  var btnPausa = tira.querySelector('[data-tira="pausa"]');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pausado = quieto;
  var encima = false;
  var reloj;

  function margen() { return parseFloat(getComputedStyle(pista).scrollPaddingInlineStart) || 0; }
  function alFinal() { return pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 2; }

  // La foto que está pegada al inicio de la tira (al final, la última)
  function actual() {
    if (alFinal() && pista.scrollLeft > 0) return items.length - 1;
    var x = pista.scrollLeft + margen(), mejor = 0, dist = Infinity;
    items.forEach(function (li, i) {
      var d = Math.abs(li.offsetLeft - x);
      if (d < dist) { dist = d; mejor = i; }
    });
    return mejor;
  }

  function irA(i) { pista.scrollTo({ left: items[i].offsetLeft - margen(), behavior: quieto ? 'auto' : 'smooth' }); }
  function siguiente() { alFinal() ? irA(0) : irA(actual() + 1); }

  // Un puntito por foto
  var puntos = items.map(function (li, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tira__punto';
    b.setAttribute('aria-label', 'Foto ' + (i + 1) + ' de ' + items.length);
    b.addEventListener('click', function () { irA(i); reiniciar(); });
    cajaPuntos.appendChild(b);
    return b;
  });
  function pintarPuntos() {
    var a = actual();
    puntos.forEach(function (p, i) { p.setAttribute('aria-current', String(i === a)); });
  }
  var pendiente = false;
  pista.addEventListener('scroll', function () {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(function () { pendiente = false; pintarPuntos(); });
  }, { passive: true });

  // Arrastrar con el mouse (en celular ya se desliza con el dedo)
  var arrastre = null;
  pista.addEventListener('pointerdown', function (e) {
    reiniciar();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    arrastre = { x: e.clientX, left: pista.scrollLeft, inicio: actual(), movio: false };
    pista.setPointerCapture(e.pointerId);
  });
  pista.addEventListener('pointermove', function (e) {
    if (!arrastre) return;
    var dx = e.clientX - arrastre.x;
    if (Math.abs(dx) > 4) { arrastre.movio = true; pista.classList.add('is-arrastrando'); }
    pista.scrollLeft = arrastre.left - dx;
  });
  function soltar() {
    if (!arrastre) return;
    var movio = arrastre.movio, inicio = arrastre.inicio, dx = pista.scrollLeft - arrastre.left;
    arrastre = null;
    pista.classList.remove('is-arrastrando');
    if (!movio) return;
    // termina en la foto más cercana; con un arrastre corto, pasa a la de al lado
    var a = actual();
    if (a === inicio && Math.abs(dx) > 40) a = Math.min(Math.max(a + (dx > 0 ? 1 : -1), 0), items.length - 1);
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

  pintarPausa();
  pintarPuntos();
  reiniciar();
})();
