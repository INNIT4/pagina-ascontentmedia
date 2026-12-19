---
version: 1
slug: "admin-html"
primary_target: "admin.html"
related_targets: []
---

# Admin de AS Content Media

- **Scope:** `admin.html` completo: login, Inicio, Portafolio (lista y evento), Blog, Promo.
- **Mode:** Operate.
- **Audience:** Ana Sofía, en computadora, no técnica.
- **Job:** subir y ordenar el portafolio, describir fotos, escribir el blog y manejar la promo; ver de un vistazo qué falta.
- **Constraints:** mismos datos de Firestore y mismos `id` que usan `js/admin/blog.js` y `js/admin/promo.js`; sin build; tokens de `css/home/tokens.css`.
- **Open decisions:** secciones nuevas (Fechas, Clientes, Galerías) entran con sus fases, no ahora.

## Direction contract

**THESIS:** Un panel de estudio claro, al estilo del panel de Pixieset: una bienvenida que reparte el trabajo en secciones con sus acciones a la vista, en lugar de la barra lateral negra con doce eventos apilados. Rechaza el "admin oscuro de lujo" y el tablero de métricas.

**OWN-WORLD:** El mismo mundo del sitio público: papel casi blanco (`--color-paper`), una segunda capa neutra para la barra superior y los paneles (`--color-paper-2`), tinta casi negra, filetes finos (`--color-rule`), Epilogue en una sola familia con escala fija de rem, acento verde azulado solo para acciones primarias, selección y estado. Íconos de trazo uniforme en un círculo de acento suave. Las fotos de Ana Sofía son el único color fuerte.

**STORY:** Ana Sofía entra, ve "Hola, Ana Sofía", sus tres secciones con lo que puede hacer en cada una, y lo pendiente (fotos sin descripción, borradores, promo apagada). Con un clic llega a subir fotos a un evento o a escribir una entrada, y vuelve al panel desde "Panel ▾".

**FIRST VIEWPORT:** Barra superior de 56 px: logo a la izquierda, "Panel ▾" junto a él, "Ver sitio" y cuenta a la derecha. Contenido centrado (máx. ~1040 px): saludo grande, fila "Secciones" con tres columnas (ícono, nombre, enlaces de acción debajo), y empezando la fila "Acceso rápido" con portafolio reciente y pendientes. La acción primaria es "Subir fotos".

**FORM:** seed: none (pinned) — "haz un rework del admin que sea así como tipo pixie set, así que sea bonito, claro" + captura del panel de Pixieset (secciones con enlaces, acceso rápido en tarjetas grises).

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
