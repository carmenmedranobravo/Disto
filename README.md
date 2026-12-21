# Disto · galería de discos (versión con IA)

**PEC 06 · Proyecto con IA** · Diseño Web · Carmen

Disto es una galería de discos: una web para *mirar* música. Reúne portadas de artistas de la escena actual (Barry B, rusowsky, D. Valentino, Cruz Cafuné, Ralphie Choo, LATIN MAFIA…) y las presenta como un collage editorial con pegatinas, recortes y vinilos. El lema es «Se mira, no se escucha».

Esta es la **segunda versión** del proyecto, hecha con ayuda de inteligencia artificial a partir del trabajo de las PEC 2 y 3 (investigación, wireframe y diseño visual). No es el proyecto final (ese es el manual); es una pieza de portafolio y un ejercicio para comparar los dos procesos.

- **Diseño de Figma (PEC 3):** [PENDIENTE · pega aquí el enlace de Figma]
- **Repositorio:** [PENDIENTE · enlace de GitHub cuando se suba]
- **Tecnologías:** solo HTML, CSS y JavaScript (sin frameworks ni librerías).

---

## Cómo verla

Abre `index.html` en el navegador. Para que carguen bien las máscaras del logo y los vídeos de YouTube es mejor abrirla con un servidor local (por ejemplo la extensión *Live Server* de VS Code) o publicarla en GitHub Pages.

## Páginas

| Página | Archivo | Qué hay |
|---|---|---|
| Inicio | `index.html` | Recorrido horizontal hacia la derecha, inspirado en studiomonstro.com. Al entrar solo se ve el logo animado; al hacer scroll el logo hace zoom y funde a negro, vuelve el blanco y entra una tira gris con el nombre de un artista y después escenas por artista, cada una abierta con su tira, con carátulas muy grandes, recortes, flechas y sellos circulares, con el logo fijo al fondo. |
| Discos | `discos.html` | Carrusel 3D infinito con las 12 portadas del catálogo. Se mueve con la rueda, arrastrando o con las flechas. |
| Galería | `galeria.html` | Mosaico de portadas con la ficha de cada disco. |
| Vídeo | `video.html` | Videoclips y directos (YouTube se carga solo al pulsar) y cómo curamos los discos. |
| Del mes | `disco-del-mes.html` | El disco del mes (*9 months & 50 hours*, LATIN MAFIA y Fred again..): candidatos, tracklist, vídeos y fotos. |
| Ficha de disco | `disco.html?d=…` | Resumen de cada disco (portada, datos y texto), con anterior y siguiente. Se abre desde «Ver disco» y desde Galería. |

Todas comparten la misma **cabecera** (menú lateral con el logo, la navegación y la cartelera que cambia de palabra al pasar el ratón) y el mismo **pie** (tres pegatinas: Disto, Instagram y email).

## Estructura

```
Disto/
├── index.html, discos.html, galeria.html, video.html, disco-del-mes.html
├── css/
│   ├── disto.css          estilos comunes: variables, menú, botones, pie, tema oscuro, responsive
│   ├── inicio.css         solo el inicio
│   └── discos.css, galeria.css, video.css, disco-del-mes.css
├── js/
│   ├── respaldo.js        si una imagen remota no carga, pone la copia local
│   ├── catalogo.js        datos de los 12 discos
│   ├── disto.js           comportamiento común: menú móvil, tema, barra de scroll, vídeos
│   └── inicio.js, discos.js, galeria.js, video.js, disco-del-mes.js
├── assets/                imágenes que usa la web
├── media/                 material original (carátulas y elementos)
├── agents/  skills/       definición de agentes y ajustes (ver AGENTS.md y SKILLS.md)
├── PLAN.md                historial del proyecto
└── README.md
```

## Interacciones con JavaScript

1. **Menú móvil** (`js/disto.js`): en pantallas estrechas el menú lateral se esconde y se abre con el botón «Menú». Se cierra con el velo, con *Escape* o con el botón «Cerrar». Usa `aria-expanded`.
2. **Tema claro / oscuro** (`js/disto.js`): se guarda en `localStorage` y se mantiene entre páginas.
3. **Carrusel 3D** (`js/discos.js`): rueda, arrastre, teclado y clic.
4. **Recorrido horizontal** del inicio (`js/inicio.js`): la rueda del ratón y las flechas del teclado mueven el collage de lado.
5. **Cartelera del menú**: la palabra vertical cambia según el enlace que señalas.
6. **Vídeos bajo demanda**: el iframe de YouTube se crea solo al pulsar.

## Responsive

- **Escritorio:** el menú lateral se diseña a 384 × 1080 px (como en Figma) y se escala con la altura de la ventana para verse siempre entero.
- **Móvil (≤ 760 px de ancho, o móvil en horizontal):** el menú lateral pasa a ser un panel desplegable con botón «Menú»; el contenido ocupa todo el ancho; los botones flotantes bajan a la esquina inferior; el pie se reparte en varias líneas; en Discos la ficha y el carrusel se recolocan.
- Se ha probado en 1440 × 900, 390 × 844 (móvil vertical) y 844 × 390 (móvil horizontal).
- Respeta `prefers-reduced-motion` y las zonas seguras del móvil (`env(safe-area-inset-*)`).

---

## Proceso de trabajo con IA

### Herramientas de IA utilizadas

- **Claude (Anthropic)**, en un proyecto de claude.ai con Claude Code: un coordinador y varios hilos de trabajo (ver [AGENTS.md](AGENTS.md)). Ha escrito el HTML, el CSS y el JS, ha buscado datos de los discos y ha preparado los recortes de imágenes.
- [PENDIENTE · si has usado otra herramienta (ChatGPT, Copilot, Figma AI…), añádela aquí]

### Prompts principales

Son los mensajes reales con los que se ha dirigido el trabajo (resumidos donde eran largos):

1. «Quiero que me hagas el desarrollo entero de la web del wireframe completo que te he pasado, búscame las imágenes y la información correspondiente de los EPs o discos, además de la agregación de vídeos y así cuando sea necesario.»
2. Corrección: «Disto no es solo de Latin Mafia; mezcla artistas (Barry B, rusowsky, D. Valentino, Cruz Cafuné, Ralphie Choo…). Las portadas del wireframe son los discos reales.» (y permiso para decidir qué disco va con cada portada).
3. «Te paso elementos para el index, quiero que esté más cargado.»
4. «En el index solamente quiero imágenes y elementos sin información, no títulos ni nada.» + «sin imágenes cuadradas tal cual, sin repetir elementos, el logo DISTO en el centro siempre visible, medio cargado y con un recorrido con sentido».
5. «Crea una versión completa del proyecto: estructura HTML, estilos CSS, componentes, textos de ejemplo, mejorar la organización, resolver problemas de responsive, añadir interacciones sencillas o revisar errores.» (con el enunciado de la PEC 06).

### Partes generadas con IA

En el código, los bloques hechos o corregidos con IA llevan un comentario que empieza por **`IA ·`**, y cada archivo CSS y JS empieza con una línea **`Origen:`** que explica de dónde sale.

- **Generado con IA:** la maquetación de las cinco páginas a partir del wireframe, todo el CSS (botones en forma de gota, carrusel 3D, mosaico, estilo cartel), el JavaScript de las interacciones, los textos de ejemplo y las fichas del catálogo (`js/catalogo.js`), y los recortes PNG de los elementos del inicio.
- **Corregido / mejorado con IA en la PEC 06:**
  - Organización: el CSS y el JS estaban dentro de cada HTML; se han separado en `css/` y `js/`, con un archivo común y uno por página.
  - La cabecera y el pie se generaban con JavaScript; ahora son HTML estático (funcionan sin JS y se leen mejor).
  - Responsive: en el móvil en vertical el menú lateral ocupaba casi toda la pantalla. Se ha convertido en un menú desplegable.
  - Accesibilidad: `aria-current` en la página activa, `aria-expanded` en el menú, `aria-pressed` en el tema, un `h1` en el inicio y `alt` en todas las imágenes.

### Cambios realizados manualmente

[PENDIENTE · Carmen: escribe aquí lo que has cambiado tú a mano. Algunas ideas para revisar: textos de las fichas, colores, tamaños en móvil, qué portadas van en cada sitio, el orden del recorrido del inicio.]

Decisiones de diseño tomadas por Carmen durante el proceso (la IA las aplicó):
- Disto mezcla artistas, no es una web de un solo grupo.
- Qué portada corresponde a cada disco del catálogo.
- El inicio sigue la referencia de studiomonstro.com: logo fijo en el centro y escenas por artista que pasan por delante.
- Ninguna imagen cuadrada «tal cual» y ningún elemento repetido en el inicio.

---

## Comparación con el proyecto manual

> Borrador para que Carmen lo complete con su experiencia. Las notas entre corchetes son sugerencias.

**¿Qué ha sido más rápido con IA?**
[PENDIENTE · p. ej.: montar las cinco páginas y el CSS base, el carrusel 3D y las animaciones; buscar los datos de los discos; separar el código en archivos.]

**¿Qué ha sido más difícil de controlar?**
[PENDIENTE · p. ej.: que la IA respetara el criterio visual (al principio llenó el inicio de textos y fichas), que no repitiera imágenes, que entendiera que Disto mezcla artistas; el responsive, que salió roto en móvil vertical.]

**¿Qué partes del código has tenido que corregir?**
[PENDIENTE · p. ej.: el menú en móvil, el contenido del catálogo, la composición del inicio, …]

**¿Qué resultado visual es más fiel al diseño de la PEC 3?**
[PENDIENTE · tu opinión: el manual o el de IA, y por qué.]

**¿Qué has aprendido al comparar ambos procesos?**
[PENDIENTE]

---

## Créditos

Las portadas y fotografías pertenecen a sus artistas y sellos; se usan solo con fines educativos. Tipografías: *Bricolage Grotesque* y *Azeret Mono* (Google Fonts).
