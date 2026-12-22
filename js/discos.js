/* Origen: Generado con IA: carrusel infinito con rueda, arrastre y teclado.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · discos · comportamiento propio de la página */
/* Carrusel infinito: la posición es continua y las caratulas se reciclan en bucle */
(function(){
  var BACK=2,AHEAD=26,SLOTS=BACK+AHEAD+1;
  var cvs=document.getElementById('cvs'),stage=document.querySelector('.stage');
  var SW=1,SP=1,MOV=false;function measure(){SW=stage.clientWidth;MOV=DR.isMobile();SP=MOV?Math.max(16,SW*.045):Math.max(34,SW*.045)}
  measure();addEventListener('resize',function(){measure();render()});
  var L=DR.discs.slice();
  var pos=0,target=0,shown=null,els=[];
  for(var k=0;k<SLOTS;k++){var e=document.createElement('div');e.className='it';e.style.transition='none';e.innerHTML='<img alt="" draggable="false">';cvs.appendChild(e);els.push(e)}
  function mod(a,n){return((a%n)+n)%n}
  function place(e,o){
    var x,y,z,op,f;
    /* IA · fase 24: en móvil la portada actual va centrada y la pila sube menos */
    var LAND=innerWidth>innerHeight,cw=e.offsetWidth||200;
    var x0=MOV?SW*.05:-SW*.03,ky=MOV?1.2:2.6,ry=MOV?-30:-38;
    /* IA · fase 38: en móvil la pila cabe en el ancho: se ven unas 12 portadas detrás */
    if(MOV){SP=Math.max(7,(SW*.97-x0-cw*.8)/12)}
    var VIS=MOV?12:AHEAD-3;
    if(o>=0){x=x0+o*SP;y=-o*ky;z=-o*70;op=o>VIS?Math.max(0,1-(o-VIS)/2):1;f=Math.min(.7,o*.045)}
    else{x=x0+o*SW*.22;y=-o*1.5;z=o*-90;op=Math.max(0,1+o*1.1);f=0}
    e.style.transform='translate3d('+x+'px,'+y+'vh,'+z+'px) rotateY('+ry+'deg)';
    e.style.opacity=op;e.style.setProperty('--f',f);e.style.zIndex=Math.round(300-o*10);
    e.style.pointerEvents=(o<-.5||op<.3)?'none':'auto';e.classList.toggle('cur',Math.abs(o)<.5)}
  function render(){
    var n=L.length,base=Math.floor(pos),fr=pos-base;
    els.forEach(function(e,k){
      var idx=base-BACK+k,d=L[mod(idx,n)];
      if(e._src!==d.img){e._src=d.img;var im=e.firstChild;im.dataset.fb=d.fb;im.src=d.img;im.alt='Portada de '+d.t}
      e._idx=idx;place(e,k-BACK-fr)});
    var c=mod(Math.round(pos),n);if(c!==shown){shown=c;info(L[c],c,n)}}
  function info(d,c,n){
    var t=document.getElementById('ift');t.style.opacity=0;
    setTimeout(function(){t.textContent=d.t;t.style.opacity=1},120);
    document.getElementById('ify').textContent=d.num+' · '+d.s;
    document.getElementById('ifa').textContent=d.a+' — '+d.ty+', '+d.dt+(d.mes?' · Disco del mes':'');
    /* IA · fase 21: «Ver disco» abre la ficha del disco (disco.html) */
    var g=document.getElementById('go');g.href='disco.html?d='+d.img.split('/').pop().replace(/\.[a-z]+$/,'');g.removeAttribute('target');
    g.setAttribute('aria-label','Ver la ficha de '+d.t);
    document.getElementById('cnt').textContent=String(c+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
    }
  var raf=null;
  function loop(){var d=target-pos;if(Math.abs(d)<.0005){pos=target;render();raf=null;return}
    pos+=d*.12;render();raf=requestAnimationFrame(loop)}
  function kick(){if(!raf)raf=requestAnimationFrame(loop)}
  var snapT=null;function snap(){clearTimeout(snapT);snapT=setTimeout(function(){target=Math.round(target);kick()},140)}
  function step(k){target=Math.round(target)+k;kick()}
  /* rueda / trackpad: avance continuo, se encaja en la caratula más cercana al parar */
  addEventListener('wheel',function(e){target+=(e.deltaY+e.deltaX)/320;kick();snap()},{passive:true});
  /* arrastre */
  var drag=null;
  addEventListener('pointerdown',function(e){if(e.target.closest('.goo,.dh,#fabs,#sb'))return;drag={x:e.clientX,t:target,moved:false}});
  addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>6)drag.moved=true;target=drag.t-dx/140;kick()});
  addEventListener('pointerup',function(e){if(!drag)return;var m=drag.moved;drag=null;
    if(m){target=Math.round(target);kick();return}
    var it=e.target.closest('.it');if(!it)return;var o=it._idx-Math.round(pos);
    if(o===0)document.getElementById('go').click();else{target=Math.round(target)+o;kick()}});
  addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown')step(1);else if(e.key==='ArrowLeft'||e.key==='ArrowUp')step(-1);else if(e.key==='Enter')document.getElementById('go').click()});
  (function(){var g=document.getElementById('go'),T=document.getElementById('gooT'),D=document.getElementById('gooD'),r=null,t0=0;
    var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function w(t){var k=(t-t0)/1000;T.setAttribute('baseFrequency',(0.007+Math.sin(k*3)*0.0025).toFixed(4));D.setAttribute('scale',(14+Math.sin(k*4.2)*5).toFixed(2));r=requestAnimationFrame(w)}
    g.addEventListener('mouseenter',function(){if(still||r)return;t0=performance.now();r=requestAnimationFrame(w)});
    g.addEventListener('mouseleave',function(){cancelAnimationFrame(r);r=null;T.setAttribute('baseFrequency','0.007');D.setAttribute('scale','14')})})();
  var mail=document.querySelector('#fabs a[href^="mailto"]');if(mail)mail.remove();
  var bk=document.getElementById('bk');bk.setAttribute('aria-label','Volver a la primera portada');
  bk.onclick=function(){var r=Math.round(target),n=L.length;target=r-mod(r,n);kick()};
  render();
})();
