// Filas editables (nombre, precio, y a veces "qué incluye") para armar los paquetes y extras de una cotización.
export function filas(contenedor, campos) {
  const agregar = (datos = {}) => {
    const fila = document.createElement('div');
    fila.className = 'cot-fila';
    campos.forEach(c => {
      const i = document.createElement(c.largo ? 'textarea' : 'input');
      if (c.largo) i.rows = 2; else i.type = c.numero ? 'number' : 'text';
      if (c.numero) { i.min = '0'; i.inputMode = 'numeric'; }
      i.placeholder = c.etiqueta; i.setAttribute('aria-label', c.etiqueta); i.dataset.k = c.k; i.maxLength = c.largo ? 400 : 80;
      i.value = datos[c.k] ?? '';
      fila.appendChild(i);
    });
    const quitar = document.createElement('button');
    quitar.type = 'button'; quitar.className = 'btn-ghost-sm'; quitar.textContent = 'Quitar';
    quitar.addEventListener('click', () => fila.remove());
    fila.appendChild(quitar);
    contenedor.appendChild(fila);
  };
  const leer = () => [...contenedor.children].map(f => Object.fromEntries(campos.map(c => {
    const v = f.querySelector(`[data-k="${c.k}"]`).value.trim();
    return [c.k, c.numero ? Math.max(0, Math.round(Number(v) || 0)) : v];
  }))).filter(d => d[campos[0].k] !== '' );
  const vaciar = () => contenedor.replaceChildren();
  return { agregar, leer, vaciar };
}
