# Disto · galería de discos (versión con IA)

**PEC 06 · Proyecto con IA** · Diseño Web · Carmen

Disto es una galería de discos: una web para *mirar* música. Reúne portadas de artistas de la escena actual (LATIN MAFIA, Barry B, rusowsky, D.Valentino, Cruzzi, Ralphie Choo, Bad Gyal, Natos y Waor, Recycled J…) y las presenta como un collage editorial con pegatinas, recortes, vinilos y vídeos. El lema es «Se mira, no se escucha».

Esta es la **segunda versión** del proyecto, hecha con ayuda de inteligencia artificial a partir del trabajo de las PEC 2 y 3 (investigación, wireframe y diseño visual) y de lo aprendido en las PEC 4 y 5. No es el proyecto final (ese es el manual); es una pieza de portafolio y un ejercicio para comparar los dos procesos.

- **Repositorio:** https://github.com/carmenmedranobravo/Disto
- **Web publicada:** https://disto-ashy.vercel.app
- **Diseño (PEC 3):** no hay enlace de Figma: el diseño de la PEC 3 de la versión con IA lo hice con Claude, no en Figma. Está en el repositorio: [docs/pec3/wireframe-disto.html](docs/pec3/wireframe-disto.html) (el wireframe navegable de las cinco páginas; ábrelo en el navegador) y una captura del inicio en [docs/pec3/wireframe-inicio.png](docs/pec3/wireframe-inicio.png).
- **Tecnologías:** solo HTML, CSS y JavaScript (sin frameworks ni librerías).

---

## Cómo verla

Abre la web publicada, o abre `index.html` con un servidor local (por ejemplo la extensión *Live Server* de VS Code). Con doble clic en el archivo algunos navegadores bloquean las máscaras del logo y los vídeos.

## Páginas

| Página | Archivo | Qué hay |
|---|---|---|
| Inicio | `index.html` | Recorrido horizontal hacia la derecha, inspirado en studiomonstro.com. Al entrar solo se ve el logo animado; al hacer scroll el logo hace zoom y funde a negro, vuelve el blanco con un golpe corto de distorsión de colores y empiezan las escenas por artista: carátulas muy grandes, recortes, flechas, sellos, tiras grises con el nombre de cada artista y tres pantallas con vídeo. El logo queda fijo al fondo. |
| Discos | `discos.html` | Carrusel 3D infinito con los 32 discos del catálogo (rueda, arrastre, flechas o teclado). «Ver disco» abre su ficha. |
| Galería | `galeria.html` | Cuadrícula de portadas rectas; al pasar el ratón asoma el vinilo girando. Cada portada abre su ficha. |
| Vídeo | `video.html` | Los vídeos descargados por Carmen (en bucle y sin sonido) mezclados con portadas, y «Cómo curamos» los discos. |
| Del mes | `disco-del-mes.html` | El disco del mes (*9 months & 50 hours*, LATIN MAFIA y Fred again..): tres candidatos, tracklist, dos vídeos y enlace a Spotify. |
| Ficha de disco | `disco.html?d=…` | Portada, datos, dos párrafos de resumen (textos de Carmen), enlace a Spotify y disco anterior / siguiente. |

Todas comparten la misma **cabecera** (menú lateral con el logo, la navegación y el cartel del edificio con la estrella naranja, que muestra el nombre de la página al pasar el ratón) y el mismo **pie** (pegatinas de Disto, Instagram y email). El copyright va al final del menú.

## Estructura

```
Disto/
├── index.html, discos.html, galeria.html, video.html, disco-del-mes.html, disco.html
├── css/
│   ├── disto.css          común: variables, menú, botones, pie, tema oscuro, responsive
│   └── inicio.css, discos.css, galeria.css, video.css, disco-del-mes.css, disco.css
├── js/
│   ├── disto.js           común: menú móvil, tema, música de fondo, botón subir, cartel del menú
│   ├── catalogo.js        datos de los 32 discos (título, artista, tipo, fecha, género, portada)
│   ├── fichas.js          resumen y datos de cada ficha
│   ├── videos.js          lista de vídeos y portadas de la página Vídeo
│   ├── respaldo.js        si una imagen no carga, pone la copia local
│   └── inicio.js, discos.js, galeria.js, video.js, disco-del-mes.js, disco.js
├── assets/                imágenes, recortes, portadas (discos/), vídeos ligeros (video/) y música (audio/)
├── media/                 material original de Carmen (los vídeos pesados están en .gitignore)
├── docs/pec3/            diseño de la PEC 3 (wireframe navegable y captura)
├── agents/  skills/       definición de agentes y ajustes (ver AGENTS.md y SKILLS.md)
├── PLAN.md                historial del proyecto, fase a fase
└── README.md
```

## Interacciones con JavaScript

1. **Menú móvil** (`js/disto.js`): en móvil y tablet vertical el menú lateral se abre con el botón «Menú» y se cierra con el velo, con *Escape* o con «Cerrar». Usa `aria-expanded`.
2. **Tema claro / oscuro**: se guarda en `localStorage` y se mantiene entre páginas.
3. **Música de fondo con botón de silenciar (solo en ordenador)**: *Sin Un Plan* (Bon Calso) en bucle y a volumen bajo. Empieza con el primer clic (los navegadores no dejan que suene sola), sigue por donde iba al cambiar de página y recuerda si está silenciada. En móvil y tablet no suena ni sale el botón, porque se cortaba en cada página.
4. **Recorrido horizontal del inicio** (`js/inicio.js`): la rueda y las flechas mueven el collage de lado; zoom del logo, fundido a negro y distorsión de un segundo y medio.
5. **Carrusel 3D** (`js/discos.js`): rueda, arrastre, teclado y clic.
6. **Páginas que se pintan a partir de los datos**: Galería, Vídeo y las fichas se construyen desde `catalogo.js`, `fichas.js` y `videos.js`.
7. **Cartel del menú**: la palabra del edificio cambia según el enlace que señalas.

## Responsive

- **Escritorio:** menú lateral fijo, escalado con la altura de la ventana.
- **Móvil y tablet vertical** (≤ 760 px, móvil en horizontal o ≤ 1100 px en vertical): franja fija arriba con el logo y «Menú», contenido a todo el ancho y botones flotantes en fila abajo a la derecha. En el móvil, el naranja de los botones solo destella al tocar.
- Por página: Discos centra la pila de portadas y deja el texto y «Ver disco» por encima de los botones; Galería pasa a 2 columnas; Vídeo a 2 columnas sin huecos; Del mes muestra los tres candidatos nada más entrar; la ficha se adapta a su espacio con *container queries*.
- Probado con capturas en 393 × 852, 430 × 932, 480 × 1040, 820 × 1180, 1024 × 768 y 1440 × 900, y con el menú abierto. Ninguna página tiene scroll horizontal no deseado.
- Respeta `prefers-reduced-motion` y las zonas seguras del móvil (`env(safe-area-inset-*)`).

---

## Proceso de trabajo con IA

### Herramientas de IA utilizadas

- **Claude (Anthropic)**, en un proyecto de claude.ai con Claude Code: un coordinador que habla con Carmen y hilos de trabajo que escriben el código directamente en su carpeta (ver [AGENTS.md](AGENTS.md)). Ha escrito el HTML, el CSS y el JS, ha buscado datos de los discos, ha recortado imágenes y ha comprimido vídeos y audio.

### Prompts principales

Mensajes reales de Carmen que marcaron el rumbo (copiados tal cual, con sus erratas):

1. «Quiero que me hagas el desarrollo entero de la web del wireframe completo que te he pasado, búscame las imágenes y la información correspondiente de los EPs o discos, además de la agregación de vídeos y así cuando sea necesario.»
2. «https://www.studiomonstro.com/ la idea de la home donde es scroll es seguir esta web: pero con caratulas de discos y otros elementos […] la unica diferencai es que mi scroll es hacia la derecha y el suyo hacia la izquierda»
3. «al principio solo el logo con la animación, SOLO, me gustaba como se hacia un zoom del logo a fundido a negro quiero que haga eso, y que siga haciendo scroll y ya vuelva el fondo blanco con las tiras y los elementos»
4. «ahora en discos, te voy a pasar todos los discos que estan en la carpeta con su respectiva información, la información que falta buscala tu» y, después, «esta es la información que tienes que poner en las tarjetas de cada disco» (PDF con sus textos).
5. «arregla para que sea buen responsive en el movil» y, con capturas del iPhone, «en movil, la pagina de videos no es nada responsive».
6. «he añadido dos videos y un audio para el fondo, quiero que suene la canción pero no super alto, ademas añade un boton de silenciar donde está el boton de cambiar el color y volver al principio»
7. El enunciado de la PEC 06 completo, con la rúbrica, para el repaso final.

### Partes generadas con IA

En el código, los bloques hechos o corregidos con IA llevan un comentario que empieza por **`IA ·`** (muchos con su número de fase de `PLAN.md`), y cada CSS y JS empieza con una línea **`Origen:`**.

- **Generado con IA:** la maquetación de las seis páginas, todo el CSS (botones en forma de gota, carrusel 3D, cuadrícula de Galería, estilo cartel), el JavaScript de las interacciones, la composición del inicio, los recortes PNG sin fondo (osito, cuerpos, piruleta, polaroid, televisores, manos, estrella del menú…), las copias ligeras de los vídeos y del audio, y los datos de los discos que faltaban (fechas, géneros, notas) buscados en la web.
- **Aportado por Carmen y aplicado con IA:** la idea y el diseño (PEC 2 y 3), el logo, las carátulas, los elementos del inicio, los vídeos, la música, los textos de las fichas (PDF) y cada decisión de diseño (ver `PLAN.md`).
- **Corregido con IA tras revisar:** separar CSS y JS en archivos; cabecera y pie en HTML estático; el responsive de móvil y tablet (en varias rondas con capturas de su iPhone); una etiqueta `<video>` sin cerrar que escondía el final del inicio; portadas que no correspondían a su disco; accesibilidad (`aria-current`, `aria-expanded`, `aria-pressed`, `h1`, `alt`).

### Cambios realizados manualmente

En la web con IA, sobre todo la home: la colocación de los elementos hasta que quedaron como yo quería. En el proyecto manual, que es un e-commerce, he ido cambiando cosas del diseño sobre la marcha directamente.

Decisiones de diseño tomadas por Carmen durante el proceso (la IA las aplicó; están todas en `PLAN.md`):
- Disto mezcla artistas; no es una web de un solo grupo.
- El inicio sigue la referencia de studiomonstro.com, con scroll hacia la derecha, intro con zoom a negro y tiras de artista que aparecen una a una.
- Qué elementos van en cada escena, qué recortar y qué dejar con su fondo.
- Los 32 discos del catálogo y los textos de sus fichas.
- Detalles del menú: estrella naranja, palabra del cartel en negro, página activa en negrita.

---

## Comparación con el proyecto manual

**¿Qué ha sido más rápido con IA?**
Tener el enlace y la estructura de las paginas, sin tener que ir creando todos los archivos con toda la documentación.

**¿Qué ha sido más difícil de controlar?**
La animación de la home y la posición de los elementos. Tenía claro lo que quería en mi cabeza, pero explicar con palabras un movimiento o una composición tipo collage es difícil, y he tenido que dar instrucciones muy detalladas.

**¿Qué partes del código has tenido que corregir?**
Principalmente la home: la parte de la animación, porque no se movía como yo quería, y la de la colocación de los elementos, porque no coincidía con la composición que había pensado. También el cambio de nombre a archivos que no querían que estuviesen en ese sitio.

**¿Qué resultado visual es más fiel al diseño de la PEC 3?**
La más fiel es la de IA. Tenía el diseño claro y, como debía explicárselo con detalle, me ceñí más a él. En la manual podía cambiar las cosas directamente, mientras avanzaba con la maquetación cambiaba ideas y el resultado se alejó más del diseño inicial.

**¿Qué has aprendido al comparar ambos procesos?**
Que con IA es importante tener el diseño muy definido antes de empezar, porque el resultado depende de lo bien que lo expliques. A mano tengo más libertad para improvisar y hacer cambios directos, aunque es fácil alejarse del diseño original. Para otro proyecto usaría la IA para montar la base y haría a mano los detalles y las animaciones.

---

## Créditos

Las portadas, fotografías, vídeos y canciones pertenecen a sus artistas y sellos; se usan solo con fines educativos. Tipografías: *Bricolage Grotesque* y *Azeret Mono* (Google Fonts).
