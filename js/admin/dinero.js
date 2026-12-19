// Dinero de un evento: lo que falta por pagar y cómo se escribe.
export const dinero = n => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);

// Saldo = precio − pagado. Un evento cancelado no debe nada.
export const saldoDe = e => (e.estado === 'cancelado' ? 0 : Math.max(0, (Number(e.precio) || 0) - (Number(e.anticipo) || 0)));
