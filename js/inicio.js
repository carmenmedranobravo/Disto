/* =========================================================================
   Disto · inicio · recorrido horizontal
   El lienzo mide 17400 × 1080 px (como el diseño) y se escala a la altura
   de la ventana. La rueda del ratón desplaza en horizontal.
   Composición: escenas por artista inspiradas en studiomonstro.com (referencia de Carmen).
   IA · reescrito para usar el menú compartido (js/disto.js): ahora escucha
   el evento "dr:fit" y lee --sw, así en móvil el lienzo ocupa todo el ancho.
   ========================================================================= */
(function () {
  'use strict';
  var vp = document.getElementById('vp');
  var st = document.getElementById('stage');
  var sp = document.getElementById('sp');
  var hlw = document.getElementById('hlw');
  var hl = document.getElementById('hl');
  var bk = document.getElementById('bk');
  var W = 17400, H = 1080;
  var INTRO = 2200; /* IA · px del lienzo reservados para la intro */
  var cort = document.getElementById('cort');
  var hlt = document.getElementById('hlt');
  var hlv = document.getElementById('hlv');
  var pista = document.getElementById('pista');
  var calma = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* IA · fase 62: ya no hay línea de scroll; esto solo atiende al logo y a la intro */
  function alScroll() {
    var max = vp.scrollWidth - vp.clientWidth;
    /* el logo central desaparece al llegar al final, donde está el pie */
    hl.style.opacity = (max - vp.scrollLeft) < vp.clientWidth * 0.55 ? 0 : 1;
    intro();
  }

  /* IA · intro ligada al scroll: p = 0 al cargar y 1 cuando vuelve el blanco
     0 → 0.4   el logo hace zoom
     0.2 → 0.45 la pantalla funde a negro
     0.45 → 0.7 negro
     0.7 → 1   vuelve el blanco y empiezan las tiras y las piezas */
  function tramo(p, a, b) { return Math.min(1, Math.max(0, (p - a) / (b - a))); }
  function intro() {
    var p = Math.min(1, vp.scrollLeft / (innerHeight / H) / INTRO);
    var quieto = vp.scrollLeft < 4;
    hlt.classList.toggle('reposo', quieto);
    pista.style.opacity = quieto ? 1 : 0;
    if (!quieto) { hlv.style.opacity = 0; hl.style.visibility = ''; }
    var z = tramo(p, 0, 0.45);
    hl.style.transform = 'translate(-50%,-50%) scale(' + (p < 0.45 ? 1 + z * z * 18 : 1) + ')';
    var n = p < 0.7 ? tramo(p, 0.2, 0.45) : 1 - tramo(p, 0.7, 1);
    cort.style.opacity = n;
    cort.style.visibility = n > 0 ? 'visible' : 'hidden';
    /* IA · fase 50: la distorsión es un golpe corto que se dispara UNA sola vez, cuando vuelve el blanco
       tras el fundido a negro, y dura GOLPE ms aunque no se siga haciendo scroll. Luego el logo queda normal. */
    if (!disparado && p >= 0.8 && !calma) {
      disparado = true; t0golpe = performance.now();
      hlt.classList.add('derrite');
      if (!raf) raf = requestAnimationFrame(derrite);
    }
  }

  /* IA · fase 39: tras el fundido a negro el logo se derrite y asoman copias de colores
     por detrás. Se mueve solo, despacio, y más cuanto más rápido se hace scroll. */
  var despierto = 0, raf = null, vel = 0, ultimo = 0, disparado = false, t0golpe = 0, GOLPE = 1400;
  var copias = hlt.querySelectorAll('.hlc');
  var dMap = document.getElementById('dMap'), dTur = document.getElementById('dTur');
  function derrite(t) {
    var x = vp.scrollLeft, dv = Math.abs(x - ultimo); ultimo = x;
    vel = vel * 0.9 + Math.min(dv, 80) * 0.1;
    /* envolvente del golpe: entra de golpe (120 ms) y se apaga suave hasta GOLPE ms */
    var e = Math.max(1, t - t0golpe);
    despierto = e < 120 ? e / 120 : Math.max(0, 1 - Math.pow((e - 120) / (GOLPE - 120), 1.6));
    if (despierto <= 0) {
      hlt.classList.remove('derrite');
      Array.prototype.forEach.call(copias, function (c) { c.style.opacity = 0; });
      dMap.setAttribute('scale', 0); raf = null; return;
    }
    var k = t / 1000, d = despierto, r = d * (26 + vel * 0.6);
    Array.prototype.forEach.call(copias, function (c, i) {
      var a = k * (0.7 + i * 0.25) + i * 2.1;
      c.style.opacity = d * 0.95 * (hl.style.opacity === '0' ? 0 : 1);
      c.style.transform = 'translate(calc(-50% + ' + (Math.cos(a) * r).toFixed(1) + 'px), calc(-50% + ' + (Math.sin(a * 1.3) * r * 0.6).toFixed(1) + 'px)) rotate(' + (Math.sin(a) * d * 2).toFixed(2) + 'deg)';
    });
    if (!calma) {
      dMap.setAttribute('scale', (d * (38 + Math.sin(k * 9) * 12)).toFixed(1));
      dTur.setAttribute('baseFrequency', (0.010 + Math.sin(k * 0.8) * 0.003).toFixed(4) + ' ' + (0.028 + Math.cos(k * 0.6) * 0.006).toFixed(4));
    }
    raf = requestAnimationFrame(derrite);
  }

  /* IA · en reposo el logo cambia de «letra» cada poco, como en la referencia */
  var variantes = ['', 'v1', '', 'v2', '', 'v3'];
  var textos = ['', 'D(I)STØ', '', 'd!5t0', '', 'DIS+O'];
  var k = 0;
  if (!calma) setInterval(function () {
    if (!hlt.classList.contains('reposo')) return;
    k = (k + 1) % variantes.length;
    var logo = !variantes[k];
    hl.style.visibility = logo ? '' : 'hidden';
    hlv.className = variantes[k];
    hlv.textContent = textos[k];
    hlv.style.opacity = logo ? 0 : 1;
  }, 650);

  function fit() {
    var s = innerHeight / H;
    var w = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sw')) || 0;
    vp.style.left = w + 'px';
    hlw.style.left = w + 'px';
    st.style.transform = 'scale(' + s + ')';
    sp.style.width = (W * s) + 'px';
    sp.style.height = '1px';
    alScroll();
  }
  document.addEventListener('dr:fit', fit);
  fit();

  /* la rueda vertical se convierte en desplazamiento horizontal */
  vp.addEventListener('wheel', function (e) {
    e.preventDefault();
    vp.scrollLeft += e.deltaY + e.deltaX;
  }, { passive: false });
  vp.addEventListener('scroll', alScroll, { passive: true });

  addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') vp.scrollBy({ left: 420, behavior: 'smooth' });
    if (e.key === 'ArrowLeft') vp.scrollBy({ left: -420, behavior: 'smooth' });
  });

  /* botón "volver": en el inicio vuelve al principio del recorrido */
  bk.setAttribute('aria-label', 'Volver al principio');
  bk.querySelector('path').setAttribute('d', 'M19 12H5M12 5l-7 7 7 7');
  bk.onclick = function () { vp.scrollTo({ left: 0, behavior: 'smooth' }); };



  /* IA · fase 17: por si el navegador no arranca solo el vídeo de la pantalla */
  Array.prototype.forEach.call(document.querySelectorAll('#lienzo video[autoplay]'), function (v) {
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });
})();
