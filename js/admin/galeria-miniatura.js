// Vistas previas de la galería, con la marca de agua "AS Content Media": de una foto, o de un cuadro de un video.
// El original se sube aparte y sin marca. Se hacen en el navegador de Ana Sofía, con canvas.
const LADO_MINIATURA = 900, MARCA = 'AS Content Media';

// Sello repetido en diagonal, solo en las vistas
async function marcaDeAgua(ctx, ancho, alto) {
  const letra = Math.max(14, Math.round(Math.min(ancho, alto) / 16));
  try { await document.fonts.load(`600 ${letra}px Epilogue`); } catch { /* si no carga, usa la letra por defecto */ }
  ctx.save();
  ctx.font = `600 ${letra}px Epilogue, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = letra / 6;
  ctx.translate(ancho / 2, alto / 2); ctx.rotate(-Math.PI / 8);
  const pasoX = ctx.measureText(MARCA).width + letra * 2, pasoY = letra * 4, radio = Math.hypot(ancho, alto) / 2;
  for (let y = -radio, fila = 0; y <= radio; y += pasoY, fila++)
    for (let x = -radio + (fila % 2) * pasoX / 2; x <= radio; x += pasoX) ctx.fillText(MARCA, x, y);
  ctx.restore();
}

// fuente: ImageBitmap o <video> ya posicionado en el cuadro que se quiere
async function aJpeg(fuente, ancho, alto) {
  const escala = Math.min(1, LADO_MINIATURA / Math.max(ancho, alto));
  const lienzo = document.createElement('canvas');
  lienzo.width = Math.round(ancho * escala);
  lienzo.height = Math.round(alto * escala);
  const ctx = lienzo.getContext('2d');
  ctx.drawImage(fuente, 0, 0, lienzo.width, lienzo.height);
  await marcaDeAgua(ctx, lienzo.width, lienzo.height);
  return new Promise((ok, no) => lienzo.toBlob(b => (b ? ok(b) : no(new Error('sin miniatura'))), 'image/jpeg', 0.8));
}

// Un cuadro del video (cerca del segundo 1). Falla si el navegador no sabe leer ese formato (ej. algunos .MOV en Chrome).
function cuadroDeVideo(file) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto';
    const limpiar = () => { clearTimeout(reloj); URL.revokeObjectURL(url); v.removeAttribute('src'); v.load(); };
    const reloj = setTimeout(() => { limpiar(); no(new Error('tiempo agotado')); }, 10000);
    v.addEventListener('error', () => { limpiar(); no(new Error('el navegador no puede leer este video')); });
    v.addEventListener('loadedmetadata', () => { v.currentTime = Math.min(1, (v.duration || 2) / 2); });
    v.addEventListener('seeked', () => { aJpeg(v, v.videoWidth, v.videoHeight).then(ok, no).finally(limpiar); });
    v.src = url;
  });
}

export async function miniatura(file) {
  if (file.type.startsWith('video/')) return cuadroDeVideo(file);
  const bmp = await createImageBitmap(file);
  try { return await aJpeg(bmp, bmp.width, bmp.height); } finally { bmp.close(); }
}
