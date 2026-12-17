// Preguntas que se repiten en las páginas de servicio. Las respuestas son las mismas del inicio (no se inventan datos).
export const RESERVA = ['¿Con cuánta anticipación debo reservar mi fecha?', 'Recomendamos reservar con al menos 4 a 6 semanas de anticipación para garantizar disponibilidad, especialmente en temporada alta (mayo a diciembre). Para bodas y eventos grandes como quinceañeras, lo ideal es apartar la fecha con 2 a 3 meses de anticipación.'];
export const ENTREGA = ['¿En cuánto tiempo recibo mis fotos y videos?', 'Las fotografías editadas se entregan en un plazo de 2 a 3 semanas después del evento. Los videos cinematográficos y reels tienen un tiempo de entrega de 3 a 4 semanas, ya que cada pieza lleva una edición cuidadosa con música, color y ritmo personalizados.'];
export const ZONA = ['¿Cubren Huatabampo, Navojoa y sur de Sonora?', 'Sí, estamos basados en Huatabampo y cubrimos todo el sur de Sonora: Navojoa, Ciudad Obregón, Álamos, San Carlos, Guaymas y más. También cubrimos el norte del estado incluyendo Hermosillo. Para eventos fuera del municipio de Huatabampo se considera un costo de traslado según la distancia.'];
export const GALERIA = ['¿Cómo se entrega la galería digital?', 'La galería digital se entrega a través de un enlace privado accesible desde cualquier dispositivo: celular, tablet o computadora. Puedes ver, descargar y compartir todas tus fotos y videos en alta resolución sin necesidad de instalar ninguna aplicación.'];

export const EVENTOS = [RESERVA, ENTREGA, ZONA, GALERIA];
export const SESIONES = [ZONA, GALERIA];

// Enlaces a otros servicios, al pie de cada página
export const OTROS_EVENTOS = [['/bodas', 'Bodas'], ['/quincea%C3%B1eras', 'XV años'], ['/baby-shower', 'Baby shower'], ['/bautizos', 'Bautizos'], ['/cumpleanos', 'Cumpleaños'], ['/bridal-shower', 'Bridal shower'], ['/deportes', 'Deportes'], ['/festivales', 'Festivales']];
export const OTRAS_SESIONES = [['/sesion-xv-anos', 'Sesión de XV'], ['/maternidad', 'Maternidad'], ['/familia', 'Familia'], ['/parejas', 'Parejas']];
export const sin = (lista, ruta) => lista.filter(([r]) => r !== ruta);
