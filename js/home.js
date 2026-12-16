// Menú móvil, índice de eventos del hero y pestañas (portafolio y testimonios).
(function () {
  // Menú móvil
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
  }

  // Pestañas accesibles: flechas, Inicio y Fin mueven el foco y la selección
  function setupTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    var first = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    if (first) select(first, false);
    return { select: select, byKey: function (key) { return root.querySelector('[role="tab"][data-key="' + key + '"]'); } };
  }
  var switchers = {};
  document.querySelectorAll('[data-switch]').forEach(function (el) { switchers[el.dataset.switch] = setupTabs(el); });

  // Botones Anterior / Siguiente del riel visible del portafolio
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-rail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // En la home: el riel de la pestaña visible. En las páginas de evento: su único riel.
      var rail = document.querySelector('#portafolio [role="tabpanel"]:not([hidden]) .rail') || document.querySelector('#portafolio .rail');
      if (rail) rail.scrollBy({ left: Number(btn.dataset.rail) * rail.clientWidth * 0.6, behavior: still ? 'auto' : 'smooth' });
    });
  });

  // Índice de eventos: cambia la foto del hero y abre su galería
  var img = document.getElementById('hero-img');
  var cap = document.getElementById('hero-cap');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.index a[data-src]'));
  var show = function (a) {
    if (!img || img.getAttribute('src') === a.dataset.src) return;
    img.src = a.dataset.src;
    img.alt = a.dataset.alt;
    img.style.objectPosition = a.dataset.pos;
    cap.textContent = a.dataset.cap;
    rows.forEach(function (r) { r.toggleAttribute('aria-current', r === a); if (r === a) r.setAttribute('aria-current', 'true'); });
  };
  var canHover = window.matchMedia('(hover: hover)').matches;
  rows.forEach(function (a) {
    if (canHover) a.addEventListener('mouseenter', function () { show(a); });
    a.addEventListener('focus', function () { if (canHover) show(a); });
    a.addEventListener('click', function () {
      var sw = switchers.portafolio;
      var tab = sw && sw.byKey(a.dataset.tab);
      if (tab) sw.select(tab, false);
    });
  });
  // Precarga las demás fotos del índice cuando la página ya cargó
  window.addEventListener('load', function () {
    rows.forEach(function (a) { var p = new Image(); p.src = a.dataset.src; });
  });
})();
