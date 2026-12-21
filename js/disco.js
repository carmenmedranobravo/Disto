/* Origen: Generado con IA (ficha de cada disco a partir del catálogo).
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · disco · rellena la ficha según ?d=<nombre de la portada> */
(function () {
  'use strict';
  var L = DR.discs, F = window.DISTO_FICHAS || {};
  function clave(d) { return d.img.split('/').pop().replace(/\.[a-z]+$/, ''); }
  var q = new URLSearchParams(location.search).get('d');
  var i = Math.max(0, L.findIndex(function (d) { return clave(d) === q; }));
  var d = L[i], f = F[clave(d)] || { r: [d.nota], d: [] };
  function $(id) { return document.getElementById(id); }

  document.title = 'Disto';
  $('fc').src = d.img; $('fc').alt = 'Portada de ' + d.t;
  $('fk').textContent = d.num + ' · ' + d.s;
  $('ft').textContent = d.t;
  $('fa').textContent = d.a;
  [d.ty, d.dt, d.s].forEach(function (t) { var s = document.createElement('span'); s.textContent = t; $('fg').appendChild(s); });
  f.r.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; $('fr').appendChild(p); });
  f.d.forEach(function (x) {
    var dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = x[0]; dd.textContent = x[1]; $('fd').appendChild(dt); $('fd').appendChild(dd);
  });
  if (!f.d.length) $('fd').hidden = true;
  $('fy').href = d.url;
  if (d.mes) $('fm').hidden = false;

  /* anterior / siguiente, en bucle */
  function enlace(el, k) {
    var o = L[(k + L.length) % L.length];
    el.href = 'disco.html?d=' + clave(o);
    el.querySelector('span').textContent = o.t;
  }
  enlace($('fp'), i - 1); enlace($('fn'), i + 1);
  addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') location.href = $('fp').href;
    if (e.key === 'ArrowRight') location.href = $('fn').href;
  });
})();
