# Skill · Vídeos y audio

## Vídeo nuevo
1. Carmen deja el original en `media/` (no se toca ni se renombra).
2. Copia ligera para la web en `assets/video/nombre-corto.mp4`:
   `ffmpeg -i original.mp4 -an -vf scale=854:-2 -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart assets/video/nombre.mp4`
   - Sin sonido (`-an`): los vídeos de la web van en bucle y silenciados.
   - H.264: los AV1 o VP9 que bajan de YouTube no se ven en todos los iPhone.
   - Menos de 25 MB; GitHub rechaza archivos de más de 100 MB.
3. Si el original pesa mucho, añadirlo a `.gitignore`.
4. En el HTML: `<video autoplay muted loop playsinline preload="auto">`, **sin `poster`** (Carmen no quiere que se vea una portada antes).
5. Página Vídeo: añadir una línea en `js/videos.js` (`src`, `t`, `a` y, si tiene ficha, `d`). La cuadrícula se recoloca sola.

## Música de fondo
- Archivo en `assets/audio/` (AAC .m4a), normalizado bajo (`loudnorm=I=-24`), porque en iPhone no se puede bajar el volumen desde JavaScript.
- Se cambia en `js/disto.js` (`new Audio(...)`). Si cambia la canción, cambiar también la clave de `sessionStorage` para que empiece desde el principio.
- Siempre con el botón de silenciar `#mu` en los `#fabs`.
