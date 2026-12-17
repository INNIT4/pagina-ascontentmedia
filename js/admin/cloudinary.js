// Subida a Cloudinary con progreso. La usan el portafolio (admin.js) y el blog (admin/blog.js).
const CLOUDINARY_CLOUD  = 'dxvmswmpn';
const CLOUDINARY_PRESET = 'anasofia';

export const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// Sube un archivo a la carpeta indicada y devuelve la respuesta de Cloudinary (secure_url, etc.).
// alProgreso recibe el porcentaje (0 a 100).
export function subirArchivo(file, carpeta, publicId = nuevoId(), alProgreso = () => {}) {
  const tipo = file.type.startsWith('video/') ? 'video' : 'image';
  const datos = new FormData();
  datos.append('file', file);
  datos.append('upload_preset', CLOUDINARY_PRESET);
  datos.append('folder', carpeta);
  datos.append('public_id', publicId);

  // XHR y no fetch, porque fetch no informa el progreso de subida
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/${tipo}/upload`);
    xhr.upload.addEventListener('progress', e => {
      if (e.lengthComputable) alProgreso(Math.round(e.loaded / e.total * 100));
    });
    xhr.addEventListener('load', () => {
      if (xhr.status === 200) resolve(JSON.parse(xhr.responseText));
      else reject(new Error(xhr.responseText));
    });
    xhr.addEventListener('error', () => reject(new Error('Error de red')));
    xhr.send(datos);
  });
}
