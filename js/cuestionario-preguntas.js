// Preguntas del cuestionario según el tipo de evento. Las usan la página /cuestionario y el admin (para leer las respuestas).
// tipo de pregunta: 'texto' (una línea), 'largo' (varias líneas) o 'si-no'.
const t = (id, texto) => ({ id, texto, tipo: 'texto' });
const l = (id, texto) => ({ id, texto, tipo: 'largo' });
const s = (id, texto) => ({ id, texto, tipo: 'si-no' });

const SESION = [
  t('locacion', '¿Dónde te gustaría la sesión? (lugar o tipo de lugar)'),
  t('personas', '¿Cuántas personas salen en las fotos?'),
  l('vestuario', 'Vestuario o colores que vas a usar'),
  l('referencias', 'Fotos de referencia o estilo que te gusta (puedes pegar un enlace de Pinterest o Instagram)'),
];

export const PREGUNTAS = {
  'Boda': [
    t('novios', 'Nombres de los novios'),
    t('ceremonia', 'Lugar y hora de la ceremonia'),
    t('recepcion', 'Lugar y hora de la recepción'),
    l('momentos', 'Momentos que no pueden faltar (vals, brindis, ramo, entrada, etc.)'),
    l('familia', 'Familiares o amigos que quieres en fotos de grupo'),
    s('sesion', '¿Quieren sesión de novios antes o después de la boda?'),
    t('proveedores', 'Wedding planner o proveedores con los que coordinarnos (opcional)'),
  ],
  'XV años': [
    t('quinceanera', 'Nombre de la quinceañera'),
    t('misa', 'Lugar y hora de la misa (si hay)'),
    t('fiesta', 'Lugar y hora de la fiesta'),
    l('momentos', 'Momentos importantes (vals, baile sorpresa, cambio de vestido, brindis)'),
    l('familia', 'Familiares o amigos que quieres en fotos de grupo'),
  ],
  'Baby shower': [
    t('papas', 'Nombres de los papás'),
    t('tema', 'Tema o colores del baby shower'),
    l('actividades', 'Actividades planeadas (juegos, revelación, piñata, etc.)'),
    l('familia', 'Familiares o amigos que quieres en fotos de grupo'),
  ],
  'Bautizo': [
    t('bebe', 'Nombre del bebé'),
    t('misa', 'Iglesia y hora de la ceremonia'),
    t('padrinos', 'Nombres de los padrinos'),
    t('fiesta', 'Lugar y hora de la comida o fiesta (si hay)'),
    l('familia', 'Familiares que quieres en fotos de grupo'),
  ],
  'Cumpleaños': [
    t('festejado', 'Nombre y edad de quien cumple años'),
    t('tema', 'Tema o colores'),
    t('pastel', 'Hora aproximada del pastel'),
    l('momentos', 'Sorpresas o momentos que no pueden faltar'),
  ],
  'Bridal shower': [
    t('novia', 'Nombre de la novia'),
    t('tema', 'Tema o colores'),
    l('actividades', 'Actividades planeadas (juegos, regalos, brindis)'),
  ],
  'Evento deportivo': [
    t('evento', 'Nombre del equipo, torneo o evento'),
    t('canchas', 'Lugar y número de canchas o campos'),
    t('partidos', 'Cuántos partidos o categorías se cubren'),
    l('necesidades', 'Qué necesitas que cubramos (fotos de equipo, jugadas, premiación, video)'),
  ],
  'Festival': [
    t('festival', 'Nombre del festival'),
    t('escenarios', 'Escenarios o áreas que hay que cubrir'),
    l('necesidades', 'Qué necesitas que cubramos y para qué lo vas a usar (redes, prensa, patrocinadores)'),
  ],
  'Sesión de XV': SESION,
  'Sesión de maternidad': [...SESION, t('semanas', '¿De cuántas semanas estás?')],
  'Sesión familiar': [...SESION, s('mascotas', '¿Salen mascotas en las fotos?')],
  'Sesión de pareja': SESION,
  'Otro': [l('detalle', 'Cuéntanos de qué trata tu evento y qué necesitas')],
};

// Las preguntas que van en todos los eventos, al final
export const COMUNES = [
  t('contacto', 'Alguien que podamos contactar el día del evento (nombre y teléfono)'),
  l('imperdibles', 'Personas o momentos que no pueden faltar en las fotos'),
  l('evitar', 'Algo que no quieras que se fotografíe (opcional)'),
  s('portafolio', '¿Nos autorizas a usar algunas fotos en nuestro portafolio y redes?'),
];

export const preguntasDe = tipo => [...(PREGUNTAS[tipo] || PREGUNTAS['Otro']), ...COMUNES];

// Los tipos que se pueden elegir al crear un evento en el admin
export const TIPOS = Object.keys(PREGUNTAS);

export const CAMPOS_FACTURA = [
  { id: 'rfc', texto: 'RFC' },
  { id: 'razon', texto: 'Nombre o razón social' },
  { id: 'regimen', texto: 'Régimen fiscal' },
  { id: 'cp', texto: 'Código postal fiscal' },
  { id: 'uso', texto: 'Uso del CFDI' },
  { id: 'correo', texto: 'Correo para enviar la factura' },
];
