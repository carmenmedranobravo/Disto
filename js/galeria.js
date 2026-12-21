/* Origen: Generado con IA: mosaico que se pinta a partir del catálogo.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · galeria · comportamiento propio de la página */
/* Galería en mosaico: columnas con alturas distintas, el orden se lee por filas */
/* IA · fase 25: cuadrícula recta (antes mosaico por columnas). Al pasar el ratón
   la portada sube y asoma el vinilo por la derecha. */
(function(){
  var gal=document.getElementById('gal');
  function card(d){
    var tags=[d.s,d.ty+' · '+d.dt,d.mes?'Disco del mes':null,d.num].filter(Boolean).join(' | ');
    var href='disco.html?d='+d.img.split('/').pop().replace(/\.[a-z]+$/,''); /* IA · fase 21: cada portada abre su ficha */
    return '<a class="card" href="'+href+'" title="'+DR.esc(d.nota).replace(/"/g,'&quot;')+'">'
      +'<div class="marco"><span class="vin" aria-hidden="true"><i style="background-image:url('+d.img+')"></i></span>'
      +'<div class="im"><img src="'+d.img+'" data-fb="'+d.fb+'" alt="Portada de '+DR.esc(d.t)+'" loading="lazy"></div></div>'
      +'<h2>'+DR.esc(d.t)+'</h2><p>'+DR.esc(d.a)+'<br>'+DR.esc(tags)+'</p></a>'}
  gal.innerHTML=DR.discs.map(card).join('');
})();
