# PLAN · Historial del proyecto Disto

Registro de todo lo que se ha hecho en el proyecto, en orden. Cada entrada dice **quién** lo pidió o lo hizo (Carmen o un agente de IA, ver [AGENTS.md](AGENTS.md)), **qué** se hizo y **qué decisión** se tomó.

Leyenda: ✅ hecho · 🔄 en curso · ⏳ pendiente

---

## Fase 0 · Antes de la IA (PEC 1–5, trabajo manual)

- ✅ **PEC 1–2 · Investigación y arquitectura.** Idea de Disto como «galería de discos»: una web para mirar portadas. Cinco páginas: Inicio, Discos, Galería, Vídeo y Disco del mes.
- ✅ **PEC 2 · Wireframe.** Inicio como collage horizontal, Discos como carrusel 3D, Galería en mosaico, Vídeo y Disco del mes.
- ✅ **PEC 3 · Diseño visual en Figma.** Blanco y negro con naranja (`#FF5A1F`), tipografías *Bricolage Grotesque* y *Azeret Mono*, botones en forma de gota (eco del logo), pegatinas, cartelera en el menú lateral. Enlace: [PENDIENTE · Figma]
- ✅ **PEC 4–5 · Maquetación e interacción** del proyecto manual (proyecto final, aparte de esta versión).

## Fase 1 · Primera versión con IA (14 dic 2026)

- ✅ Carmen pide a la IA el desarrollo completo de la web a partir del wireframe, con imágenes, información de los discos y vídeos. *(Agente de desarrollo)*
- ✅ Se generan las 5 páginas en HTML/CSS/JS, con un catálogo de 12 discos, el disco del mes con tracklist y 7 vídeos de YouTube.
- ✅ Problema técnico: las imágenes remotas (Deezer, YouTube) no siempre cargan. Solución: cada imagen remota lleva una copia local de respaldo (`data-fb`).
- ✅ Se genera también una versión en un solo archivo para la vista previa.

## Fase 2 · Correcciones de contenido (dic 2026)

- ✅ **Corrección de Carmen:** Disto no es solo de LATIN MAFIA; mezcla artistas (Barry B, rusowsky, D. Valentino, Cruz Cafuné, Ralphie Choo…).
- ✅ Se identifica cada portada del wireframe con su disco (hoja numerada `portadas-del-catalogo.jpg`). Carmen permite que la IA proponga el disco de cada portada.
- ✅ Catálogo final de 12 discos en `js/catalogo.js`.

## Fase 3 · Rediseño del inicio (21 dic 2026)

- ✅ Carmen sube elementos nuevos (ojo, ojos, cámara, cóctel, pantone, dados, estrellas, radiocasete, One Way, edificio…) y carátulas. Pide un inicio «más cargado». *(Agente del inicio)*
- ✅ Primera propuesta con fichas y textos → **rechazada por Carmen:** «en el index solamente quiero imágenes y elementos sin información, no títulos ni nada».
- ✅ Reglas que fija Carmen para el inicio: sin textos, sin repetir elementos, ninguna imagen cuadrada tal cual, el logo DISTO fijo en el centro y siempre visible, «medio cargado», con un recorrido con sentido.
- ✅ Nuevo recorrido (lienzo de 9500 px): Mirar → Azul → Horizonte → Rojo → Hecho a mano → Noche → Caras → Estudio → One Way (vuelve al principio).
- ✅ Juegos con las carátulas: vinilo que sale de la funda, disco con agujero, bordes rotos, tiras y abanico. Al pulsar un vinilo o un disco, gira.
- ✅ Detectado: en el móvil en vertical el menú lateral ocupa casi toda la pantalla.

## Fase 4 · Versión de entrega PEC 06 (21 dic 2026)

- ✅ Carmen pide la versión completa en su carpeta local, con la rúbrica de la PEC 06. *(Agente de organización y responsive)*
- ✅ **Organización del código:** el CSS y el JS estaban dentro de cada HTML. Se separan en `css/disto.css` + un CSS por página y `js/disto.js` + un JS por página; los datos van en `js/catalogo.js`.
- ✅ **Cabecera y pie en HTML estático** (antes se generaban con JS).
- ✅ **Responsive móvil:** el menú lateral pasa a ser un panel desplegable con botón «Menú» por debajo de 760 px (y en móvil horizontal). Botones flotantes abajo a la derecha. Ajustes en Discos (ficha, carrusel y pie). Probado en 1440×900, 390×844 y 844×390.
- ✅ Corregidas las rutas de las máscaras CSS del logo al mover el CSS a `css/` (`url(../assets/…)`).
- ✅ Accesibilidad: `aria-current`, `aria-expanded`, `aria-pressed`, `h1` en el inicio, `alt` en todas las imágenes.
- ✅ Marcado de lo hecho con IA: comentarios `IA ·` y cabecera `Origen:` en cada CSS/JS.
- ✅ Git: repositorio local con `.gitignore` y `.gitattributes`.
- ✅ Documentación: `README.md`, `PLAN.md`, `AGENTS.md` + `agents/`, `SKILLS.md` + `skills/`.

## Fase 5 · Logo definitivo e inicio con distorsión (21 dic 2026)

- ✅ Carmen añade el logo definitivo (`media/logo-black.png`). Se recorta, se pasa a PNG con transparencia y sustituye a `assets/logo-disto.png` en toda la web (menú, pie, inicio y Del mes). *(Agente de organización y responsive)*
- ✅ **Petición de Carmen:** el inicio estaba «muy limpio y ordenado»; quiere más desorden y distorsión, que no sea tan plano.
- ✅ Desorden: posiciones, tamaños (×0,75–1,45) y giros (hasta ±24°) cambiados a propósito; algunas piezas cruzan ahora la franja del logo y se solapan entre ellas.
- ✅ El logo pasa a una capa propia **encima** de las imágenes con `mix-blend-mode: difference`: siempre se ve, aunque algo pase por detrás, y se invierte sobre las imágenes.
- ✅ Distorsión con filtros SVG: imágenes «derretidas» (`feTurbulence` + `feDisplacementMap`, como el logo), separación de color RGB y el propio logo ondulando despacio.
- ✅ Movimiento: al desplazarse, cuanto más rápido, más se derrite todo, más se separa el color y más se tuerce el lienzo (`skewX`). Cada pieza tiene una profundidad (`data-d`) y se mueve a distinta velocidad (paralaje). Textura de grano por encima.
- ✅ Respeta `prefers-reduced-motion` (sin movimiento extra).

## Fase 6 · Inicio compacto y mezclado (21 dic 2026)

- ✅ **Aclaración de Carmen:** por «distorsión» quería decir que no sea ordenado: mezcla, elementos más compactos, que llame más la atención; el inicio estaba «súper vacío».
- ✅ Collage denso: el lienzo pasa de 9500 a 5600 px de ancho, las piezas son más grandes (×1,05–1,55), se solapan, se mezclan los temas y cruzan por detrás del logo, con capas (`z-index`) al azar.
- ✅ Imágenes nuevas sacadas de `media/` (sin repetir ninguna): bodegón de Agorazein, el perro dibujado, el smiley, medio vinilo recortado; y piezas que ya estaban en `assets/` sin usar: cordero, edificios de cómic, estatua, skyline y la cara naranja.
- ✅ Elementos para mezclar sin repetir imágenes: cinta adhesiva rasgada, estrellas naranjas y tramas de puntos.
- ✅ El logo vuelve a ser negro, encima de todo, con contorno blanco de pegatina para que siempre se lea sobre el collage.
- ✅ Distorsión líquida más suave (menos derretido) y repartida entre menos piezas.

## Fase 7 · Logo al fondo y piezas alrededor (21 dic 2026)

- ✅ **Indicación de Carmen:** «no tanto»; el logo al fondo y los elementos alrededor, sin orden, desorganizados, que toquen un poco el logo pero sin estar tan centrados.
- ✅ El logo vuelve a la capa de fondo, detrás de las piezas, sin contorno.
- ✅ Las piezas se reparten arriba y abajo del logo al azar, con separaciones irregulares (unas se amontonan y otras dejan aire). Su borde entra o se queda a unos 40 px de la franja del logo, teniendo en cuenta el giro de cada una, así que lo rozan pero no lo tapan.
- ✅ Menos relleno: lienzo de 6800 px, la mitad de cintas, estrellas y tramas, y sin cruzar el centro.

## Fase 8 · Vuelta al concepto original del inicio (21 dic 2026)

- ✅ **Carmen:** «se ha ido por completo el concepto que tenía». Vuelve a pasar su wireframe original (`disto.html`): solo quiere **añadir elementos** para que no esté tan vacío.
- ✅ El inicio vuelve a ser **exactamente la composición del wireframe**: mismas imágenes, posiciones, giros, pegatinas y flechas de puntos, lienzo de 6300 px y el logo al fondo, detrás del collage.
- ✅ Se quitan los experimentos de las fases 5–7 (desorden al azar, filtros de distorsión, grano, inclinación, paralaje, cintas y tramas).
- ✅ Se añaden 23 elementos en los huecos, con el mismo estilo (carátulas giradas, alguna redonda, recortes, pegatinas de estrella y flechas): portadas con un perro dibujado, el smiley, MVRK, la diana, el retrato rosa, la calavera, la roja y blanca, la de las dos figuras, la del bebé bajo el agua, la del rostro, la del edificio y la del coche; recortes de Barry B con el teléfono, el garabato NSQK, la señal One Way, el sello de lacre, los ojos rojos y el búho y cocodrilo; tres pegatinas y dos flechas.
- ✅ Ninguna imagen añadida repite una que ya estuviera en el wireframe.

## Fase 9 · Inicio con la referencia de Studio Monstro (21 dic 2026)

- ✅ **Carmen:** la home tiene que seguir la idea de studiomonstro.com, pero con carátulas de discos y otros elementos, y con el recorrido hacia la derecha. Pasa siete capturas de la referencia.
- ✅ El logo DISTO queda fijo en el centro de la pantalla, al fondo, y el collage pasa por delante en horizontal.
- ✅ El lienzo se organiza en **escenas por artista** (Latin Mafia, Barry B, rusowsky y Ralphie Choo, D. Valentino, Cruz Cafuné y una de mezcla): piezas muy grandes y de tamaños muy distintos (algunas ocupan toda la altura), que se salen por los bordes, se solapan y a veces tapan parte del logo.
- ✅ Elementos de la referencia adaptados: tiras verticales con el nombre del artista en tipografía grande, sellos circulares que giran, flechas dibujadas, una portada dentro de un marco de pantalla, recortes y pegatinas.
- ✅ Lienzo de 13 400 px; el pie va al final (x = 12 780). Cada escena va marcada con `<!-- IA · escena: … -->` en `index.html`.

## Fase 10 · Intro con el logo y cortinilla (21 dic 2026)

- ✅ **Carmen:** al entrar solo debe verse el logo, animado; al empezar el scroll, primero una cortinilla con el nombre de un artista y después todo el contenido hasta el final.
- ✅ Al cargar: solo el logo en el centro. Se deforma suavemente (como si fuera blando) y cada poco cambia de «letra» (`D(I)STØ`, `d!5t0`, `DIS+O`), como el logo de la referencia. Abajo, una pista «scroll →».
- ✅ Al hacer scroll: el logo crece, la pantalla se cierra en negro desde el centro y cruza **LATIN MAFIA** en letra enorme. La cortinilla sale hacia la izquierda y empieza el collage.
- ✅ Se quitan las tiras con nombres de artista del collage: ese papel lo hace ahora la cortinilla.
- ✅ El collage se desplaza 3000 px a la derecha para dejar sitio a la intro (lienzo de 16 400 px; pie en x = 15 780). Todo va ligado al scroll en `js/inicio.js` (función `intro`). Con «reducir movimiento» activado, el logo no se anima.
- ⏳ Carmen añadirá vídeos propios a la carpeta para meterlos en el recorrido.

## Fase 11 · Cortinilla de tiras con varios artistas (21 dic 2026)

- ✅ **Carmen:** la cortinilla negra con LATIN MAFIA gigante daba la sensación de que la web era de ese grupo. Quiere como cortinilla las tiras grises con los nombres de los artistas. La animación del logo se queda.
- ✅ La cortinilla ahora son seis tiras grises con cuadrícula, una por artista (Latin Mafia, Barry B, rusowsky, D. Valentino, Cruz Cafuné, Ralphie Choo), que entran desde la derecha y luego se abren hacia la izquierda para dejar paso al collage.
- ✅ Vuelven al collage las tres tiras de artista de la fase 9 (LATIN MAFIA, RUSOWSKY y CRUZ CAFUNÉ), en sus escenas.

## Fase 12 · Las tiras van apareciendo a lo largo del recorrido (21 dic 2026)

- ✅ **Carmen:** no quiere que todas las tiras salgan de golpe. Primero la de un artista y luego los elementos; las demás tiras van apareciendo a lo largo del scroll.
- ✅ Se quita la cortinilla de seis tiras y el crecimiento del logo. Al cargar, solo el logo animado (sigue cambiando de letra y deformándose).
- ✅ Lo primero que entra al hacer scroll es la tira de LATIN MAFIA y, justo después, las piezas. Luego aparecen BARRY B, RUSOWSKY y CRUZ CAFUNÉ, cada una al empezar su escena.
- ✅ Lienzo de 15 200 px; pie en x = 14 580.

## Fase 13 · Zoom del logo y fundido a negro (21 dic 2026)

- ✅ **Carmen:** al principio solo el logo con su animación. Le gustaba el zoom del logo con fundido a negro de la fase 10 y lo quiere de vuelta, pero sin el texto gigante. Después, al volver el fondo blanco, las tiras y los elementos.
- ✅ Al hacer scroll el logo hace zoom hasta llenar la pantalla y todo funde a negro. Si sigues, vuelve el blanco y entra la tira de LATIN MAFIA con las primeras piezas; las demás tiras siguen apareciendo una a una (fase 12).
- ✅ Lienzo de 17 400 px: los primeros 2200 px quedan vacíos para la intro; pie en x = 16 780.

## Fase 14 · Primera escena más llena (21 dic 2026)

- ✅ **Carmen:** le gusta mucho el inicio, pero la primera escena tras el negro (tira LATIN MAFIA, sello, ojo) se veía vacía.
- ✅ Se añaden cinco piezas en esa escena: la portada del atardecer rosa arriba a la derecha, el retrato naranja abajo a la izquierda, los ojos rojos entre la tira y el sello, la estrella cromada y el sello de lacre rozando el logo. Ninguna repite imagen. El resto del recorrido no cambia.

## Fase 15 · No digas nada recortada y Cruz Cafuné despejada (21 dic 2026)

- ✅ **Carmen:** la portada de No digas nada podía ir sin fondo y quedar más chula; la portada de Cruz Cafuné (Capricornio, Cáncer, Virgo) tapaba su tira.
- ✅ No digas nada: se recorta el personaje dibujado y se quita el fondo de fuera (`assets/no-digas-nada-recorte.png`). Queda como pegatina con borde blanco y sombra suave, que se balancea despacio (clase `.pegatina-viva`).
- ✅ Cruz Cafuné: la tira se mueve un poco a la izquierda y la portada un poco a la derecha, así la tira se ve entera.
- ✅ Carmen: la pegatina no debe moverse y debe ser más pequeña → quieta y a 600 px de ancho (antes 900).

## Fase 16 · Elementos nuevos de Carmen (21 dic 2026)

- ✅ **Carmen** añade cinco elementos (cuerpos, hard, osito, frase y s) para ponerlos en sitios medio vacíos.
- ✅ La frase («Change is scary but so is staying the same») y el corredor rojo (`s`) se pasan a PNG sin el fondo blanco (`assets/frase.png`, `assets/corredor.png`). Cuerpos, hard y osito se dejan con su fondo, tal cual (`assets/cuerpos.jpg`, `hard.jpg`, `osito.jpg`).
- ✅ Huecos rellenados: la piruleta (hard) sustituye al atardecer rosa de la primera escena, que estaba repetido con otra portada de Barry B; el osito y el corredor van bajo la pegatina de No digas nada; los cuerpos de luz, arriba entre la pegatina y la pantalla; la frase, entre Cruz Cafuné y la mezcla.
- ✅ Carmen: quitar el fondo al osito y a los cuerpos, «con más estilo» → osito recortado con su imperdible como pegatina con sombra (`assets/osito.png`) y cuerpos de luz sin el negro, solo el brillo naranja (`assets/cuerpos.png`), más grandes y girados.

## Fase 17 · Vídeo en la pantalla (21 dic 2026)

- ✅ **Carmen:** quiere que la pantalla de la escena de Latin Mafia sea su vídeo («rusowsky - neo roneo ft. LATIN MAFIA», en `media/`) y que se reproduzca todo el rato sin darle al play.
- ✅ La imagen se cambia por un `<video>` con `autoplay muted loop playsinline` (los navegadores solo dejan arrancar solos los vídeos sin sonido). La portada de 9 months & 50 hours queda como imagen de espera (`poster`). `js/inicio.js` llama a `play()` por si acaso.
- ℹ️ El vídeo se queda en `media/` con su nombre original; en el HTML los espacios van como `%20`.

## Fase 18 · Segunda pantalla con vídeo (21 dic 2026)

- ✅ **Carmen:** quitar el círculo de la pintura (Fortuna Kid) en la escena de Barry B y poner otro recuadro con vídeo.
- ✅ En su lugar va una segunda pantalla con «rusowsky - mwah 3 ft. Dinamarca» (`media/`), igual que la primera: en bucle, sin sonido y sin tener que darle al play.

## Fase 19 · Piruleta sin fondo e intercambio (21 dic 2026)

- ✅ **Carmen:** quitar el fondo a la piruleta e intercambiarla con el atardecer rosa.
- ✅ La piruleta se recorta con su envoltorio, sin el fondo negro (`assets/hard.png`), y pasa a la escena de Barry B. El atardecer rosa (portada de Infancia mal calibrada) sube a la primera escena, donde estaba la piruleta.

## Fase 20 · Catálogo de Discos con los discos de Carmen (21 dic 2026)

- ✅ **Carmen** pasa su tabla de 21 discos (disco, artista y archivo) y pide buscar la información que falta.
- ✅ `js/catalogo.js` se rehace con esos 21 discos, en el orden de la tabla. Datos buscados en la web: tipo (álbum, EP, mixtape), fecha, género y una nota breve. Portadas en `assets/discos/`, con nombres sin espacios ni «&».
- ✅ El disco del mes ya no depende de la posición: se marca con `"mes": true` (9 months & 50 hours). Cambiado en `js/discos.js` y `js/galeria.js`.
- ℹ️ Correcciones: «Hijos de la Ruina, Vol. 3» es de Natos y Waor (Hijos de la Ruina es la saga); el EP de Cruz Cafuné se titula «☉cáncer ↑capricornio ☾virgo» (2021). Los enlaces llevan a la búsqueda del disco en YouTube, salvo Daisy y 9 months & 50 hours, que van al vídeo.
- ℹ️ El atardecer rosa del inicio es la portada de Rosa&Rojo (D. Valentino), no la de Infancia mal calibrada: corregido el texto alternativo.
- ✅ Carmen añade 4 discos más (Gorillaz, Lana Del Rey, The Fray y TLC): van al final del catálogo, con sus portadas en `assets/discos/`. Ahora son 25.

## Fase 21 · Ficha de cada disco (21 dic 2026)

- ✅ **Carmen:** «Ver disco» tiene que llevar a una página con un resumen de cada disco.
- ✅ Nueva página `disco.html` (con `css/disco.css` y `js/disco.js`). Es una sola plantilla: lee el disco de la dirección (`disco.html?d=<portada>`) y muestra portada, título, artista, etiquetas, un resumen de dos párrafos, datos (canciones, fecha, sello, producción, sencillos…), botón a YouTube y enlaces al disco anterior y siguiente (también con las flechas del teclado).
- ✅ Los resúmenes están en `js/fichas.js`, uno por disco (25). Escritos con IA a partir de lo buscado en la web; los de discos muy conocidos (Nirvana, Arctic Monkeys, Tyler, Gorillaz, Lana Del Rey, The Fray, TLC, Drake) se escribieron sin buscarlos y conviene revisarlos.
- ✅ «Ver disco» (Discos) y cada portada de Galería abren ahora la ficha. La ficha de 9 months & 50 hours tiene además un botón al disco del mes.

## Fase 22 · Favicon (21 dic 2026)

- ✅ **Carmen:** favicon con la D del logo. Se recorta la D de `assets/logo-disto.png`, con un borde blanco de pegatina para que se vea en pestañas claras y oscuras: `favicon.ico`, `assets/favicon.png` y `assets/apple-touch-icon.png`, enlazados en las seis páginas.

## Fase 23 · Título de pestaña (21 dic 2026)

- ✅ **Carmen:** no quiere «Disto — Home» en la pestaña, solo «Disto» con el favicon. Todas las páginas (y las fichas de disco) muestran ahora solo «Disto».

## Fase 24 · Responsive en móvil y tablet (21 dic 2026)

- ✅ **Carmen:** «arregla para que sea buen responsive en el movil» (capturas de Discos y Galería en móvil y de un iPad).
- ✅ Las tablets en vertical (hasta 1100 px) usan también el menú de móvil; antes salía el menú lateral enorme y el contenido cortado.
- ✅ Franja superior fija en móvil con el logo a la izquierda y el botón Menú a la derecha (Galería, Vídeo, Del mes y fichas de disco).
- ✅ Discos en móvil: la pila de portadas va centrada, más grande y menos girada; en horizontal la portada va a la izquierda y el texto a la derecha. Se puede arrastrar con el dedo.
- ✅ Galería en móvil: el título y los datos de cada disco se ven oscuros siempre (en móvil no hay «pasar el ratón»).
- Comprobado en capturas a 393×852, 820×1180, 844×390 y 1440×900 (escritorio sin cambios).

## Fase 25 · Galería recta con vinilo al pasar el ratón (21 dic 2026)

- ✅ **Carmen:** «la galeria esta movida y rara, ponme todas las portadas rectas y que hagan alguna animacion cuando pasa el raton».
- ✅ El mosaico por columnas pasa a ser una cuadrícula recta: portadas cuadradas, alineadas por filas (4 columnas en escritorio, 3 en pantallas medianas, 2 en móvil).
- ✅ Al pasar el ratón la portada sube y se aparta un poco a la izquierda con sombra, y por la derecha asoma su vinilo girando, con la portada en la etiqueta central.
- Nota técnica: la clase `.fr` ya existía en disto.css (marco con borde), por eso el contenedor se llama `.marco`.

## Fase 26 · Flechas de Remix Icon (21 dic 2026)

- ✅ **Carmen:** no le gustan las flechas de texto (↗ → ←), que en Windows se ven como emoji de WhatsApp; pide iconos tipo Remix Icon.
- ✅ Todas las flechas de texto se cambian por los SVG de Remix Icon (arrow-right-up-line, arrow-right-line, arrow-left-line; licencia Apache 2.0), puestos dentro del HTML con la clase `.ri` (en css/disto.css), para que no dependan de ninguna fuente externa.
- Dónde: «Ver en YouTube» (Vídeo y Del mes), «Escuchar en YouTube», «Todos los discos» y anterior/siguiente en las fichas de disco, y «scroll» del inicio.

## Fase 27 · Vídeo con vídeos propios y portadas (21 dic 2026)

- ✅ **Carmen:** la página Vídeo tiene que tener portadas de discos y los vídeos que ella descargue (de momento los dos de rusowsky).
- ✅ Fuera las miniaturas de YouTube, los directos y los carteles inventados. La página se pinta sola con JS: los vídeos de `js/videos.js` (mp4 de `media/`, en bucle y sin sonido) intercalados con las portadas de los 25 discos del catálogo, en filas de 2 vídeos y de 3 portadas. Con un número impar de vídeos, el último va en una fila portada · vídeo · portada.
- ✅ Cada vídeo y cada portada abre la ficha de su disco. Se mantiene la sección «Cómo curamos».
- Para añadir un vídeo: copiar el .mp4 en `media/` y añadir una línea en `js/videos.js` (instrucciones en el propio archivo).

## Fase 28 · Vídeo con menos portadas (21 dic 2026)

- ✅ **Carmen:** no quiere todos los discos en Vídeo; mañana descargará más vídeos.
- ✅ Solo salen 6 portadas, elegidas en `window.DISTO_VIDEO_PORTADAS` (js/videos.js): Daisy, 9 months & 50 hours, Infancia mal calibrada, ☉cáncer ↑capricornio ☾virgo, Rosa&Rojo y Supernova.
- ⏳ Pendiente: añadir los vídeos que Carmen descargue.

## Fase 29 · Dos discos más (22 dic 2026)

- ✅ **Carmen:** añade Cicatrices (Natos y Waor) y San Jorge (Recycled J).
- ✅ Entran al final del catálogo (27 discos), con su ficha. Datos buscados en la web: Cicatrices, 13 feb 2018, 13 canciones (lahiguera.net); San Jorge, álbum doble, primera parte el 31 ene 2025, n.º 7 en España (lahiguera.net, Highxtar).

## Fase 30 · Ficha de disco responsive (22 dic 2026)

- ✅ **Carmen:** «la zona de información del album es 0 responsive».
- ✅ La ficha se adapta al ancho real del contenido con container queries (no al de la pantalla), así también funciona en portátiles pequeños con el menú lateral:
  - ancho: portada a la izquierda y texto a la derecha, como antes;
  - mediano (tablet, portátil pequeño): portada pequeña junto al título, artista y etiquetas, y el resumen y los datos debajo a todo el ancho;
  - estrecho (móvil): todo en una columna, datos en lista, botón a todo el ancho y menos espacio arriba.
- Comprobado a 393, 820, 1024 y 1440 px, también con un título largo (Lana Del Rey).

## Fase 31 · Anterior / siguiente y logo duplicado (22 dic 2026)

- ✅ **Carmen:** anterior y siguiente no eran responsive (en móvil quedaban en escalera) y en la ficha se veía el logo dos veces al abrir el menú.
- ✅ Anterior / siguiente: dos columnas iguales con etiqueta («Anterior», «Siguiente») y el título del disco debajo, que puede ocupar varias líneas.
- ✅ Con el menú abierto en móvil se esconde el logo de la franja de arriba (el menú ya tiene el suyo). Vale para todas las páginas.

## Fase 32 · Casanova (22 dic 2026)

- ✅ **Carmen:** añade Casanova, de Recycled J. Entra al final del catálogo (28 discos), con su ficha. Datos de Highxtar: junio de 2023, 12 canciones sin colaboraciones, producción de Pablo Rouss, Selecta y Kiddo Manteca.

## Fase 33 · Modo oscuro en móvil (22 dic 2026)

- ✅ **Carmen:** en modo oscuro la franja de arriba de la ficha salía blanca con el logo casi invisible, y el botón Menú era naranja; lo quiere blanco.
- ✅ La franja superior pasa a negro en modo oscuro (la regla de color oscuro perdía contra la del modo claro por especificidad) y el botón Menú es blanco con texto negro en todas las páginas.

## Fase 34 · Fuera «Inicio» y «Email» de la cabecera (22 dic 2026)

- ✅ **Carmen:** quita los enlaces «Inicio» y «Email» de arriba del menú lateral. El logo ya lleva al inicio y el correo sigue en el pie. Cambiado en las seis páginas.

## Fase 35 · Copyright en el menú (22 dic 2026)

- ✅ **Carmen:** en lugar de «Instagram» y «Bandcamp» al final del menú lateral quiere «© 2026 Disto. All rights reserved.». Cambiado en las seis páginas.

## Fase 36 · Textos de las fichas de Carmen (22 dic 2026)

- ✅ **Carmen:** pasa un PDF («Discos Raros: textos de las fichas») con el texto de los 27 discos: dos párrafos y cinco datos (canciones y duración, salida, artista o miembros, mejor canción con reproducciones en Spotify, escucha también).
- ✅ Volcados tal cual en `js/fichas.js`. En `js/catalogo.js` se actualizan artista, tipo, fecha y género de cada disco según el PDF (p. ej. Cruzzi, D.Valentino, «Hijos de la Ruina» como artista del Vol. 3, «Fred again.. & LATIN MAFIA», San Jorge el 23 abr 2025) y el orden pasa a ser el del PDF (San Jorge 26, Cicatrices 27). Casanova, que no está en el PDF, queda en el 28 con su texto anterior.
- Las búsquedas de «Escuchar en YouTube» se rehacen con el nuevo artista y título.

## Fase 37 · Enlaces a Spotify (22 dic 2026)

- ✅ **Carmen:** el botón de la ficha tiene que llevar a Spotify, no a YouTube.
- ✅ «Escuchar en YouTube» pasa a «Escuchar en Spotify». Cada disco abre la búsqueda de su artista y título en Spotify (open.spotify.com/search/…), porque el PDF no traía los enlaces directos a cada álbum. Si Carmen pasa los enlaces exactos, basta con cambiar el campo `url` de cada disco en `js/catalogo.js`.
- Los dos vídeos de YouTube que había (Daisy y 9 months & 50 hours) se guardan en el campo `yt`.

## Fase 38 · Arreglos de móvil vistos en iPhone (22 dic 2026)

- ✅ **Carmen** (capturas de su iPhone en la web publicada): Vídeo no era responsive; en la ficha el contenido asomaba por encima de la cabecera al hacer scroll; en Del mes quiere ver los candidatos sin hacer scroll; Discos tenía que verse entero.
- ✅ Común: en móvil el margen derecho reservado a los botones (--gr) baja de 72 a 16 px; la franja superior cubre también la barra de estado del iPhone (env(safe-area-inset-top)) y se añade `theme-color` blanco.
- ✅ Vídeo: una sola cuadrícula de dos columnas sin huecos, vídeos a todo el ancho, textos que no se salen; «Cómo curamos» en una columna.
- ✅ Del mes: los tres candidatos caben en la primera pantalla (el primero ancho y los otros dos debajo) y la cinta «CANDIDATOS» es más baja.
- ✅ Discos: la pila de portadas cabe en el ancho (portada a la izquierda y unas 12 detrás), el texto queda por encima de los botones y el pie no se corta con la barra de Safari (100dvh y safe-area).

## Fase 39 · Logo que se deforma con colores detrás (22 dic 2026)

- ✅ **Carmen:** después del zoom y el fundido a negro, cuando vuelve el blanco con el logo, quiere que el logo se distorsione con colores por detrás.
- ✅ Detrás del logo negro hay tres copias en naranja, azul y rosa que se mueven despacio en círculos, y un filtro SVG (feTurbulence + feDisplacementMap) derrite el logo. Aparece a la vez que vuelve el blanco y se intensifica cuanto más rápido se hace scroll. El zoom y el negro siguen igual. Con «reducir movimiento» activado no hay deformación.

## Fase 40 · Distorsión solo un momento y menú sin «Pasa el ratón» (22 dic 2026)

- ✅ **Carmen:** la distorsión del logo solo un momento; cuando pasa la tira de LATIN MAFIA, el logo vuelve a la normalidad. La intensidad baja mientras la tira cruza el centro (x 3500 → 3900 del lienzo).
- ✅ Quitado «Pasa el ratón / Ir a» (.sb-hint) del menú en las seis páginas.

## Fase 41 · Supernova más pequeña, como funda con vinilo (22 dic 2026)

- ✅ **Carmen:** la portada de Supernova (Ralphie Choo, la del gorro) era demasiado grande y se veía pixelada. Ahora mide 520 × 520 px en vez de ocupar toda la altura, va algo girada, con sombra, y por la derecha asoma un vinilo que gira despacio (.funda en css/inicio.css).
- ✅ Corregido el texto alternativo: la del gorro es Supernova de Ralphie Choo (antes ponía Daisy) y la del gorila amarillo es Daisy de rusowsky.

## Fase 42 · Vídeos propios en Del mes (22 dic 2026)

- ✅ **Carmen:** añadió dos vídeos a media/ y los quiere en los dos reproductores de Del mes, reproduciéndose todo el rato.
- ✅ Arriba «Te Estoy Correteando» en directo (Palacio de los Deportes, 30 jul 2026); abajo el videoclip de «Hey Hey». En bucle, sin sonido, sin botón de play.
- ✅ El directo original pesaba 268 MB (GitHub no acepta archivos de más de 100 MB) y estaba en AV1 4K, que algunos iPhone no reproducen. Copias recomprimidas a H.264, 854 px, sin audio, en assets/video/ (23 MB y 1 MB). Los originales de media/ no se han tocado.

## Fase 43 · Escena de Ralphie Choo según el montaje de Carmen (22 dic 2026)

- ✅ **Carmen:** pasó un montaje de cómo quiere la escena y añadió elementos a media/elements (polaroid, tele, manos).
- ✅ Recortes nuevos: assets/polaroid.png (marco con el interior blanco; el original traía el cuadriculado de transparencia pintado), assets/teles.png (sin el fondo gris) y assets/manos.png (sin el fondo negro ni la firma).
- ✅ Portada de Supernova girada -28° arriba a la izquierda con el vinilo asomando; polaroid girada igual encima de su esquina con los televisores dentro; cantante barroco arriba a la derecha; martini sobre la O; manos debajo del martini pisando el amarillo; gorila (Daisy) más grande abajo a la derecha. Quitada la cámara.

## Fase 44 · Vídeos de Del mes alineados abajo (22 dic 2026)

- ✅ **Carmen:** quedaba un hueco debajo de los vídeos, junto al final del tracklist. Ahora la columna de vídeos baja y termina a la misma altura que «14 pistas · 47:02» (.tl .vs{align-self:end}).

## Fase 45 · Manos con el cóctel y cantante junto a la tira (22 dic 2026)

- ✅ **Carmen:** que las manos coincidan con el cóctel y el cantante barroco más grande y pegado a la tira de RUSOWSKY.
- ✅ El martini baja y se coloca detrás de la mano de arriba: los dedos rodean el tallo y la base asoma debajo, como si la sujetara. Están en el mismo lienzo, así que se mueven juntos.
- ✅ El cantante pasa de 270 a 340 px de ancho y su borde derecho toca la tira (así se disimula el corte recto del recorte).

## Fase 46 · Vídeos de Bon Calso, Cruzzi y Judeline (22 dic 2026)

- ✅ **Carmen:** en el inicio, quitar el círculo de Nevermind y poner un recuadro con el vídeo de Bon Calso; en Vídeo, añadir ese y los otros dos nuevos.
- ✅ Originales en media/ (100, 108 y 232 MB, en AV1/VP9) recomprimidos a H.264 sin sonido en assets/video/: boncalso-200kmh.mp4 (13 MB), cruzzi-foxy-eyes.mp4 (13 MB), judeline-inri.mp4 (4 MB). Originales añadidos al .gitignore.
- ✅ Inicio: pantalla con «200 km/h» de Bon Calso en el sitio de Nevermind, junto a la Estatua de la Libertad, en bucle y sin sonido.
- ✅ Vídeo: js/videos.js suma INRI (abre la ficha de Bodhiria), Foxy Eyes y 200 km/h. Campo nuevo opcional p = imagen mientras carga.
- ✅ Arreglo: a la etiqueta <video> de Bon Calso le faltaba el cierre </video>, así que todo lo que venía detrás en el inicio (dados, smiley, NSQK, IGOR, Drake, el pie…) quedaba oculto dentro del vídeo. Cerrada y comprobado que el final vuelve a verse.

## Fase 47 · Cabecera en iPhone y portadas de Discos más abajo (22 dic 2026)

- ✅ **Carmen:** en su iPhone el contenido se seguía viendo por detrás de la hora y la batería; y en Discos (móvil) la pila de portadas quedaba muy arriba con un hueco enorme hasta el texto.
- ✅ Cabecera: la franja fija de arriba ahora es un elemento real (#mtop, lo crea js/disto.js) en vez de un ::before, porque el Safari de iOS 26 colorea la barra de estado según el elemento fijo pegado arriba; además se alarga 200 px hacia arriba para tapar lo que pase por detrás. No se puede comprobar sin un iPhone real.
- ✅ Discos en móvil vertical: la pila se centra en el hueco entre la cabecera y el texto (reserva 230 px para el texto) y crece un poco en móviles altos. Comprobado a 393×852, 393×740 (con la barra de Safari), 430×932, 480×1040 y 820×1180.

## Fase 48 · Cuatro discos más (22 dic 2026)

- ✅ **Carmen:** añadió las portadas de Fortuna (Barry B), Elige tu propia aventura (Carolina Durante), Lágrimas pa otro día (Dellafuente) y Cowboys de la A3 (Arde Bogotá).
- ✅ Catálogo (ahora 32) y fichas con datos buscados: lahiguera.net (FORTUNA KID, Elige tu propia aventura, Cowboys de la A3) y Highxtar (Lágrimas pa otro día). «Fortuna» es el disco FORTUNA KID (6 nov 2026); «Fortuna» es su primera canción.
- ⚠️ En Del mes, el candidato FORTUNA KID usa la portada del cuadro de colores (portada-05, elegida en el wireframe); la portada real es la del trébol que pasó Carmen. Pendiente de que ella decida si se cambia.
- ✅ Del mes: el candidato FORTUNA KID ya usa la portada real del trébol (assets/discos/barryb-f.jpg).

## Fase 49 · Última fila de Vídeo y vídeos sin carátula de espera (22 dic 2026)

- ✅ **Carmen:** el último vídeo (200 km/h) salía solo y centrado; ahora va a la izquierda con la portada de Lágrimas pa otro día a la derecha (fila .r2v).
- ✅ Los vídeos enseñaban un instante la portada de Daisy (era la imagen de espera, poster). Quitada en todos los vídeos de Vídeo, del inicio y de Del mes: ahora cargan directamente el vídeo.

## Fase 50 · La distorsión del logo es un golpe corto (22 dic 2026)

- ✅ **Carmen:** la distorsión del logo tiene que pasar una vez al hacer scroll y luego quedarse normal.
- ✅ Ahora se dispara UNA sola vez por visita, cuando vuelve el blanco tras el fundido a negro, y dura 1,4 s aunque no se siga haciendo scroll: entra de golpe y se apaga suave. Después el logo queda normal, también si se vuelve atrás. Más fuerte que antes (copias de color más separadas y ondulación rápida), como un fallo de señal.

## Fase 51 · «Escuchar el disco» de Del mes a Spotify (22 dic 2026)

- ✅ El botón de 9 months & 50 hours lleva a Spotify (antes a Deezer), con la misma búsqueda que su ficha; no se encontró el enlace directo del álbum.

## Fase 52 · Música de fondo, botón de silenciar y dos vídeos más (22 dic 2026)

- ✅ **Carmen:** música de fondo bajita y un botón de silenciar junto a los de tema y subir; añadió dos vídeos y un audio a media/.
- ✅ Música: «Sin Un Plan» de Bon Calso (assets/audio/sin-un-plan.m4a, AAC normalizado a -24 LUFS para que suene bajo también en iPhone). js/disto.js la pone en bucle a volumen 0,35 en todas las páginas; si el navegador bloquea que arranque sola, empieza con el primer clic, toque o tecla. Guarda por dónde iba (sessionStorage) y si está silenciada (localStorage).
- ✅ Botón #mu en #fabs, el primero, con altavoz con ondas (suena) o con aspa (silenciada) y etiqueta accesible.
- ✅ Vídeo: TU EX (Nico Miseria & Simona) y Sin Un Plan (Bon Calso), copias ligeras en assets/video/ (2 y 11 MB). Dos portadas más (FORTUNA KID, Elige tu propia aventura) para que la cuadrícula no deje huecos.
- ✅ Originales en .gitignore.

## Fase 53 · Estrella nueva en el menú y página activa como el logo (22 dic 2026)

- ✅ **Carmen:** cambiar la estrella del cartel del menú por la suya (roja) y poner la página activa en negro con letra como la del logo.
- ✅ assets/estrella-header.png: recortada de su JPG, sin fondo y con la estrella blanca de dentro transparente. Sustituye al ✦ naranja; sigue desapareciendo al pasar por un enlace para dejar ver la palabra.
- ✅ Página activa: Bricolage Grotesque 800 condensada, mayúsculas, en negro (blanco en modo oscuro) y con un filtro SVG «gelatina» (#navGoo, creado en js/disto.js) que redondea las letras como el logo.

## Fase 54 · Corrección: la letra tipo logo va en la palabra del cartel (22 dic 2026)

- ✅ **Carmen:** se refería a la palabra que sale en el cartel del edificio al pasar el ratón, no a los enlaces. Los enlaces vuelven a su letra; la página activa solo en negro y negrita.
- ✅ #wt span en negro, sin multiply y con el filtro #navGoo (más fuerte, pensado para letra grande). En modo oscuro el cartel sigue siendo claro, así que la palabra sigue saliendo negra.

## Fase 55 · Rojo de la estrella al pasar el ratón y cartel con su letra (22 dic 2026)

- ✅ **Carmen:** el naranja de los enlaces al pasar el ratón, al rojo de la estrella; la palabra del cartel con la letra de antes pero en negro.
- ✅ .nv:hover en #9B111E (en modo oscuro, al invertirse el menú, sale un rojo más claro que se lee bien). #wt span sin el filtro, condensada como antes y en negro.

## Fase 56 · Menú: negrita al pasar el ratón y en la página actual (22 dic 2026)

- ✅ **Carmen:** al pasar el ratón, en vez de cambiar de color, negrita; y la página visitada queda marcada en negrita.
- ✅ .nv:hover sin color, solo font-weight 700. La página activa ya iba en negro y negrita; en la ficha de un disco (disco.html) se marca «Discos».

## Fase 57 · La música de fondo pasa a ser neo roneo (22 dic 2026)

- ✅ **Carmen:** cambiar el audio por neo roneo (media/neo-roneo.webm).
- ✅ assets/audio/neo-roneo.m4a (AAC, normalizado a -24 LUFS, 2,7 MB). Mismo volumen, bucle y botón. Clave nueva en sessionStorage (drMusicaNeoT) para que empiece desde el principio y no donde iba la anterior. Quitada la copia de Sin Un Plan; su original en media/ sigue ahí y el vídeo de Sin Un Plan sigue en Vídeo.

## Fase 58 · Candidatos de Del mes (22 dic 2026)

- ✅ **Carmen:** las portadas de los candidatos no correspondían a su texto (Daisy llevaba la de Supernova y Moonlight922 la de Cáncer). Nuevos candidatos: Siempre (Agorazein), FORTUNA KID (Barry B, con «Nuevo») y Más Cara (Bad Gyal), con datos del catálogo; cada uno abre su ficha.

## Fase 59 · Botones sin naranja pegado en el móvil (22 dic 2026)

- ✅ **Carmen:** en el móvil los botones se quedaban naranjas después de tocarlos. Era el :hover, que en pantallas táctiles se queda activo. Con @media (hover:none) vuelven a su aspecto normal y el naranja solo destella al pulsar (:active). Afecta a los flotantes, «Menú», los botones de Del mes y los de la ficha. En ordenador, igual que antes; el foco con teclado sigue marcado.

## Fase 60 · Estrella del menú en naranja (22 dic 2026)

- ✅ **Carmen:** la estrella del cartel, en el naranja del hover de los botones (#FF5A1F, var(--acc)). Misma forma y posición; se ha recoloreado assets/estrella-header.png.

## Fase 61 · Barra de scroll solo en el inicio (22 dic 2026)

- ✅ **Carmen:** la línea de progreso del scroll solo en el home. Quitado #bar de Discos, ficha, Galería, Vídeo y Del mes; js/disto.js ya no falla si no existe. El carrusel de Discos no dependía de ella.

## Fase 62 · Sin línea de scroll en toda la web (22 dic 2026)

- ✅ **Carmen:** quitar también la línea del inicio. Fuera #bar/#thumb del HTML, sus reglas de css/disto.css y el código de js/disto.js. En js/inicio.js la función de scroll (ahora alScroll) sigue moviendo la intro y escondiendo el logo al final.

## Fase 63 · Repaso final con el enunciado y la rúbrica (22 dic 2026)

- ✅ **Carmen:** pasó el enunciado y la rúbrica de la PEC 06 para comprobar que se cumple todo.
- ✅ HTML: las seis páginas con `lang="es"`, un `h1`, `alt` en todas las imágenes y sin ids repetidos; quitado un `</div>` sobrante en el inicio. Todos los enlaces y archivos locales existen.
- ✅ Responsive: sin scroll horizontal en 393, 820, 1024 y 1440 px; menú abierto revisado. Al abrir el menú, el foco va a la página actual.
- ✅ Documentos al día: README (repositorio, web publicada, 32 discos, vídeos, música, prompts reales, comparación con propuesta de datos), AGENTS (+ agente de contenido y multimedia), SKILLS (+ vídeos y audio), `.gitattributes` con vídeo y audio como binarios.

## Fase 64 · Respuestas de Carmen en el README (22 dic 2026)

- ✅ Carmen escribió los cambios manuales y las cinco respuestas de la comparación; se copian tal cual en el README. La PEC 3 de la versión con IA no tiene Figma: la hizo con Claude.

## Fase 65 · La música sigue por donde iba en el móvil (22 dic 2026)

- ✅ **Carmen:** en el móvil, al cambiar de página la canción se paraba y empezaba de nuevo.
- ✅ Causa: mientras la canción esperaba al primer toque se guardaba un 0 cada segundo, y Safari ignora `currentTime` si se fija antes de tener los metadatos. Ahora el punto se aplica en `loadedmetadata` y justo antes de sonar, y solo se guarda si está sonando (también al pulsar un enlace, en `pagehide` y en `visibilitychange`). Probado: con la canción en el segundo 42, la página siguiente arranca en el 42.
- ⏳ Que siga sonando sin un toque al cambiar de página no es posible con páginas separadas: Safari exige un gesto en cada carga. Se descartó convertir la web en una sola página el día de la entrega.

## Fase 66 · Flechas en los comentarios de Del mes (22 dic 2026)

- ✅ **Carmen:** una flecha a cada lado de la caja de comentarios para pasarlos más fácil.
- ✅ Botones #qprev / #qnext con el estilo de los botones flotantes y flechas Remix, a medio salir del recuadro; dan la vuelta al llegar al final, actualizan los puntos y reinician el paso automático. Las comillas se han separado un poco de los bordes para que no se toquen, también en móvil.

## Fase 67 · Comprobación final antes de entregar (22 dic 2026)

- ✅ Referencia del diseño de la PEC 3 en el repositorio: `docs/pec3/wireframe-disto.html` (wireframe navegable hecho con Claude) y `docs/pec3/wireframe-inicio.png`, enlazados en el README.
- ✅ Revisadas otra vez las flechas de los comentarios y la música en móvil, tablet y escritorio.
- ✅ El repositorio de GitHub es público (se puede leer sin iniciar sesión). Lo último subido es «avances»; los cambios de las fases 63–67 están preparados (`git add`) pero falta el commit y el push.

## Fase 68 · Imagen al compartir el enlace (22 dic 2026)

- ✅ **Carmen:** que al compartir el enlace salga una foto con el logo de Disto distorsionado.
- ✅ `assets/og-disto.jpg` (1200 × 630, 34 KB): el logo negro ondulado con copias naranja, azul y rosa detrás, centrado y con margen. Etiquetas `og:` y `twitter:card` en las seis páginas, con la dirección completa en https://disto-ashy.vercel.app/. Actualizada la descripción, que aún decía que la web era solo de LATIN MAFIA.

## Fase 69 · Música en el iPhone: segundo intento (22 dic 2026)

- ✅ **Carmen:** con la fase 65 ya publicada, en su iPhone la música seguía empezando de cero al cambiar de página y el icono salía tachado.
- ✅ Causa probable: Safari acepta `currentTime` antes de cargar el audio y lo devuelve como si estuviera puesto, pero luego empieza en 0; como la comprobación se fiaba de ese valor, se daba por colocado y se guardaba el tiempo nuevo. Ahora se comprueba cuando ya hay audio (loadedmetadata, canplay, playing, seeked, timeupdate) y se vuelve a colocar hasta que está donde iba; solo entonces se guarda.
- ✅ Icono: tachado solo si se ha silenciado. Esperando el primer toque sale normal, y pulsar el botón en ese estado la pone a sonar.
- ✅ Carmen había vuelto a poner «Sin Un Plan» como música en `js/disto.js` (commit «cambios finales»); se respeta.
- ⏳ Sin iPhone para probarlo: en Chrome vuelve al segundo 42 como debe. Que siga sonando sin tocar al cambiar de página sigue sin ser posible con páginas separadas.

## Fase 70 · Enlace de Instagram (22 dic 2026)

- ✅ **Carmen:** el botón de Instagram del pie debe ir a Instagram en otra pestaña. En las 6 páginas lleva ahora `href="https://www.instagram.com/"`, `target="_blank"`, `rel="noopener noreferrer"` y la etiqueta «Instagram (se abre en otra pestaña)». Sin perfil concreto: Carmen no ha dado ninguna cuenta.
- ✅ Los demás enlaces externos (Spotify y YouTube) ya se abrían en otra pestaña; ahora todos llevan `rel="noopener noreferrer"`.

## Fase 71 · Vista previa del enlace más pequeña (22 dic 2026)

- ✅ **Carmen:** en WhatsApp el logo salía demasiado grande y la distorsión no dejaba leerlo; el título debía ser solo «Disto».
- ✅ Nueva imagen `assets/og-disto-2.jpg` (1200×630, 22 KB, nombre nuevo para que WhatsApp no use la guardada): logo de 460 px dentro del cuadrado central, distorsión suave, los colores solo asoman por el borde. Comprobado a 80 px: se lee DISTO.
- ✅ `og:title` y `twitter:title` = «Disto» en las 6 páginas; la descripción se queda. `assets/og-disto.jpg` ya no se usa (Carmen puede borrarlo).

## Fase 72 · Música solo en ordenador (22 dic 2026)

- ✅ **Carmen:** en el móvil la música parecía que fallaba al cambiar de página; la quiere solo en ordenador.
- ✅ `js/disto.js`: si el puntero es táctil y no hay hover (móviles y tablets), no se crea el audio, no sale el botón #mu y no se descarga el archivo. Se decide por el puntero, no por el ancho: una ventana estrecha en el ordenador la mantiene. Los otros dos botones flotantes se juntan solos.
- ✅ Comprobado en Chrome: en escritorio 3 botones y el audio se descarga; simulando pantalla táctil, 2 botones y ninguna descarga de audio. README al día.

## Fase 73 · Sin huecos en las cuadrículas del móvil (22 dic 2026)

- ✅ **Carmen:** en móvil quedaban huecos blancos en Vídeo y en Del mes.
- ✅ Vídeo (`js/video.js`): tras pintar la página, cada grupo impar de portadas entre vídeos recibe un disco que no sale en la página (Siempre, Headshot, Número 7, Maracucho Bueno Muere Chiquito), con su ficha. Clase `.extra-movil`: solo se ve con la cuadrícula de dos columnas; en ordenador `display:none` (ni se lee ni recibe foco).
- ✅ Del mes: las 7 fotos dejaban una sola con 4 y 2 columnas (≤1250 px); se añade Bodhiria de Judeline solo en esos anchos. A 7 columnas no cambia nada.
- ✅ Pie en móvil con más margen abajo para que los botones flotantes no pisen el correo.
- ✅ Comprobado a 500, 820, 1024×1366 y 1440 px: ninguna fila coja.

## Fase 74 · Menú del móvil: primero la estrella (22 dic 2026)

- ✅ **Carmen:** al abrir el menú desde el inicio salía «Discos» en el cartel en vez de la estrella.
- ✅ El foco iba al primer enlace. Ahora, si no hay página marcada (inicio), va al panel (`tabindex=-1`, sin contorno) y se ve la estrella; dentro de una página va a su enlace y sale su palabra (en la ficha, «Discos»).
- ✅ La palabra del cartel no llegaba a salir en Discos y en las fichas: el cambio se hace con `setTimeout` en lugar de `requestAnimationFrame`.

## Fase 75 · Del mes sin la foto azul en móvil y README (22 dic 2026)

- ✅ **Carmen:** en Del mes, en vez de añadir un disco, quitar la foto azul en el móvil. Fuera Bodhiria (fase 73). La foto azul («Siento que merezco más», `.ph-azul`) se oculta hasta 1250 px; quedan 6 piezas: 2+2+2 en móvil y 3+3 en tablet (901–1250 px pasa a 3 columnas). En pantalla grande salen las 7.
- ✅ Pie: comprobado con tres botones y el scroll al final entre 500 y 1100 px en Galería, Del mes, Vídeo y la ficha: los botones no tapan el correo.
- ✅ README: la frase del e-commerce aclara que es el proyecto manual, y la PEC 3 dice que el diseño se hizo con Claude, no en Figma. No ha aparecido el zip del diseño; se mantiene la referencia a `docs/pec3/`.

## Pendiente (Carmen)

- [x] Diseño de la PEC 3: sin enlace de Figma (lo hizo con Claude); anotado en el README.
- [x] «Cambios realizados manualmente» y las cinco respuestas de la comparación, escritas por Carmen y copiadas tal cual en el README.
- [ ] `git add .`, commit y push; comprobar la web publicada en el iPhone.
- [ ] Entregar en Classroom: enlace del repositorio (el README ya lleva la referencia al diseño de la PEC 3, en docs/pec3/).

---

### Cómo seguir este archivo

Cada cambio nuevo se añade al final, en una fase nueva, con la fecha, quién lo pidió y qué se hizo. Haz también un commit de git con un mensaje que lo resuma.
