# Pendientes para más adelante

Cosas que falta hacer o que se decidió dejar para después. Última revisión: 23 dic 2026.

## Cobro del anticipo con Mercado Pago (Fase 3, parte B)
- **Decisión (19 dic 2026):** se deja pendiente. Ana Sofía es una empresaria pequeña y sus clientes pagan por transferencia; un cobro en línea es demasiado por ahora.
- **Qué sería:** una función de Vercel (`api/`) que crea el pago en Mercado Pago (Checkout Pro) y un webhook que marca el anticipo como pagado en `eventos/<id>` (sección Clientes del admin).
- **Cuándo retomarlo:** si los clientes empiezan a pedir pagar con tarjeta, o si perseguir comprobantes de transferencia le quita tiempo.
- **Ojo:** maneja dinero real; revisar con cuidado la verificación de la firma del webhook y probar con cuentas de prueba de Mercado Pago antes de usarlo.
- Mientras tanto, el anticipo se registra a mano en Clientes y la CLABE va en la página "Cómo reservar" (también pendiente, falta el dato de Ana Sofía).

## Depende de Ana Sofía
- **Contrato:** completar los `[COMPLETAR: …]` de la plantilla (Clientes > Texto del contrato): su nombre completo, fecha límite del saldo, política de cancelación y cambio de fecha, tiempo de entrega y ciudad. Después, que un abogado revise el texto antes de usarlo con clientes.
- **Aviso de privacidad:** actualizarlo (nombre completo, domicilio, correo). Importa más porque el sitio ya guarda cuestionarios, datos de factura, contratos y firmas.
- **Página "Cómo reservar":** faltan porcentaje de anticipo, forma de pago o CLABE, política de cancelación y tiempos de entrega.
- Datos del sitio (ver CLAUDE.md): fotos de quinceañeras, maternidad, familia y parejas; "Mi historia"; blog; descripciones de las 27 fotos del portafolio; perfil de Google Business.
- Decisión abierta: si los 5 testimonios del inicio son de clientes reales.

## Operación (Backblaze y pruebas)
- Subir los topes diarios de Backblaze (hace falta una tarjeta) antes de usar las galerías con clientes reales. Hoy están en $0.00, es decir, el límite gratis: 10 GB, 1 GB/día de descarga y 2,500 transacciones/día.
- Poner el ciclo de vida del bucket en "Keep only the last version of the file".
- Regenerar la llave maestra de Backblaze y recrear la llave `sitio-galerias` (se pegaron en un chat).
- Probar en iPhone y Android una galería de 50 a 100 fotos.
- Correr 2 o 3 eventos reales con la galería propia antes de cancelar Pixieset.
- Confirmar con la cuenta real que funcionan quitar archivos, borrar galería y favoritas (solo se probó subir, descargar y video).
- Probar con la cuenta real lo último que se construyó: firmar un contrato, aceptar una cotización, cambiar la etapa de un evento, ver visitas y descargas de una galería y su fecha de vencimiento. Requiere haber pegado `firestore.rules` completo en la consola de Firebase.

## Ideas opcionales
- Regla de Firestore para que la vigencia de una cotización también se aplique en el servidor (hoy solo la revisa la página y el admin avisa si la aceptaron tarde).
- Firma del contrato por una función del servidor, para que la hora y la huella no las ponga el dispositivo del cliente.
- Guardar una galería como plantilla, soporte RAW, aviso de galerías por vencer en el Inicio del admin.
- Campañas de email: probablemente no hacen falta, el WhatsApp ya cubre lo que ella necesita.

## Ya hecho (no repetir)
- Galerías: borrar archivos y galerías, vistas previas y reproducción de video, favoritas, marca de agua, PIN de 10 caracteres, contadores de visitas y descargas, fecha de vencimiento.
- Clientes: vista por etapas, contrato con firma, cotizaciones con paquetes y extras.
