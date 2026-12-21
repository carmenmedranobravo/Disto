/* Origen: Generado con IA: mosaico que se pinta a partir del catálogo.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · galeria · comportamiento propio de la página */
/* Galería en mosaico: columnas con alturas distintas, el orden se lee por filas */
(function(){
  var R=['1/1','1/1','1/1','1/1','1/1','1/1','1/1','1/1','1/1','1/1','1/1','1/1'];
  var gal=document.getElementById('gal'),last=0;
  function card(d,i){
    var tags=[d.s,d.ty+' · '+d.dt,d.mes?'Disco del mes':null,d.num].filter(Boolean).join(' | ');
    var href='disco.html?d='+d.img.split('/').pop().replace(/\.[a-z]+$/,''),tg=''; /* IA · fase 21: cada portada abre su ficha */
    return '<a class="card" href="'+href+'"'+tg+' title="'+DR.esc(d.nota).replace(/"/g,'&quot;')+'"><div class="im" style="aspect-ratio:'+R[i%R.length]+'"><img src="'+d.img+'" data-fb="'+d.fb+'" alt="Portada de '+DR.esc(d.t)+'" loading="lazy"></div>'
      +'<h2>'+DR.esc(d.t)+'</h2><p>'+DR.esc(d.a)+'<br>'+DR.esc(tags)+'</p></a>'}
  function build(){
    var w=gal.clientWidth,n=w>1100?4:w>700?3:2;if(n===last)return;last=n;
    var cols=[];for(var c=0;c<n;c++)cols.push([]);
    DR.discs.forEach(function(d,i){cols[i%n].push(card(d,i))});
    gal.innerHTML=cols.map(function(c){return '<div class="col">'+c.join('')+'</div>'}).join('')}
  build();addEventListener('resize',build);
})();
