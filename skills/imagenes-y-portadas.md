# Skill · Imágenes y portadas

- Todas las imágenes de la web están en `assets/`; el material original está en `media/`.
- Nombres en minúsculas y sin espacios: `c-nombre.jpg` para carátulas, nombre descriptivo para recortes (`ojos.png`).
- Recortes con transparencia en PNG; fotos y carátulas en JPG.
- Peso orientativo: menos de 300 KB por imagen (comprimir si pasa de ahí).
- Siempre con `alt` descriptivo; si es decorativa, `alt=""`.
- Imagen remota (Deezer, YouTube) → con copia local en `data-fb` por si no carga.
- Portadas del catálogo en `assets/discos/` (cuadradas, máx. 800 px).
- Nuevo disco → añadirlo en `js/catalogo.js` (título, artista, tipo, fecha, género, imagen) y su ficha en `js/fichas.js` (dos párrafos y datos).
- Comprobar siempre que la portada corresponde al texto que la acompaña.
