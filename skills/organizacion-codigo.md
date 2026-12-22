# Skill · Organización del código

## Dónde va cada cosa
- `css/disto.css` → todo lo que comparten varias páginas.
- `css/<página>.css` → solo lo de esa página.
- `js/disto.js` → comportamiento común (menú, tema, música de fondo, botón subir, cartel del menú).
- `js/<página>.js` → interacciones de esa página.
- `js/catalogo.js`, `js/fichas.js` y `js/videos.js` → datos (discos, fichas y vídeos). No mezclar datos con lógica.

## Orden de carga en cada HTML
1. En `<head>`: fuentes, `js/respaldo.js`, el script corto del tema, `css/disto.css`, `css/<página>.css`.
2. Al final de `<body>`: `js/catalogo.js` (si hace falta), `js/disto.js`, `js/<página>.js`.

## Página nueva
1. Copiar la cabecera `<header id="sb">`, el botón `#mbtn`, el pie `.dfoot` y los `#fabs` de otra página.
2. Añadir el enlace en el `<nav>` de **todas** las páginas.
3. Crear su CSS y su JS con la cabecera `Origen:`.

## Comentarios
- `IA ·` delante de lo que ha generado o corregido la IA.
- Cada CSS/JS empieza con `Origen:` y `Revisado por Carmen:`.
- Rutas en CSS: las imágenes van con `../assets/`.
