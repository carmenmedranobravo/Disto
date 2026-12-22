/* =========================================================================
   Disto · comportamiento compartido por todas las páginas
   - catálogo (DR.discs) a partir de js/catalogo.js
   - escala del menú lateral según la altura de la ventana
   - IA · menú desplegable en móvil (interacción principal pedida en la PEC)
   - tema claro / oscuro (se recuerda entre páginas)
   - barra de progreso de scroll, botón "subir"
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
  document.querySelectorAll('#sb .nv').forEach(function (a) {
    if (a.getAttribute('href') === file) a.setAttribute('aria-current', 'page');
  });

  /* ---------- elementos comunes ---------- */
  var sb = document.getElementById('sb');
  var bar = document.getElementById('bar');
  var thumb = document.getElementById('thumb');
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

  function updBar() {
    if (hscroll) return;
    if (noscroll) { bar.style.display = 'none'; return; }
    var max = root.scrollHeight - innerHeight;
    var r = Math.min(1, innerHeight / root.scrollHeight);
    thumb.style.width = (r * 100) + '%';
    thumb.style.left = ((max > 0 ? scrollY / max : 0) * (100 - r * 100)) + '%';
  }
  DR.updBar = updBar;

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
    bar.style.left = (w + 24) + 'px';
    bar.style.right = mobile ? '84px' : '24px';
    updBar();
    document.dispatchEvent(new Event('dr:fit'));
  }

  /* ---------- IA · menú móvil ---------- */
  function openMenu() {
    root.classList.add('menu-open');
    mbtn.setAttribute('aria-expanded', 'true');
    mbtn.lastChild.textContent = 'Cerrar';
    veil.hidden = false;
    var first = sb.querySelector('.nv');
    if (first) first.focus();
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
  addEventListener('scroll', updBar, { passive: true });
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

  /* ---------- subir ---------- */
  document.getElementById('bk').onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); };

  /* ---------- palabra vertical sobre la imagen del menú ---------- */
  var wt = document.querySelector('#wt span');
  var DEF = '✦';
  function setW(t) {
    if (wt.textContent === t) return;
    wt.style.opacity = 0;
    requestAnimationFrame(function () {
      wt.textContent = t;
      wt.style.fontSize = (t.length <= 7 ? 76 : t.length <= 10 ? 56 : 38) + 'px';
      wt.style.opacity = 1;
    });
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
