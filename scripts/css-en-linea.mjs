// Junta las hojas de estilo locales de una página en un solo <style> dentro del HTML.
// Así el navegador no espera 12 a 15 archivos CSS antes de pintar (era lo que más retrasaba la primera foto).
// Los @import se reemplazan por el archivo importado y se quitan los comentarios.
import { readFileSync, existsSync } from 'node:fs';
import { join, posix } from 'node:path';

const LINK = /[ \t]*<link rel="stylesheet" href="(\/css\/[^"?]+)(?:\?v=[^"]*)?">\r?\n?/g;

function leer(raiz, ruta) {
  const archivo = join(raiz, ruta);
  if (!existsSync(archivo)) throw new Error(`Falta ${ruta}`);
  return readFileSync(archivo, 'utf8')
    .replace(/@import url\("([^"]+)"\);?/g, (m, rel) => leer(raiz, posix.join(posix.dirname(ruta), rel)));
}

const limpiar = css => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\r/g, '').replace(/\n\s*\n+/g, '\n').trim();

export function cssEnLinea(html, raiz) {
  const rutas = [...html.matchAll(LINK)].map(m => m[1]);
  if (!rutas.length) return html;
  const css = limpiar(rutas.map(r => leer(raiz, r)).join('\n'));
  let puesto = false;
  return html.replace(LINK, () => {
    if (puesto) return '';
    puesto = true;
    return `  <style>\n${css}\n  </style>\n`;
  });
}
