// Textos de "frase" y "Así trabajamos" de cada página de servicio, por clave de evento (la misma de Firestore).
// Escritos a partir de lo que el sitio ya dice de cómo trabaja Ana Sofía; ella los revisa y ajusta aquí.
// frase: { titulo, texto } · trabajo: { titulo, puntos: [[título, texto] x3] }
export const TEXTOS = {
  bodas: {
    frase: { titulo: 'No tienen que saber posar', texto: 'Casi ninguna pareja sabe qué hacer frente a la cámara, y no hace falta. Ustedes vivan su día; las fotos salen de lo que pasa de verdad.' },
    trabajo: { titulo: 'Así trabajamos el día de tu boda', puntos: [
      ['Discretos y cerca', 'Llegamos puntuales y nos movemos sin interrumpir: la ceremonia, los abrazos y las miradas pasan sin que nos notes.'],
      ['Momentos reales', 'Foto documental de lo que sucede y retratos dirigidos cuando hacen falta, con indicaciones sencillas.'],
      ['Foto y video juntos', 'Fotos, video y reel del mismo día y con el mismo estilo, para que todo cuente la misma historia.'],
    ] },
  },
  quinceaneras: {
    frase: { titulo: 'Tu noche, sin estar pendiente de la cámara', texto: 'Entre el vals, el brindis y los invitados no hay tiempo de pensar en fotos. Tú disfruta; nosotros cuidamos que quede todo.' },
    trabajo: { titulo: 'Así trabajamos en tus XV años', puntos: [
      ['Los momentos clave', 'La entrada, el vals, el brindis y el baile sorpresa: estamos listos para cada uno.'],
      ['Retratos con calma', 'Buscamos un rato tranquilo para tus retratos con el vestido, con indicaciones sencillas.'],
      ['Tu familia también', 'Fotos con tus papás, padrinos y amigas, para que nadie falte en tus recuerdos.'],
    ] },
  },
  'baby-shower': {
    frase: { titulo: 'Tú celebra; nosotros guardamos el día', texto: 'Un baby shower pasa rápido entre juegos, regalos y visitas. Te quedas con las fotos de todo lo que no alcanzaste a ver.' },
    trabajo: { titulo: 'Así trabajamos en tu baby shower', puntos: [
      ['Los detalles', 'La mesa, el pastel y la decoración que preparaste, fotografiados antes de que llegue la gente.'],
      ['Juegos y risas', 'Fotos naturales de tus invitados, sin interrumpir la fiesta.'],
      ['Retratos de la familia', 'Un momento para fotos de los futuros papás y la familia, con indicaciones sencillas.'],
    ] },
  },
  bautizo: {
    frase: { titulo: 'Un día tranquilo, también para las fotos', texto: 'Con bebés nada sale exacto, y está bien. Nos adaptamos a sus tiempos para que la familia esté en calma.' },
    trabajo: { titulo: 'Así trabajamos en el bautizo', puntos: [
      ['En la iglesia, con respeto', 'Fotografiamos la ceremonia de manera discreta, sin interrumpir al padre ni a los padrinos.'],
      ['Padres y padrinos', 'Retratos de la familia y los padrinos con el bebé, rápidos y sin cansarlo.'],
      ['La celebración', 'Después, la comida o la fiesta: los abrazos, el pastel y los invitados.'],
    ] },
  },
  cumpleanos: {
    frase: { titulo: 'Tú disfruta la fiesta', texto: 'Organizar un cumpleaños cansa, y quien lo organiza casi nunca sale en las fotos. Nosotros nos encargamos de que estés en ellas.' },
    trabajo: { titulo: 'Así trabajamos en tu cumpleaños', puntos: [
      ['La decoración y el pastel', 'Fotos de los detalles antes de que empiece la fiesta.'],
      ['Las mañanitas', 'Estamos listos para el pastel, las velas y las caras de todos.'],
      ['Los invitados', 'Fotos naturales de la familia y los amigos, sin interrumpir la fiesta.'],
    ] },
  },
  'bridal-shower': {
    frase: { titulo: 'Una tarde con tus amigas, sin pensar en la cámara', texto: 'Tú ríete, juega y abre regalos. Nosotros guardamos cada momento para que lo vuelvas a vivir.' },
    trabajo: { titulo: 'Así trabajamos en tu bridal shower', puntos: [
      ['La mesa y los detalles', 'La decoración y todo lo que preparaste, fotografiado antes de que lleguen las invitadas.'],
      ['Juegos y risas', 'Fotos naturales de la convivencia, sin interrumpir.'],
      ['Fotos con tus amigas', 'Un momento para retratos en grupo, con indicaciones sencillas.'],
    ] },
  },
  deportes: {
    frase: { titulo: 'La jugada importante no se repite', texto: 'En el deporte todo pasa en un segundo. Estamos atentos al juego para que ese momento quede guardado.' },
    trabajo: { titulo: 'Así trabajamos en tu evento deportivo', puntos: [
      ['Atentos al juego', 'Seguimos la acción sin estorbar a jugadores ni jueces.'],
      ['El equipo', 'Fotos del equipo, la porra y la premiación.'],
      ['La emoción', 'Los festejos, los abrazos y lo que pasa en la banca.'],
    ] },
  },
  festivales: {
    frase: { titulo: 'Pasa mucho a la vez; lo guardamos todo', texto: 'En un festival hay escenario, público, puestos y detalles al mismo tiempo. Lo recorremos para que no se pierda nada.' },
    trabajo: { titulo: 'Así trabajamos en tu festival', puntos: [
      ['Escenario y público', 'Las presentaciones y la reacción de la gente.'],
      ['El ambiente', 'Los puestos, la decoración y las personas disfrutando.'],
      ['Para tus redes', 'Fotos, video y reel listos para compartir y anunciar tu próxima edición.'],
    ] },
  },
  'sesion-xv': {
    frase: { titulo: 'No necesitas saber posar', texto: 'Casi nadie se siente modelo frente a la cámara. Te guiamos paso a paso, con calma, para que te veas como tú.' },
    trabajo: { titulo: 'Así es tu sesión de XV', puntos: [
      ['Elegimos el lugar', 'Escogemos juntos un lugar que te guste y la hora con la mejor luz.'],
      ['Con calma', 'Tomamos el tiempo necesario para que te sientas cómoda con tu vestido.'],
      ['Indicaciones sencillas', 'Te decimos cómo pararte y hacia dónde mirar; lo demás sale natural.'],
    ] },
  },
  maternidad: {
    frase: { titulo: 'No tienes que sentirte modelo', texto: 'Muchas mamás llegan nerviosas a su sesión. Te guiamos con calma para que solo te concentres en este momento.' },
    trabajo: { titulo: 'Así es tu sesión de maternidad', puntos: [
      ['Lugar y luz', 'Elegimos juntos el lugar y la hora con luz suave, en exteriores o en interiores.'],
      ['A tu ritmo', 'Hacemos pausas cuando las necesites; tu comodidad va primero.'],
      ['Con quien tú quieras', 'Si quieres, tu pareja y tus hijos también salen en las fotos.'],
    ] },
  },
  familia: {
    frase: { titulo: 'Con niños nada sale perfecto, y está bien', texto: 'No hace falta que todos miren a la cámara. Las mejores fotos salen jugando, abrazándose y riéndose.' },
    trabajo: { titulo: 'Así es tu sesión de familia', puntos: [
      ['Elegimos el lugar', 'Un lugar donde los niños puedan moverse, a la hora con la mejor luz.'],
      ['Jugando', 'Proponemos juegos sencillos para que todos se relajen.'],
      ['Retratos de todos', 'También hacemos fotos de grupo y de cada uno, con indicaciones sencillas.'],
    ] },
  },
  parejas: {
    frase: { titulo: 'Si les da pena la cámara, no son los únicos', texto: 'La mayoría de las parejas no sabe posar. Les damos indicaciones sencillas; lo demás es platicar y caminar juntos.' },
    trabajo: { titulo: 'Así es su sesión de pareja', puntos: [
      ['El lugar', 'Elegimos juntos un lugar que les guste, a la hora con la mejor luz.'],
      ['Sin poses forzadas', 'Caminen, platiquen, abrácense; nosotros buscamos el momento.'],
      ['Preboda', 'Si se van a casar, las fotos les sirven para la invitación o para el día de la boda.'],
    ] },
  },
};
