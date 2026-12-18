// Arma las páginas del sitio a partir de src/ y las escribe en la raíz (lo que sirve Vercel).
//   node scripts/build.mjs
// - src/partes/<nombre>.html se inserta donde la página diga <!-- @nombre --> (también dentro de otras partes).
// - src/paginas/<nombre>.html sale como <nombre>.html.
// - src/servicios/<nombre>.mjs se pinta con src/plantillas/servicio.mjs y sale como su "archivo".
// Además marca en el menú la página actual, mete el CSS dentro de cada página (scripts/css-en-linea.mjs),
// versiona los JS por contenido y lista los cuadros de foto pendientes.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cssEnLinea } from './css-en-linea.mjs';
import { fotosWebp } from './fotos-en-html.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(raiz, 'src');
const lista = dir => existsSync(dir) ? readdirSync(dir).sort() : [];

const partes = Object.fromEntries(lista(join(src, 'partes')).map(f =>
  [f.replace(/\.html$/, ''), readFileSync(join(src, 'partes', f), 'utf8').trimEnd()]));

function insertarPartes(html) {
  for (let i = 0; i < 3; i++) {
    html = html.replace(/<!-- @([\w-]+) -->/g, (m, nombre) => {
      if (!(nombre in partes)) throw new Error(`No existe la parte "${nombre}"`);
      return partes[nombre];
    });
  }
  return html;
}

// El enlace del menú que apunta a esta página (según su canonical) queda con aria-current.
function marcarActual(html) {
  const canonical = html.match(/<link rel="canonical" href="https:\/\/www\.ascontentmedia\.com([^"]*)">/);
  if (!canonical) return html;
  const ruta = canonical[1].replace(/\.html$/, '') || '/';
  return html.replace(/<header class="nav">[\s\S]*?<\/header>/, nav =>
    nav.replaceAll(`<a href="${ruta}">`, `<a href="${ruta}" aria-current="page">`));
}

// /css/... y /js/... llevan ?v=<huella del archivo>: si el archivo cambia, el navegador baja el nuevo.
function versionar(html) {
  return html.replace(/(href|src)="(\/(?:css|js)\/[^"?]+)(?:\?v=[^"]*)?"/g, (m, attr, ruta) => {
    const archivo = join(raiz, decodeURIComponent(ruta));
    if (!existsSync(archivo)) throw new Error(`Falta ${ruta}`);
    // Sin \r: git puede dejar el archivo con CRLF o LF según la rama, y la huella no debe cambiar por eso
    const huella = createHash('sha1').update(readFileSync(archivo, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
    return `${attr}="${ruta}?v=${huella}"`;
  });
}

const pendientes = [];
// waFlota: el texto del mensaje que manda el botón flotante de WhatsApp en esa página (si no, el genérico)
function escribir(archivo, fuente, waFlota) {
  let html = versionar(fotosWebp(cssEnLinea(marcarActual(insertarPartes(fuente)), raiz), raiz));
  if (waFlota) html = html.replace(/(class="wa-flota" href="https:\/\/wa\.me\/\d+\?text=)[^"]*/, (m, inicio) => inicio + waFlota);
  if (/<!-- @/.test(html)) throw new Error(`${archivo}: quedó un marcador sin reemplazar`);
  writeFileSync(join(raiz, archivo), html);
  for (const m of html.matchAll(/aria-label="Foto pendiente: ([^"]+)"/g)) pendientes.push([archivo, m[1]]);
}

for (const f of lista(join(src, 'paginas')).filter(f => f.endsWith('.html'))) {
  escribir(f, readFileSync(join(src, 'paginas', f), 'utf8'));
}

const servicios = lista(join(src, 'servicios')).filter(f => f.endsWith('.mjs'));
if (servicios.length) {
  const { render } = await import(pathToFileURL(join(src, 'plantillas', 'servicio.mjs')));
  const { renderGaleria, archivoGaleria } = await import(pathToFileURL(join(src, 'plantillas', 'galeria.mjs')));
  for (const f of servicios) {
    const datos = (await import(pathToFileURL(join(src, 'servicios', f)))).default;
    escribir(datos.archivo, render(datos), datos.wa);
    escribir(archivoGaleria(datos), renderGaleria(datos), datos.wa); // su página de galería completa
  }
}

console.log(`Listo: ${lista(join(src, 'paginas')).length} páginas y ${servicios.length} servicios.`);
console.log(`Cuadros de foto pendientes: ${pendientes.length}`);
for (const [archivo, texto] of pendientes) console.log(`  ${archivo}: ${texto}`);
