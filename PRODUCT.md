# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Visitantes del sitio público**: familias y parejas del sur de Sonora (Huatabampo, Navojoa, Obregón, Álamos, San Carlos) que buscan fotógrafa para bodas, XV años, baby showers, bautizos, cumpleaños y sesiones. Llegan desde Google o Instagram y cotizan por WhatsApp.
- **Ana Sofía** (dueña, fotógrafa y videógrafa) en el admin (`/admin`): lo usa **en computadora**. Sube fotos y videos del portafolio por tipo de evento, les pone descripción, elige portadas, escribe el blog y prende o apaga la promo. No es técnica: el admin debe explicarse solo.
- Su hermano mantiene el código.

## Product Purpose
Sitio de AS Content Media: conseguir clientes desde buscadores y llevarlos a WhatsApp, y darle a Ana Sofía un panel para mantener el contenido sin tocar código. Meta siguiente (ver `reports/Herramientas para fotógrafos profesionales.md`): que el admin le sirva en el trabajo diario (fechas ocupadas, clientes, contratos, cuestionarios y, si se justifica, galerías de entrega).

## Operating Context
- Cierra ventas por WhatsApp e Instagram; anticipos por transferencia o efectivo.
- Entrega galerías hoy con Pixieset (plan Basic). Edita fuera del sitio (Lightroom).
- El contenido dinámico vive en Firestore (`portafolio/<evento>`, `blog`, `sitio/promo`) y las fotos en Cloudinary.

## Capabilities and Constraints
- Sitio estático (HTML/CSS/JS) generado por `scripts/build.mjs`, en Vercel (plan Pro). `admin.html` se edita directo, sin build.
- Firebase Auth (una sola cuenta, registro apagado) y Firestore; reglas en `firestore.rules`, pegadas a mano en la consola.
- Subidas a Cloudinary con preset sin firma (`js/admin/cloudinary.js`).
- 12 tipos de evento fijos en el portafolio: bodas, XV años, baby shower, cumpleaños, bridal shower, bautizo, deportes, festivales, sesión de XV, maternidad, familia, parejas.
- Todo en español de México.

## Brand Commitments
- Nombre: AS Content Media. Logo de texto "AS / CONTENT MEDIA".
- El sitio público ya tiene su sistema visual en `css/home/tokens.css` (papel claro, tinta, acento verde azulado, Epilogue servida desde `/fonts/`). El admin debe sentirse parte de la misma marca.
- Voz: cercana, en segunda persona, frases cortas.

## Evidence on Hand
- Fotos reales del portafolio en Firestore/Cloudinary. Faltan fotos de varios servicios y la de Ana Sofía.
- Los 5 testimonios del inicio no están verificados como reales: no presentarlos como reseñas.

## Product Principles
- WhatsApp es el canal de cierre: todo lo que se construya termina ahí o lo alimenta.
- El admin es para una persona no técnica: lenguaje simple, sin pasos ocultos, sin opciones que nadie pidió.
- Lo que ya resuelve bien una herramienta especializada no se rehace en el sitio.
