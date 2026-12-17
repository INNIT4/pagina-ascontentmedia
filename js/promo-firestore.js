// Lee la promo (documento sitio/promo de Firestore) por la API REST, sin el SDK.
// La edita Ana Sofía desde admin.html. Devuelve null si no hay promo activa o no se pudo leer.
const URL_PROMO = 'https://firestore.googleapis.com/v1/projects/anafotos-f945f/databases/(default)/documents/sitio/promo';

const texto = (campos, k) => campos?.[k]?.stringValue || '';

export async function promoActiva() {
  const res = await fetch(URL_PROMO);
  if (!res.ok) return null;
  const { fields: f } = await res.json();
  if (!f?.activa?.booleanValue) return null;
  return {
    titulo: texto(f, 'titulo'),
    frase: texto(f, 'frase'),
    fechas: texto(f, 'fechas'),
    lugar: texto(f, 'lugar'),
    foto: texto(f, 'foto'),
    paquetes: (f.paquetes?.arrayValue?.values || []).map(v => {
      const p = v.mapValue?.fields;
      return {
        nombre: texto(p, 'nombre'),
        precio: texto(p, 'precio'),
        incluye: (p?.incluye?.arrayValue?.values || []).map(i => i.stringValue).filter(Boolean),
      };
    }).filter(p => p.nombre),
  };
}
