// Lee las entradas del blog (colección "blog" de Firestore) por la API REST, sin el SDK.
// Las escribe Ana Sofía desde admin.html; aquí solo se leen las publicadas.
const BASE = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents';

// Cloudinary entrega la foto ya reducida y en el mejor formato para el navegador.
export const ligera = (url, ancho = 1600) =>
  url && url.includes('res.cloudinary.com') ? url.replace('/upload/', `/upload/f_auto,q_auto,w_${ancho}/`) : url;

// La API REST envuelve cada valor en su tipo: { titulo: { stringValue: '...' } }
function leerEntrada(campos = {}) {
  const texto = k => campos[k]?.stringValue || '';
  return {
    slug: texto('slug'),
    titulo: texto('titulo'),
    resumen: texto('resumen'),
    categoria: texto('categoria'),
    fecha: texto('fecha'),
    portada: texto('portada'),
    texto: texto('texto'),
    fotos: (campos.fotos?.arrayValue?.values || []).map(v => v.stringValue).filter(Boolean),
  };
}

// Todas las publicadas, de la más nueva a la más vieja. El filtro va en la consulta
// porque las reglas de Firestore solo dejan leer las que tienen publicado == true.
export async function entradasPublicadas() {
  const res = await fetch(`${BASE}:runQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'blog' }],
        where: { fieldFilter: { field: { fieldPath: 'publicado' }, op: 'EQUAL', value: { booleanValue: true } } },
      },
    }),
  });
  if (!res.ok) throw new Error(res.status);
  const filas = await res.json();
  return filas
    .filter(f => f.document)
    .map(f => leerEntrada(f.document.fields))
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}

// Una entrada por su slug (es el id del documento). Devuelve null si no existe o no está publicada.
export async function entradaPorSlug(slug) {
  const res = await fetch(`${BASE}/blog/${encodeURIComponent(slug)}`);
  if (!res.ok) return null;
  const { fields } = await res.json();
  return fields?.publicado?.booleanValue ? leerEntrada(fields) : null;
}

// "2027-04-12" → "12 de abril de 2027"
export function fechaLarga(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
}
