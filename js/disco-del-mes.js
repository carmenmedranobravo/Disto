/* Origen: Generado con IA: cinta de texto infinita y animaciones.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · disco-del-mes · comportamiento propio de la página */
(function(){
  /* cinta de texto infinita */
  var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="#0B0B0B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v17M5 13l7 7 7-7"/></svg>';
  var one='<span><span class="tall">Candidatos</span>'+arrow+'</span>';
  document.getElementById('mq').innerHTML=new Array(12).join(one);
  /* comentarios: rotan solos y se pueden elegir */
  var C=[
    ['DJ Mag','Mezcla pop latino, cumbia, UK garage y ambient, de 70 a 140 BPM, y aun así se escucha como un solo disco, fluido y guiado por el ánimo.','Reseña de julio de 2026, resumida'],
    ['YouTube','El directo de tres días pasó de 7,5 millones de visualizaciones, y el canal de Fred again.. sumó más de 300 millones de vistas esa semana.','Blog oficial de YouTube, agosto de 2026'],
    ['Billboard','La mixtape debutó en el número 1 de la lista Top Latin Pop Albums.','Dato recogido por Hypebot']
  ];
  var i=0,t=null,qn=document.getElementById('qn'),qq=document.getElementById('qq'),qc=document.getElementById('qc'),qd=document.getElementById('qd');
  qd.innerHTML=C.map(function(c,k){return '<button aria-label="Lo que dice '+c[0]+'"></button>'}).join('');
  function show(k){i=k;qq.style.opacity=0;setTimeout(function(){qn.textContent=C[i][0];qq.textContent=C[i][1];qc.textContent=C[i][2];qq.style.opacity=1},180);
    [].forEach.call(qd.children,function(b,j){b.classList.toggle('on',j===i)})}
  function auto(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){show((i+1)%C.length)},6500)}
  qd.onclick=function(e){var b=e.target.closest('button');if(!b)return;show([].indexOf.call(qd.children,b));auto()};
  /* IA · fase 66: flechas anterior / siguiente; dan la vuelta y reinician la espera */
  document.getElementById('qprev').onclick=function(){show((i-1+C.length)%C.length);auto()};
  document.getElementById('qnext').onclick=function(){show((i+1)%C.length);auto()};
  show(0);auto();
  document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
})();

/* IA · fase 42: por si el navegador no arranca solo los vídeos */
Array.prototype.forEach.call(document.querySelectorAll('.vid-vivo video'), function (v) {
  v.muted = true;
  var p = v.play();
  if (p && p.catch) p.catch(function () {});
});
