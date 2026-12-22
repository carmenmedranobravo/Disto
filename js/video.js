/* Origen: Generado con IA: interacción de los pasos y piezas que se inclinan hacia el cursor.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · video · comportamiento propio de la página */
/* Cómo curamos: al señalar un paso, el resto se apaga y su explicación aparece a la derecha */
(function(){var un=document.querySelector('.un'),d=document.getElementById('und'),base=d.textContent;
  function on(t){un.classList.add('on');un.querySelectorAll('.un-t').forEach(function(x){x.classList.toggle('on',x===t)});d.textContent=t.dataset.d}
  function off(){un.classList.remove('on');un.querySelectorAll('.un-t').forEach(function(x){x.classList.remove('on')});d.textContent=base}
  un.querySelectorAll('.un-t').forEach(function(t){t.addEventListener('mouseenter',function(){on(t)});t.addEventListener('focus',function(){on(t)});t.addEventListener('blur',off)});
  un.addEventListener('mouseleave',off)})();

/* IA · fase 27: la página se pinta con los vídeos descargados (js/videos.js)
   y las portadas del catálogo (js/catalogo.js), alternando filas */
(function(){
  var box=document.getElementById('rows');if(!box)return;
  function clave(d){return d.img.split('/').pop().replace(/\.[a-z]+$/,'')}
  var P=window.DISTO_VIDEO_PORTADAS,covers=P?P.map(function(k){return DR.discs.filter(function(d){return clave(d)===k})[0]}).filter(Boolean):DR.discs.slice(),vids=(window.DISTO_VIDEOS||[]).slice();
  function vTile(v){
    var poster='',href=v.d?'disco.html?d='+v.d:v.src;
    return '<figure class="t" data-c="Vídeo"><a class="vid local" href="'+href+'" aria-label="'+DR.esc(v.t+' · '+v.a)+'">'
      +'<video src="'+v.src+'"'+(poster?' poster="'+poster+'"':'')+' autoplay muted loop playsinline preload="auto"></video>'
      +'<span class="tag">Vídeo</span></a><div class="cap"><b>'+DR.esc(v.t)+'</b><span>'+DR.esc(v.a)+'</span></div></figure>'}
  function cTile(d,sq){
    return '<figure class="t" data-c="Portada"><a class="st'+(sq?' sq':'')+'" href="disco.html?d='+clave(d)+'">'
      +'<img class="cv" src="'+d.img+'" data-fb="'+d.fb+'" alt="Portada de '+DR.esc(d.t)+'" loading="lazy"></a>'
      +'<div class="cap"><b>'+DR.esc(d.t)+'</b><span>'+DR.esc(d.a)+' · '+DR.esc(d.ty)+', '+DR.esc(String(d.dt).slice(-4))+'</span></div></figure>'}
  function vRow(){
    if(vids.length>=2)return '<div class="row r2">'+vTile(vids.shift())+vTile(vids.shift())+'</div>';
    /* IA · fase 49: si al último vídeo solo le queda una portada (o ninguna), va a la izquierda y la portada a la derecha */
    if(vids.length===1&&covers.length<2){var c=covers.shift()||window.DR.discs[window.DR.discs.length-1];
      return '<div class="row r2v">'+vTile(vids.shift())+cTile(c,true)+'</div>'}
    if(vids.length===1){var a=covers.shift(),b=covers.shift(),h='<div class="row rm">';
      h+=(a?cTile(a,true):'<span></span>')+vTile(vids.shift())+(b?cTile(b,true):'<span></span>');return h+'</div>'}
    return ''}
  var html=vRow();
  while(covers.length){
    html+='<div class="row r3 nov">'+covers.splice(0,3).map(function(d){return cTile(d)}).join('')+'</div>';
    html+=vRow()}
  html+=vRow();
  box.innerHTML=html;
  /* IA · fase 73: en móvil la cuadrícula va a dos columnas y los vídeos ocupan el ancho entero, así que un grupo
     impar de portadas dejaba un hueco blanco. En cada hueco se añade un disco que no sale en la página; solo se
     ve en móvil (.extra-movil, display:none en ordenador: ni se lee ni recibe foco). */
  (function(){
    var vistas={};box.querySelectorAll('.t a[href^="disco.html?d="]').forEach(function(a){vistas[a.getAttribute('href').split('=')[1]]=1});
    var libres=DR.discs.filter(function(d){return !vistas[clave(d)]}),run=[];
    function cierra(){if(run.length%2&&libres.length){var t=document.createElement('div');t.innerHTML=cTile(libres.shift());
      var f=t.firstChild;f.classList.add('extra-movil');run[run.length-1].after(f)}run=[]}
    box.querySelectorAll('.t').forEach(function(t){if(t.dataset.c==='Vídeo')cierra();else run.push(t)});cierra();
  })();
  box.querySelectorAll('video').forEach(function(v){var p=v.play();if(p&&p.catch)p.catch(function(){})});
})();

/* Al pasar el ratón cada pieza se mueve: se inclina hacia el cursor, la imagen se desplaza en sentido contrario
   y los vídeos se ponen en marcha con un barrido lento */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('.t').forEach(function(t){
    var box=t.querySelector('.vid,.st'),isV=box.classList.contains('vid'),raf=null,px=0,py=0,t0=0;
    function frame(now){var k=(now-t0)/1000,dx=isV?Math.sin(k*.55)*9:0,dy=isV?Math.cos(k*.4)*5:0;
      box.style.setProperty('--mx',(-px*18+dx)+'px');box.style.setProperty('--my',(-py*18+dy)+'px');raf=requestAnimationFrame(frame)}
    box.addEventListener('pointerenter',function(){t0=performance.now();box.style.setProperty('--ms',isV?1.12:1.08);
      if(isV&&!box.classList.contains('playing')){box.classList.add('playing');var p=box.querySelector('.prog');if(p){p.style.animation='none';void p.offsetWidth;p.style.animation=''}}
      if(!raf)raf=requestAnimationFrame(frame)});
    box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5;
      box.style.setProperty('--ry',(px*7)+'deg');box.style.setProperty('--rx',(-py*7)+'deg')});
    box.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);raf=null;px=py=0;
      ['--mx','--my','--rx','--ry','--ms'].forEach(function(v){box.style.removeProperty(v)});
      if(isV)box.classList.remove('playing')});
  });
})();
