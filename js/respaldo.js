/* Disto · respaldo de imágenes.
   Se carga en el <head> para escuchar los errores de carga desde el principio:
   si una portada o un fotograma remoto (YouTube) no carga, se pone la copia local (data-fb). */
document.addEventListener('error', function (e) {
  var img = e.target;
  if (img && img.tagName === 'IMG' && img.dataset.fb && img.getAttribute('src') !== img.dataset.fb) {
    img.src = img.dataset.fb;
    if (img.dataset.ct) img.classList.add('ct');
  }
}, true);
