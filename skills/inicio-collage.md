# Skill · Composición del inicio

**Referencia de Carmen:** studiomonstro.com, con carátulas de discos y otros elementos. La única diferencia es que el recorrido de Disto va hacia la derecha.

Reglas:
0. **Intro:** al cargar, solo el logo, animado (se deforma y cambia de letra). Al hacer scroll el logo hace zoom y funde a negro (sin textos encima); al volver el blanco entra primero una tira gris con un artista y luego las piezas; las demás tiras van apareciendo a lo largo del recorrido, una por escena. Nunca todas de golpe.
1. **Logo DISTO fijo en el centro de la pantalla, al fondo** (`#hlt`, `z-index: 1`). El collage pasa por delante y puede taparlo en parte.
2. **Escenas por artista**: cada grupo es un disco o artista (Latin Mafia, Barry B, rusowsky y Ralphie Choo, D. Valentino, Cruz Cafuné, mezcla). Se marcan con `<!-- IA · escena: … -->`.
3. **Piezas muy grandes y de tamaños muy distintos**: alguna ocupa toda la altura o media pantalla; se salen por los bordes y se solapan. Sin cuadrícula y sin huecos vacíos.
4. Mezclar carátulas con recortes PNG, flechas dibujadas, sellos circulares (`.sello`), marcos de pantalla (`.pantalla`).
5. **No repetir** una imagen en el lienzo.

Técnica: el lienzo `#lienzo` mide 17 400 × 1080 px y `js/inicio.js` lo escala a la altura de la ventana; la rueda del ratón lo mueve hacia la derecha. Las posiciones van en `style` en línea porque son coordenadas de la composición. El pie (`.dfoot.home`) está al final, en x = 16 780.

Distorsión del logo: solo un golpe corto de 1,4 s al volver el blanco (fase 50), nunca permanente.

Descartado por Carmen (fases 5–8 de `PLAN.md`): filtros de distorsión permanentes, desorden al azar, collage apretado alrededor del logo y el wireframe con elementos añadidos en los huecos.
