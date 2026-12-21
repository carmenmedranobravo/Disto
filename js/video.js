/* Origen: Generado con IA: interacción de los pasos y piezas que se inclinan hacia el cursor.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · video · comportamiento propio de la página */
/* Cómo curamos: al señalar un paso, el resto se apaga y su explicación aparece a la derecha */
(function(){var un=document.querySelector('.un'),d=document.getElementById('und'),base=d.textContent;
  function on(t){un.classList.add('on');un.querySelectorAll('.un-t').forEach(function(x){x.classList.toggle('on',x===t)});d.textContent=t.dataset.d}
  function off(){un.classList.remove('on');un.querySelectorAll('.un-t').forEach(function(x){x.classList.remove('on')});d.textContent=base}
  un.querySelectorAll('.un-t').forEach(function(t){t.addEventListener('mouseenter',function(){on(t)});t.addEventListener('focus',function(){on(t)});t.addEventListener('blur',off)});
  un.addEventListener('mouseleave',off)})();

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
