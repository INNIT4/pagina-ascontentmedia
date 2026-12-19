// Texto de ejemplo del contrato. Los {{campos}} se llenan con los datos del evento; cada [COMPLETAR: …] lo escribe Ana Sofía
// en el editor de la plantilla (Clientes > Texto del contrato). Mientras quede un [COMPLETAR], el admin no deja crear contratos.
// BORRADOR: debe revisarlo un abogado antes de usarse con clientes.
export const PLANTILLA = `CONTRATO DE PRESTACIÓN DE SERVICIOS FOTOGRÁFICOS

Entre [COMPLETAR: nombre completo de Ana Sofía], con nombre comercial AS Content Media (en adelante "LA FOTÓGRAFA"), y {{cliente}} (en adelante "EL CLIENTE").

1. SERVICIO
LA FOTÓGRAFA cubrirá el evento "{{tipo}}" el {{fecha}}, en {{lugar}}, en el horario {{horario}}. Paquete contratado: {{paquete}}.

2. PRECIO Y PAGOS
El precio total es de {{precio}}. EL CLIENTE entrega un anticipo de {{anticipo}} para apartar la fecha, y el saldo de {{saldo}} se paga [COMPLETAR: fecha límite del saldo, por ejemplo "a más tardar 7 días antes del evento"]. La fecha no queda apartada hasta recibir el anticipo.

3. CANCELACIÓN Y CAMBIO DE FECHA
[COMPLETAR: qué pasa con el anticipo si el cliente cancela y qué pasa si pide cambiar la fecha]

4. ENTREGA
LA FOTÓGRAFA entregará el material en una galería digital privada, protegida con un PIN, en [COMPLETAR: tiempo de entrega, por ejemplo "un máximo de 30 días después del evento"].

5. DERECHOS DE USO
LA FOTÓGRAFA conserva la autoría de las imágenes. EL CLIENTE puede usarlas y compartirlas de forma personal. LA FOTÓGRAFA podrá mostrar imágenes del evento en su portafolio y redes sociales, salvo que EL CLIENTE le pida por escrito, antes del evento, que no lo haga.

6. IMPREVISTOS
Si por enfermedad o causa de fuerza mayor LA FOTÓGRAFA no puede asistir, buscará a una persona sustituta de calidad similar o devolverá lo pagado.

7. RESPONSABILIDAD
LA FOTÓGRAFA no es responsable por condiciones fuera de su control, como la luz del lugar o las restricciones de los organizadores. Su responsabilidad se limita a lo efectivamente pagado por EL CLIENTE.

8. DATOS PERSONALES
Los datos del cliente se usan según el aviso de privacidad publicado en https://www.ascontentmedia.com/politica-privacidad.

9. FIRMA ELECTRÓNICA Y JURISDICCIÓN
Las partes aceptan que la firma trazada en pantalla por EL CLIENTE, junto con su nombre, la fecha y la hora, tiene validez como firma electrónica. Para cualquier controversia se someten a los tribunales de [COMPLETAR: ciudad y estado].`;
