// Tira de fotos de la portada: botones Anterior / Siguiente, avance automático cada 5 s y botón de pausa.
(function () {
  var tira = document.querySelector('.tira');
  if (!tira) return;
  var pista = tira.querySelector('.tira__pista');
  var items = Array.prototype.slice.call(pista.children);
  var btnPausa = tira.querySelector('[data-tira="pausa"]');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pausado = quieto;
  var encima = false;
  var reloj;

  function margen() { return parseFloat(getComputedStyle(pista).scrollPaddingInlineStart) || 0; }
  function alFinal() { return pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 2; }

  // La foto que está pegada al inicio de la tira
  function actual() {
    var x = pista.scrollLeft + margen(), mejor = 0, dist = Infinity;
    items.forEach(function (li, i) {
      var d = Math.abs(li.offsetLeft - x);
      if (d < dist) { dist = d; mejor = i; }
    });
    return mejor;
  }

  function ir(left) { pista.scrollTo({ left: left, behavior: quieto ? 'auto' : 'smooth' }); }
  function siguiente() { alFinal() ? ir(0) : ir(items[actual() + 1].offsetLeft - margen()); }
  function anterior() { actual() === 0 ? ir(pista.scrollWidth) : ir(items[actual() - 1].offsetLeft - margen()); }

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

  tira.querySelector('[data-tira="ant"]').addEventListener('click', function () { anterior(); reiniciar(); });
  tira.querySelector('[data-tira="sig"]').addEventListener('click', function () { siguiente(); reiniciar(); });
  btnPausa.addEventListener('click', function () { pausado = !pausado; pintarPausa(); reiniciar(); });

  // Mientras la persona mira o usa la tira, no avanza sola
  pista.addEventListener('pointerenter', function () { encima = true; });
  pista.addEventListener('pointerleave', function () { encima = false; });
  pista.addEventListener('pointerdown', reiniciar);
  tira.addEventListener('focusin', function () { encima = true; });
  tira.addEventListener('focusout', function () { encima = false; });

  pintarPausa();
  reiniciar();
})();
