// Enlaces temporales (firma AWS SigV4) para Backblaze B2 por su API compatible con S3. Sin librerías.
// Variables de entorno en Vercel: B2_KEY_ID, B2_APP_KEY, B2_BUCKET, B2_ENDPOINT (ej. s3.us-west-004.backblazeb2.com), B2_REGION (ej. us-west-004).
const crypto = require('crypto');

const hmac = (clave, texto) => crypto.createHmac('sha256', clave).update(texto).digest();
const sha = texto => crypto.createHash('sha256').update(texto).digest('hex');
// RFC 3986: lo que encodeURIComponent deja pasar y S3 no
const codificar = t => encodeURIComponent(t).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

function configuracion() {
  const { B2_KEY_ID, B2_APP_KEY, B2_BUCKET, B2_ENDPOINT, B2_REGION } = process.env;
  if (!B2_KEY_ID || !B2_APP_KEY || !B2_BUCKET || !B2_ENDPOINT || !B2_REGION) throw new Error('Faltan las variables de Backblaze en Vercel');
  return { id: B2_KEY_ID, secreto: B2_APP_KEY, bucket: B2_BUCKET, host: B2_ENDPOINT, region: B2_REGION };
}

// Devuelve la URL firmada. metodo: 'GET' | 'PUT' | 'HEAD'. La clave es la ruta dentro del bucket.
// extra: parámetros firmados que cambian la respuesta, ej. { 'response-content-disposition': 'attachment; filename="a.jpg"' }
function firmar({ metodo = 'GET', clave, segundos = 3600, cfg = configuracion(), fecha = new Date(), estilo = 'ruta', extra = {} }) {
  const iso = fecha.toISOString().replace(/[-:]|\.\d{3}/g, ''); // 20130524T000000Z
  const dia = iso.slice(0, 8);
  const alcance = `${dia}/${cfg.region}/s3/aws4_request`;
  // estilo 'ruta': host/bucket/clave (Backblaze). estilo 'host': bucket.host/clave (solo para la prueba con el ejemplo de AWS).
  const host = estilo === 'host' ? `${cfg.bucket}.${cfg.host}` : cfg.host;
  const ruta = (estilo === 'host' ? '/' : `/${cfg.bucket}/`) + clave.split('/').map(codificar).join('/');
  const consulta = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${cfg.id}/${alcance}`,
    'X-Amz-Date': iso,
    'X-Amz-Expires': String(segundos),
    'X-Amz-SignedHeaders': 'host',
    ...extra,
  };
  const texto = Object.keys(consulta).sort().map(k => `${codificar(k)}=${codificar(consulta[k])}`).join('&');
  const canonica = [metodo, ruta, texto, `host:${host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const aFirmar = ['AWS4-HMAC-SHA256', iso, alcance, sha(canonica)].join('\n');
  const llave = hmac(hmac(hmac(hmac('AWS4' + cfg.secreto, dia), cfg.region), 's3'), 'aws4_request');
  const firma = crypto.createHmac('sha256', llave).update(aFirmar).digest('hex');
  return `https://${host}${ruta}?${texto}&X-Amz-Signature=${firma}`;
}

module.exports = { firmar, configuracion };
