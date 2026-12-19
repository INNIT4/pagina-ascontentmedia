# Pendientes para más adelante

Cosas que se decidió dejar para después. No se hacen hasta que Ana Sofía las necesite.

## Cobro del anticipo con Mercado Pago (Fase 3, parte B)
- **Decisión (19 dic 2026):** se deja pendiente. Ana Sofía es una empresaria pequeña y sus clientes pagan por transferencia; un cobro en línea es demasiado por ahora.
- **Qué sería:** una función de Vercel (`api/`) que crea el pago en Mercado Pago (Checkout Pro) y un webhook que marca el anticipo como pagado en `eventos/<id>` (sección Clientes del admin).
- **Cuándo retomarlo:** si los clientes empiezan a pedir pagar con tarjeta, o si perseguir comprobantes de transferencia le quita tiempo.
- **Ojo:** maneja dinero real; revisar con cuidado la verificación de la firma del webhook y probar con cuentas de prueba de Mercado Pago antes de usarlo.
- Mientras tanto, el anticipo se registra a mano en Clientes y la CLABE va en la página "Cómo reservar" (también pendiente, falta el dato de Ana Sofía).

## Otros pendientes (ver también CLAUDE.md)
- Contrato con firma electrónica: necesita texto revisado por abogado.
- Aviso de privacidad: actualizar (ahora el sitio guarda cuestionarios y datos de factura).
- Página "Cómo reservar": faltan anticipo, forma de pago, política de cancelación y tiempos de entrega.
- Galería: borrar galerías y archivos, vistas previas de video.
