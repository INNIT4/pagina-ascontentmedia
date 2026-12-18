// Cambia cada <img src="/img/home/<nombre>.jpg"> por su versión WebP con srcset (las hace scripts/fotos-webp.mjs),
// para que el celular baje la de 640 o 1024 px y no la original.
// Respeta el sizes que ya tenga la etiqueta; sin sizes usa 100vw (fotos de fondo y del carrusel grande).
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const ANCHOS = [640, 1024];
const IMG = /<img ([^>]*?)src="\/img\/home\/([\w-]+)\.jpg"([^>]*)>/g;

export function fotosWebp(html, raiz) {
  return html.replace(IMG, (m, antes, nombre, despues) => {
    const attrs = antes + despues;
    const ancho = Number(attrs.match(/width="(\d+)"/)?.[1]);
    if (!ancho) throw new Error(`${nombre}.jpg: falta width en la etiqueta`);
    const ruta = w => `/img/home/${nombre}${w ? `-${w}` : ''}.webp`;
    for (const w of [0, ...ANCHOS]) {
      if (!existsSync(join(raiz, ruta(w)))) throw new Error(`Falta ${ruta(w)}: corre node scripts/fotos-webp.mjs`);
    }
    const srcset = [...ANCHOS.filter(w => w < ancho).map(w => `${ruta(w)} ${w}w`), `${ruta()} ${ancho}w`].join(', ');
    const sizes = /\bsizes="/.test(attrs) ? '' : ' sizes="100vw"';
    return `<img ${antes}src="${ruta()}" srcset="${srcset}"${sizes}${despues}>`;
  });
}
