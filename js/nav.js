// Menú: panel en celular y submenús de Eventos y Sesiones (se abren con clic, Enter o, con mouse, al pasar).
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  var toggle = nav.querySelector('.nav__toggle');
  var drops = Array.prototype.slice.call(nav.querySelectorAll('.nav__drop'));

  var abrirPanel = function (abierto) {
    nav.classList.toggle('is-open', abierto);
    toggle.setAttribute('aria-expanded', String(abierto));
  };
  var abrirSub = function (drop, abierto) {
    drop.setAttribute('aria-expanded', String(abierto));
  };
  var cerrarSubs = function (menos) {
    drops.forEach(function (d) { if (d !== menos) abrirSub(d, false); });
  };

  if (toggle) toggle.addEventListener('click', function () { abrirPanel(toggle.getAttribute('aria-expanded') !== 'true'); });

  drops.forEach(function (drop) {
    drop.addEventListener('click', function () {
      var abierto = drop.getAttribute('aria-expanded') !== 'true';
      cerrarSubs(drop);
      abrirSub(drop, abierto);
    });
    // Al salir con Tab del grupo, su submenú se cierra
    drop.parentNode.addEventListener('focusout', function (e) {
      if (!drop.parentNode.contains(e.relatedTarget)) abrirSub(drop, false);
    });
  });

  // Esc cierra primero el submenú abierto y después el panel
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var abierto = drops.filter(function (d) { return d.getAttribute('aria-expanded') === 'true'; })[0];
    if (abierto) { abrirSub(abierto, false); abierto.focus(); return; }
    if (toggle && toggle.getAttribute('aria-expanded') === 'true') { abrirPanel(false); toggle.focus(); }
  });

  // Un clic fuera del menú cierra los submenús
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) cerrarSubs(null); });
})();
