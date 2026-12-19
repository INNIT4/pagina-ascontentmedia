// Pone en el bucket de Backblaze las reglas CORS que necesita la galería (subir y descargar desde el navegador).
// La pantalla web de Backblaze solo deja GET/HEAD; para PUT hace falta la API. Se corre una vez:
//   $env:B2_ADMIN_KEY_ID="..."; $env:B2_ADMIN_KEY="..."; node scripts/b2-cors.mjs
// Necesita una llave con permiso writeBuckets (la Master Application Key). No se guarda en ningún lado.
const { B2_ADMIN_KEY_ID: id, B2_ADMIN_KEY: clave } = process.env;
const BUCKET_ID = process.env.B2_BUCKET_ID || '3c6e445557a988dea7230e17';
const ORIGEN = process.env.B2_ORIGEN || 'https://www.ascontentmedia.com';
if (!id || !clave) { console.error('Faltan B2_ADMIN_KEY_ID y B2_ADMIN_KEY.'); process.exit(1); }

const auth = await fetch('https://api.backblazeb2.com/b2api/v3/b2_authorize_account', {
  headers: { Authorization: 'Basic ' + Buffer.from(id + ':' + clave).toString('base64') },
});
const sesion = await auth.json();
if (!auth.ok) { console.error('No se pudo entrar a Backblaze:', sesion.message || auth.status); process.exit(1); }

const res = await fetch(sesion.apiInfo.storageApi.apiUrl + '/b2api/v3/b2_update_bucket', {
  method: 'POST',
  headers: { Authorization: sesion.authorizationToken, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    accountId: sesion.accountId,
    bucketId: BUCKET_ID,
    corsRules: [{
      corsRuleName: 'sitio-web',
      allowedOrigins: [ORIGEN],
      allowedOperations: ['s3_get', 's3_head', 's3_put'],
      allowedHeaders: ['*'],
      exposeHeaders: ['ETag'],
      maxAgeSeconds: 3600,
    }],
  }),
});
const datos = await res.json();
if (!res.ok) { console.error('Backblaze rechazó el cambio:', datos.message || res.status); process.exit(1); }
console.log('Listo. Reglas CORS del bucket:', JSON.stringify(datos.corsRules));
