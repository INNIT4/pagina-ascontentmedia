# Galerías de entrega (Backblaze B2)

Las fotos originales viven en un bucket privado de Backblaze B2. El sitio solo da enlaces temporales:
- `api/galeria/crear` (admin): crea la galería y su PIN de 10 letras y números.
- `api/galeria/subir` (admin): registra archivos y da enlaces para subirlos directo a Backblaze.
- `api/galeria/abrir` (cliente): valida PIN y da enlaces de 2 horas para ver y descargar.
- Admin: `#/galerias` (`js/admin/galerias.js`). Cliente: `/entrega?g=<id>` (`js/entrega.js`, ZIP en `js/entrega-zip.js`).
- Las favoritas del cliente se guardan en `galerias/<id>/_favoritos.json`, aparte de la lista de archivos (`_galeria.json`), para que el cliente nunca reescriba lo que maneja el admin.
- Firestore `galerias/<id>` (solo admin) guarda título, PIN y total para dárselos al cliente.

## Configurar (una sola vez)
1. **Bucket**: en Backblaze crea un bucket **privado**. En su detalle copia el *Endpoint* (ej. `s3.us-west-004.backblazeb2.com`); la región es la parte de en medio (`us-west-004`).
2. **Llave de aplicación**: App Keys → Add a New Application Key, **solo para ese bucket**, con lectura y escritura. No uses la Master Application Key. Guarda el `keyID` y el `applicationKey` (se muestra una vez).
3. **CORS del bucket** (para subir y para armar el ZIP desde el navegador). La pantalla web de Backblaze solo permite GET/HEAD, así que se pone con la API: `node scripts/b2-cors.mjs` (instrucciones dentro del archivo; pide la Master Application Key en variables de entorno, que conviene regenerar después). Aplica:
   - Origen permitido: `https://www.ascontentmedia.com`
   - Operaciones: `s3_get`, `s3_put`, `s3_head`
   - Encabezados permitidos: `*`; Expuestos: `ETag`; Máximo: `3600`
4. **Vercel** → Settings → Environment Variables (Production y Preview): `B2_KEY_ID`, `B2_APP_KEY`, `B2_BUCKET` (nombre), `B2_ENDPOINT`, `B2_REGION`. Después hay que redesplegar.
5. Pegar `firestore.rules` en la consola de Firebase (agrega `galerias`).

## Antes de cancelar Pixieset
- Prueba chica: una galería de 50 a 100 fotos, abierta y descargada en un iPhone y en un Android.
- Llevar 2 o 3 eventos reales en paralelo con Pixieset.

## Límites conocidos
- No hay borrar galería ni borrar archivos todavía (los archivos siguen ocupando espacio en el bucket).
- Los intentos de PIN se limitan en memoria de cada instancia (8 en 15 minutos): frena adivinar, pero quien tenga el enlace puede bloquear un rato a otro que lo tenga.
- El ZIP se arma en el navegador en partes de ~40 archivos u ~800 MB. En iPhone puede fallar con archivos muy pesados; queda la descarga foto por foto.
- Los videos se reproducen en la galería con el original (sin recomprimir) y su vista previa sale de un cuadro del video, sacado en el navegador al subirlo. Si ese navegador no sabe leer el formato (ej. algunos .MOV de iPhone en Chrome), la tarjeta queda sin imagen, pero el video se ve y se descarga igual. Funcionan mejor los .MP4 (H.264). Cada reproducción gasta descarga del tope diario de Backblaze.
- Las pruebas de firma (contra el ejemplo oficial de AWS), de sesión y del flujo se hicieron sin Backblaze real; la primera prueba con la cuenta real está pendiente.
