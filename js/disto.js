/* =========================================================================
   Disto · comportamiento compartido por todas las páginas
   - catálogo (DR.discs) a partir de js/catalogo.js
   - escala del menú lateral según la altura de la ventana
   - IA · menú desplegable en móvil (interacción principal pedida en la PEC)
   - tema claro / oscuro (se recuerda entre páginas)
   - botón "subir"
   - palabra vertical sobre la imagen del menú
   - vídeos de YouTube que se cargan al pulsar
   ========================================================================= */
(function () {
  'use strict';
  var DR = window.DR = {};
  var root = document.documentElement;
  var body = document.body;
  /* IA · fase 47: franja fija de arriba en móvil (ver #mtop en css/disto.css) */
  if (!document.getElementById('mtop')) { var mt = document.createElement('div'); mt.id = 'mtop'; mt.setAttribute('aria-hidden', 'true'); body.insertBefore(mt, body.firstChild); }

  /* ---------- catálogo ---------- */
  DR.discs = (window.DISTO_CATALOGO || []).map(function (d, i) {
    d.n = i + 1;
    d.num = 'N.º ' + String(d.n).padStart(2, '0');
    return d;
  });
  DR.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };

  /* ---------- página actual en el menú ---------- */
  var file = location.pathname.split('/').pop() || 'index.html';
  /* IA · fase 56: la ficha de un disco cuenta como Discos en el menú */
  if (file === 'disco.html') file = 'discos.html';
  document.querySelectorAll('#sb .nv').forEach(function (a) {
    if (a.getAttribute('href') === file) a.setAttribute('aria-current', 'page');
  });

  /* ---------- elementos comunes ---------- */
  var sb = document.getElementById('sb');
  var mbtn = document.getElementById('mbtn');
  var veil = document.getElementById('mveil');
  var noscroll = body.hasAttribute('data-noscroll');
  var hscroll = body.hasAttribute('data-hscroll'); /* inicio: el scroll lo lleva js/inicio.js */

  /* IA · corregido: en móvil vertical el menú lateral se escalaba por la altura
     y ocupaba casi toda la pantalla. Ahora, por debajo de 760px de ancho
     (o en pantallas bajas y estrechas), el menú se esconde y se abre con el botón "Menú". */
  /* IA · fase 24: también las tablets en vertical (p. ej. iPad, 820 px) usan el menú de móvil */
  var mq = matchMedia('(max-width: 760px), (max-height: 500px) and (max-width: 1000px), (max-width: 1100px) and (orientation: portrait)');
  DR.isMobile = function () { return mq.matches; };

  /* IA · fase 62: la línea de progreso del scroll se ha quitado de toda la web */

  function fit() {
    var mobile = mq.matches;
    root.classList.toggle('is-mobile', mobile);
    var s, w;
    if (mobile) {
      /* en móvil el menú es un panel: se escala para caber en alto y en ancho */
      s = Math.min(innerHeight / 1080, (innerWidth * 0.88) / 384);
      w = 0;
    } else {
      s = innerHeight / 1080;
      w = 384 * s;
      closeMenu();
    }
    sb.style.transform = 'scale(' + s + ')';
    root.style.setProperty('--sw', w + 'px');
    root.style.setProperty('--sbs', s);
    document.dispatchEvent(new Event('dr:fit'));
  }

  /* ---------- IA · menú móvil ---------- */
  function openMenu() {
    root.classList.add('menu-open');
    mbtn.setAttribute('aria-expanded', 'true');
    mbtn.lastChild.textContent = 'Cerrar';
    veil.hidden = false;
    /* IA · repaso final: al abrir el menú el foco va a la página actual, no siempre a «Discos» */
    /* IA · fase 74: desde el inicio (ninguna página marcada) el foco va al panel y no a «Discos»,
       para que en el cartel se vea la estrella naranja */
    var first = sb.querySelector('.nv[aria-current="page"]');
    if (first) { first.focus(); if (typeof setW === 'function') setW(first.dataset.t); }
    else { sb.setAttribute('tabindex', '-1'); sb.focus({ preventScroll: true }); }
  }
  function closeMenu() {
    if (!root.classList.contains('menu-open')) return;
    root.classList.remove('menu-open');
    mbtn.setAttribute('aria-expanded', 'false');
    mbtn.lastChild.textContent = 'Menú';
    veil.hidden = true;
  }
  mbtn.addEventListener('click', function () {
    root.classList.contains('menu-open') ? closeMenu() : openMenu();
  });
  veil.addEventListener('click', closeMenu);
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { closeMenu(); mbtn.focus(); }
  });
  DR.closeMenu = closeMenu;

  addEventListener('resize', fit);
  fit();

  /* ---------- tema claro / oscuro ---------- */
  var th = document.getElementById('th');
  function syncTheme() { th.setAttribute('aria-pressed', root.classList.contains('dark') ? 'true' : 'false'); }
  th.addEventListener('click', function () {
    var dark = root.classList.toggle('dark');
    try { localStorage.dr = dark ? 'dark' : 'light'; } catch (e) {}
    syncTheme();
  });
  syncTheme();

  /* ---------- IA · fase 52: música de fondo ("Sin Un Plan", Bon Calso) ----------
     Suena bajita y en bucle en toda la web. Si el navegador no deja que arranque sola,
     empieza con el primer clic, toque o tecla. Al cambiar de página sigue por donde iba
     y recuerda si estaba silenciada. El archivo ya está bajado de volumen (en iPhone
     el volumen no se puede cambiar desde JavaScript). */
  /* IA · fase 72: solo en ordenador. En móvil y tablet (pantalla táctil, sin ratón) la música se cortaba en cada
     página y parecía que la web fallaba: ahí ni suena, ni sale el botón, ni se descarga el audio. Se decide por el
     tipo de puntero, no por el ancho: una ventana estrecha en el ordenador la mantiene. */
  var conRaton = !(matchMedia('(pointer: coarse)').matches && !matchMedia('(hover: hover)').matches);
  if (conRaton) (function () {
  var ICON_ON = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="#0B0B0B" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#0B0B0B" stroke-width="2" stroke-linecap="round"/></svg>';
  var ICON_OFF = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="#0B0B0B" stroke-width="2" stroke-linejoin="round"/><path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="#0B0B0B" stroke-width="2" stroke-linecap="round"/></svg>';
  /* IA · fase 69: en Safari de iPhone el arreglo de la fase 65 no bastaba. Safari acepta currentTime antes de
     cargar el audio y lo «devuelve», pero luego empieza desde 0. Ahora, cuando ya hay audio cargado y al
     empezar a sonar, se comprueba de verdad dónde está y, si no es donde iba, se vuelve a colocar; y solo se
     guarda el punto cuando ya está bien colocado. */
  var callada = false;
  try { callada = localStorage.drMute === '1'; } catch (e) {}
  var tGuardado = 0;
  try { tGuardado = parseFloat(sessionStorage.drMusicaNeoT) || 0; } catch (e) {}
  var musica = new Audio('assets/audio/sin-un-plan.m4a');
  musica.loop = true; musica.volume = 0.35; musica.preload = 'auto';
  var puesto = !(tGuardado > 1), intentos = 0;
  function ponT() {
    if (puesto || musica.readyState < 1) return;
    if (Math.abs(musica.currentTime - tGuardado) < 2) { puesto = true; return; }
    if (intentos++ > 6) { puesto = true; return; } /* si no hay manera, sigue desde donde esté */
    try { musica.currentTime = tGuardado; } catch (e) {}
  }
  ['loadedmetadata', 'canplay', 'playing', 'seeked'].forEach(function (t) { musica.addEventListener(t, ponT); });
  musica.addEventListener('timeupdate', function () { if (!puesto) ponT(); });
  var mu = document.createElement('button');
  mu.className = 'fab'; mu.id = 'mu';
  var fabs = document.getElementById('fabs');
  if (fabs) fabs.insertBefore(mu, fabs.firstChild);
  function pintaMu() {
    /* IA · fase 69: tachado solo si Carmen la ha silenciado; esperando el primer toque no lo parece */
    var suena = !callada;
    mu.innerHTML = suena ? ICON_ON : ICON_OFF;
    mu.setAttribute('aria-label', (callada || musica.paused) ? 'Activar la música' : 'Silenciar la música');
    mu.setAttribute('aria-pressed', suena ? 'false' : 'true');
  }
  function suena() {
    if (callada) return;
    var pr = musica.play();
    if (pr && pr.then) pr.then(pintaMu, function () { pintaMu(); });
  }
  function primerGesto(e) {
    if (e && e.target && e.target.closest && e.target.closest('#mu')) return; /* el botón ya decide */
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { removeEventListener(t, primerGesto, true); });
    suena();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, primerGesto, true); });
  mu.addEventListener('click', function () {
    /* silenciada o esperando el primer toque: el botón la pone a sonar; sonando: la silencia */
    if (callada || musica.paused) { callada = false; suena(); }
    else { callada = true; musica.pause(); }
    try { localStorage.drMute = callada ? '1' : '0'; } catch (e) {}
    pintaMu();
  });
  musica.addEventListener('play', pintaMu);
  musica.addEventListener('pause', pintaMu);
  function guardaT() {
    if (musica.paused || !puesto) return; /* sin sonar todavía: se conserva el punto anterior */
    try { sessionStorage.drMusicaNeoT = String(musica.currentTime || 0); } catch (e) {}
  }
  addEventListener('pagehide', guardaT);
  document.addEventListener('visibilitychange', function () { if (document.hidden) guardaT(); });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href]')) guardaT(); }, true);
  setInterval(guardaT, 1000);
  pintaMu();
  suena();
  })();

  /* IA · fase 53-54: filtro «gelatina» como el logo para la palabra del cartel del menú */
  (function () {
    var d = document.createElement('div');
    d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><filter id="navGoo" x="-10%" y="-40%" width="120%" height="180%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d"/><feGaussianBlur in="d" stdDeviation="3"/><feComponentTransfer><feFuncA type="linear" slope="12" intercept="-5"/></feComponentTransfer></filter></svg>';
    document.body.appendChild(d);
  })();

  /* ---------- subir ---------- */
  document.getElementById('bk').onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); };

  /* ---------- palabra vertical sobre la imagen del menú ---------- */
  var wt = document.querySelector('#wt span');
  /* IA · fase 53: en reposo se ve la estrella roja de Carmen; al pasar por un enlace, la palabra */
  var wtS = document.querySelector('#wt .wt-star');
  var DEF = '';
  function setW(t) {
    if (wt.textContent === t) return;
    wt.style.opacity = 0;
    if (wtS) wtS.style.opacity = t ? 0 : 1;
    /* IA · fase 74: setTimeout y no requestAnimationFrame: en Discos y en las fichas la palabra no llegaba a salir */
    setTimeout(function () {
      wt.textContent = t;
      wt.style.fontSize = (t.length <= 7 ? 76 : t.length <= 10 ? 56 : 38) + 'px';
      wt.style.opacity = 1;
    }, 40);
  }
  sb.addEventListener('mouseover', function (e) { var a = e.target.closest('.nv'); setW(a ? a.dataset.t : DEF); });
  sb.addEventListener('mouseleave', function () { setW(DEF); });
  sb.addEventListener('focusin', function (e) { var a = e.target.closest('.nv'); if (a) setW(a.dataset.t); });

  /* ---------- vídeos: el iframe de YouTube se crea solo al pulsar ---------- */
  document.addEventListener('click', function (e) {
    var v = e.target.closest('.vid[data-yt]');
    if (!v || v.querySelector('iframe')) return;
    e.preventDefault(); e.stopPropagation();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.title = v.dataset.title || 'Vídeo';
    v.appendChild(f);
    v.classList.add('on');
  }, true);

  /* reproductor de maqueta (sin vídeo real): play / pausa con barra de progreso */
  document.addEventListener('click', function (e) {
    var v = e.target.closest('.vid');
    if (!v) return;
    var on = v.classList.toggle('playing');
    if (on) { var p = v.querySelector('.prog'); if (p) { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; } }
  });
})();
