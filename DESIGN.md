---
name: AS Content Media — Panel
description: Panel de estudio claro para que Ana Sofía mantenga portafolio, blog y promo, en el mismo mundo de papel y tinta del sitio público.
colors:
  paper: "oklch(99.5% 0.003 100)"
  paper-2: "oklch(97% 0.004 100)"
  paper-3: "oklch(94% 0.006 100)"
  ink: "oklch(16% 0 0)"
  ink-2: "oklch(28% 0 0)"
  muted: "oklch(44% 0 0)"
  rule: "oklch(89% 0.004 100)"
  rule-2: "oklch(93.5% 0.003 100)"
  accent: "oklch(50% 0.095 188)"
  accent-hover: "oklch(44% 0.095 188)"
  accent-ink: "oklch(99.5% 0.003 100)"
  accent-soft: "oklch(93% 0.05 190)"
  accent-soft-ink: "oklch(27% 0.045 190)"
  error: "oklch(52% 0.19 27)"
  success: "oklch(50% 0.12 150)"
typography:
  display:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  label-caps:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  caption:
    fontFamily: "Epilogue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  mini: "6px"
  radio-chico: "8px"
  radio: "10px"
  dialogo: "14px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.radio-chico}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.radio-chico}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.paper-2}"
  button-danger:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.error}"
    typography: "{typography.label}"
    rounded: "{rounded.radio-chico}"
    padding: "0 16px"
    height: "40px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.radio-chico}"
    padding: "9px 12px"
    height: "42px"
  top-bar:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-2}"
    padding: "0 24px"
    height: "60px"
  quick-card:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.radio}"
    padding: "20px"
  quick-row:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.radio-chico}"
    padding: "12px"
    height: "56px"
  tag:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-soft-ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialogo}"
    padding: "24px"
    width: "520px"
---

# Design System: AS Content Media — Panel

Registro del sistema tal como quedó construido en `admin.html` y `css/admin/*.css`. Los colores, la fuente y el movimiento vienen de `css/home/tokens.css` (el sitio público); el admin agrega su propia escala `--a-*` en `css/admin/base.css`.

## Overview

**Creative North Star: "El escritorio del estudio"**

Un panel claro y ordenado, como la mesa de trabajo de una fotógrafa: papel casi blanco, una segunda capa gris cálida para la barra y las tarjetas, tinta casi negra y filetes finos. La bienvenida reparte el trabajo en tres secciones con sus acciones a la vista y deja lo pendiente en "Acceso rápido", al modo del panel de Pixieset. Las fotos de Ana Sofía son el único color fuerte de la pantalla; todo lo demás se queda quieto para que ellas hablen.

Reemplaza a un admin oscuro "de lujo" que se rechazó, y evita el tablero de métricas: no hay gráficas, ni barra lateral negra, ni listas de doce eventos apilados. Es el mismo mundo de marca que el sitio público, con una escala de texto fija porque es una herramienta de trabajo, no una página que se lee de lejos.

**Key Characteristics:**
- Papel y tinta del sitio público, con `paper-2` como única capa de superficie.
- Una sola familia (Epilogue) en escala fija de rem; los títulos no cambian con la pantalla.
- El verde azulado solo marca acciones primarias y estado.
- Filetes de 1px en lugar de cajas para separar secciones.
- Íconos de trazo uniforme (1.6) dentro de un círculo de acento suave.
- Plano: sombra solo en lo que flota (menú, diálogo, insignia sobre foto).

## Colors

Neutros cálidos casi sin croma y un único acento verde azulado de croma bajo; el color fuerte lo ponen las fotos.

### Primary
- **Verde azulado del estudio** (`oklch(50% 0.095 188)`, `--color-accent`): fondo del botón primario, la acción principal de cada sección ("Subir fotos o videos"), barra de progreso de subida, borde de foco de los campos, cursor de texto, ícono de los títulos de tarjeta. Hover del botón: `--a-acento-hover` (`oklch(44% 0.095 188)`).
- **Agua suave** (`oklch(93% 0.05 190)`, `--color-accent-soft`) con su tinta (`oklch(27% 0.045 190)`): círculo de los íconos de sección, cifras de pendientes, etiquetas, selección de texto, halo de foco de 3px, zona de subida al arrastrar.

### Neutral
- **Papel** (`--color-paper`): fondo de la página, de los campos, de las filas dentro de tarjetas, del menú y de los diálogos.
- **Papel 2** (`--color-paper-2`): la barra superior, las tarjetas de "Acceso rápido", el fondo del login, la cola de subida, el hover de ítems de menú.
- **Papel 3** (`--color-paper-3`): hover de botones de la barra, base del brillo de carga, fondo de miniaturas vacías.
- **Tinta** (`--color-ink`), **Tinta 2** (`--color-ink-2`), **Gris** (`--color-muted`): texto principal, enlaces de acción y etiquetas, y texto secundario respectivamente.
- **Filete** (`--color-rule`) y **Filete suave** (`--color-rule-2`): bordes de campos y botones fantasma, línea bajo la barra; separadores internos entre columnas y filas.

### Estado
- **Error** (`--color-error`): botón de borrar, campos inválidos, subida fallida. **Éxito** (`--color-success`): entrada publicada, subida lista.

### Named Rules
**The Acento con Trabajo Rule.** El verde azulado aparece solo donde hay una acción primaria, un estado o el foco. Si un elemento decorativo lo lleva, sobra.

**The Una Capa Rule.** Hay una sola superficie elevada: `paper-2` sobre `paper`. Dentro de una tarjeta `paper-2`, las filas vuelven a `paper`; nunca hay una tercera capa de fondo.

## Typography

**Fuente única:** Epilogue (variable 400 a 700, servida desde `/fonts/epilogue-latin.woff2`), con `ui-sans-serif, system-ui, sans-serif` de respaldo. Geométrica y cálida, con tracking negativo en los títulos y números tabulares en conteos y fechas.

### Hierarchy
- **Display** (500, 2.125rem `--a-texto-saludo`, 1.1, -0.025em): solo el saludo "Hola, Ana Sofía". En celular baja a 1.75rem.
- **Headline** (600, 1.75rem `--a-texto-2xl`, 1.15, -0.02em): título de cada vista (Portafolio, Blog, un servicio).
- **Title** (600, 1.375rem `--a-texto-xl`, -0.015em): nombres de sección en Inicio, título del login y de los formularios.
- **Title chico** (600, 1.125rem `--a-texto-lg`, -0.01em): título de diálogo y de cada entrada en la lista del blog.
- **Body** (400, 1rem `--a-texto-md`, 1.5): texto corrido, campos de formulario, nombre de servicio en su tarjeta.
- **Label** (600 o 500, 0.875rem `--a-texto-sm`): botones, etiquetas de campo, encabezados de bloque ("Secciones", "Acceso rápido"), ítems de la barra.
- **Label en mayúsculas** (600, 0.8125rem `--a-texto-xs`, 0.06em, mayúsculas): solo el título de cada tarjeta de "Acceso rápido", con su ícono de acento.
- **Caption** (400, 0.8125rem `--a-texto-xs`, 1.4): metadatos, ayudas de campo, descripciones de foto (máximo dos líneas).

### Named Rules
**The Escala Fija Rule.** El admin usa solo `--a-texto-*` en rem, sin `clamp()`. Las escalas fluidas `--text-display*` del sitio público no entran al panel.

## Layout

- **Contenedor:** `.vista` centrada con máximo de 1080px (`--a-ancho`) y relleno de 48px 40px 96px; en celular 28px 16px 72px.
- **Barra superior:** 60px (`--a-barra-h`), fija arriba (`sticky`), relleno lateral de 24px (12px en celular).
- **Inicio:** saludo, luego "Secciones" en 3 columnas iguales separadas por filetes verticales (una columna bajo 60rem), luego "Acceso rápido": 2 tarjetas iguales con 20px de separación y una tarjeta ancha de enlaces con 3 filas en columnas (todo a una columna bajo 60rem). Los encabezados de bloque llevan 48px arriba y 16px abajo.
- **Rejillas de fotos:** servicios con `auto-fill, minmax(220px, 1fr)` y separación 24px 20px; fotos de un servicio con `minmax(200px, 1fr)` y 20px. En celular, ambas a 2 columnas.
- **Formularios:** una columna de máximo 720px con 22px entre campos; filas de dos campos que pasan a una en celular.
- **Puntos de quiebre:** 40rem (celular) y 60rem (Inicio a una columna).
- **Ritmo:** múltiplos de 4px (4, 8, 12, 16, 24, 40), con 20px y 48px como excepciones recurrentes.

## Elevation & Depth

Plano con capas tonales. La profundidad la dan `paper-2` y los filetes; la sombra se reserva para lo que flota sobre el contenido.

**Shadow Vocabulary:**
- `--a-sombra-menu` (`0 12px 32px oklch(20% 0.01 190 / 0.14), 0 2px 6px oklch(20% 0.01 190 / 0.06)`): menú "Panel".
- Diálogo (`0 24px 64px oklch(20% 0.01 190 / 0.22)`) sobre un fondo `oklch(20% 0.01 190 / 0.35)`.
- Caja de login (`0 16px 40px oklch(20% 0.01 190 / 0.08)`).
- Hover de fila enlazada (`0 4px 14px oklch(20% 0.01 190 / 0.07)`).
- Insignia sobre foto (`0 2px 8px oklch(20% 0 0 / 0.15)`).

### Named Rules
**The Solo lo que Flota Rule.** Las tarjetas, columnas y campos en reposo no llevan sombra. Sombra solo en menú, diálogo, login, la insignia sobre una foto y el hover de una fila enlazada.

## Shapes

Esquinas suaves y escalonadas por tamaño: 10px (`--a-radio`) en tarjetas, menú, marcos de servicio y zona de subida; 8px (`--a-radio-chico`) en botones, campos, filas y marcos de foto; 6px en miniaturas y botones de ícono; 14px en diálogo y login; píldora en etiquetas, cifras e insignias. Los íconos de sección van en círculo (40px, o 56px en Inicio). Las áreas vacías y la zona de subida usan borde punteado (1px, o 1.5px en subida). Las fotos se recortan con `object-fit: cover` en 4:3 (servicio) o 1:1 (foto).

## Components

### Botones
Claros y contundentes, todos de la misma altura. Mínimo 40px de alto, relleno 0 16px, radio 8px, label 600. **Primario:** acento con tinta clara, hover más oscuro. **Fantasma (`btn-ghost-sm`):** papel con filete, hover `paper-2`. **Peligro:** papel con borde rojo claro y texto de error, hover rosa muy pálido. Deshabilitado: opacidad 0.55. Foco: contorno de 2px en acento con 2px de separación (global).

### Barra superior y menú "Panel ▾"
Marca a la izquierda (logo de 32px y nombre en mayúsculas espaciadas), botón "Panel" con flecha SVG que gira 180° al abrir, "Ver sitio" y "Cerrar sesión" a la derecha. Botones de 36px de alto con hover `paper-3`. El menú es un panel de 320px en papel, radio 10px, sombra de menú, que entra subiendo 4px; cada ítem lleva ícono en círculo, nombre y una línea de ayuda, y el actual se marca con `aria-current` y fondo `paper-2`. En celular ocupa el ancho con 12px de margen.

### Secciones (Inicio)
Columnas sin caja: ícono en círculo de 56px, nombre en Title, un dato en gris con números tabulares (con brillo de carga mientras llega) y una lista de enlaces de acción en tinta 2. La acción principal va en acento, 600, con ícono.

### Tarjetas de acceso rápido y filas
Tarjeta `paper-2`, radio 10px, relleno 20px, título en label en mayúsculas con ícono de acento. Dentro, filas en papel con filete suave, radio 8px, mínimo 56px de alto; foto de 72px (56px en celular), texto en dos líneas y, para pendientes, una cifra en píldora de acento suave. Hover de fila enlazada: filete normal y sombra ligera.

### Tarjeta de servicio
Marco 4:3 con radio 10px y foto que se acerca a 1.03 al pasar el mouse (420ms); sin foto, ícono gris sobre `paper-2`. Debajo, nombre en body 600 (subrayado en hover) y metadatos en caption con etiqueta en píldora.

### Foto del portafolio (componente propio)
Marco cuadrado, radio 8px. La portada lleva una insignia "Portada" en píldora de papel con estrella de acento, arriba a la izquierda. Las demás muestran el botón "Hacer portada" con la misma forma de píldora, que aparece al pasar el mouse o con foco en escritorio y se ve siempre en pantallas táctiles (`hover: none`). Los videos llevan un botón de play circular translúcido. Debajo, la descripción en caption (dos líneas; en gris cursiva cuando falta) y botones de ícono de 32px para editar y borrar (el de borrar se pone rojo en hover).

### Campos
Etiqueta en label 600 tinta 2, campo de 42px en papel con filete, radio 8px, texto de 1rem. Hover: filete un poco más oscuro. Foco: borde de acento y halo de 3px en acento suave. Inválido: borde de error. Ayudas en caption gris.

### Zona de subida y cola
Zona punteada centrada con ícono de acento; al arrastrar archivos, borde de acento y fondo acento suave. Cada archivo en cola es una fila `paper-2` con miniatura de 44px, nombre, barra de progreso de 4px en acento y estado (verde al terminar, rojo si falla).

### Diálogos
`<dialog>` nativo, 520px (400px la variante chica de confirmación), radio 14px, relleno 24px, botones alineados a la derecha. Entra subiendo 8px desde 0.98 de escala. Se usa para escribir la descripción de una foto (con la miniatura de 112px al lado) y para confirmar un borrado.

### Estados de carga y vacío
Bloques con la forma del contenido que viene y un brillo que corre (1.4s lineal), sin ruedas giratorias. Vacíos: caja punteada con texto gris centrado.

## Do's and Don'ts

### Do:
- **Do** tomar colores, fuente y movimiento de `css/home/tokens.css` y la escala de texto de `--a-texto-*`.
- **Do** reservar `--color-accent` para la acción primaria, el foco, el progreso y el estado.
- **Do** separar secciones con filetes de 1px (`--color-rule`, `--color-rule-2`) antes que con cajas.
- **Do** usar `paper-2` como la única superficie elevada, con filas en `paper` dentro.
- **Do** usar íconos SVG de trazo 1.6 (`.ico`, 20px; `.ico--chico`, 16px), en círculo de acento suave cuando encabezan una sección.
- **Do** mostrar siempre en pantallas táctiles lo que en escritorio aparece al pasar el mouse.
- **Do** cargar con bloques de brillo que imitan la forma final, y respetar `prefers-reduced-motion`.
- **Do** usar `<dialog>` nativo para pedir texto o confirmar, nunca `prompt()` ni `confirm()`.

### Don't:
- **Don't** volver al admin oscuro "de lujo" ni a la barra lateral negra con eventos apilados.
- **Don't** convertir el Inicio en un tablero de métricas con gráficas.
- **Don't** usar las escalas fluidas `--text-display*` ni `clamp()` en el panel.
- **Don't** poner sombra a tarjetas, columnas o campos en reposo.
- **Don't** pintar de acento elementos decorativos ni texto corrido.
- **Don't** usar caracteres o emojis como íconos.
