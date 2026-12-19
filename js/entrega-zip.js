// ZIP sin compresión (las fotos y videos ya vienen comprimidos), armado en el navegador del cliente.
// Cada archivo se pide, se lee una vez para su CRC y se queda como Blob; el ZIP final es un Blob de Blobs.
const TABLA = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();

function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = TABLA[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

const u16 = n => { const b = new Uint8Array(2); new DataView(b.buffer).setUint16(0, n, true); return b; };
const u32 = n => { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, n, true); return b; };
const juntar = (...partes) => { const r = new Uint8Array(partes.reduce((s, p) => s + p.length, 0)); let o = 0; for (const p of partes) { r.set(p, o); o += p.length; } return r; };

// archivos: [{ nombre, blob }] → Blob .zip. Cada archivo y el total deben pesar menos de 4 GB.
export async function crearZip(archivos, alAvanzar = () => {}) {
  const partes = [], central = [];
  let desplazamiento = 0;
  const ahora = new Date();
  const hora = (ahora.getHours() << 11) | (ahora.getMinutes() << 5) | (ahora.getSeconds() >> 1);
  const dia = ((ahora.getFullYear() - 1980) << 9) | ((ahora.getMonth() + 1) << 5) | ahora.getDate();
  let hechos = 0;
  for (const { nombre, blob } of archivos) {
    const nombreBytes = new TextEncoder().encode(nombre);
    const crc = crc32(new Uint8Array(await blob.arrayBuffer()));
    const comun = [u16(20), u16(0x0800), u16(0), u16(hora), u16(dia), u32(crc), u32(blob.size), u32(blob.size), u16(nombreBytes.length), u16(0)];
    const local = juntar(u32(0x04034b50), ...comun, nombreBytes);
    partes.push(local, blob);
    central.push(juntar(u32(0x02014b50), u16(20), ...comun, u16(0), u16(0), u16(0), u32(0), u32(desplazamiento), nombreBytes));
    desplazamiento += local.length + blob.size;
    alAvanzar(++hechos, archivos.length);
  }
  const tamCentral = central.reduce((s, c) => s + c.length, 0);
  const fin = juntar(u32(0x06054b50), u16(0), u16(0), u16(central.length), u16(central.length), u32(tamCentral), u32(desplazamiento), u16(0));
  return new Blob([...partes, ...central, fin], { type: 'application/zip' });
}
