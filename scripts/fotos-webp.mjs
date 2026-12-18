// Hace las versiones WebP de las fotos de img/home/ (necesita ffmpeg instalado).
//   node scripts/fotos-webp.mjs
// De cada <nombre>.jpg salen <nombre>-640.webp, <nombre>-1024.webp y <nombre>.webp (tamaño original).
// Correrlo cada vez que se agregue o cambie una foto en img/home/; el build (scripts/fotos-en-html.mjs) las usa.
import { readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ANCHOS } from './fotos-en-html.mjs';

const carpeta = join(dirname(fileURLToPath(import.meta.url)), '..', 'img', 'home');

const webp = (entrada, salida, ancho) => execFileSync('ffmpeg', [
  '-loglevel', 'error', '-y', '-i', entrada,
  ...(ancho ? ['-vf', `scale='min(${ancho},iw)':-2`] : []), // nunca agranda una foto chica
  '-c:v', 'libwebp', '-quality', '82', '-compression_level', '6', salida,
]);

for (const f of readdirSync(carpeta).filter(f => f.endsWith('.jpg'))) {
  const base = join(carpeta, f.replace(/\.jpg$/, ''));
  webp(`${base}.jpg`, `${base}.webp`);
  for (const ancho of ANCHOS) webp(`${base}.jpg`, `${base}-${ancho}.webp`, ancho);
  console.log(f);
}
