/* Hero videosu: once poster gorunur, video sayfa yuklendikten sonra baslar. */
(function () {
  'use strict';
  var v = document.querySelector('.hero__video[data-src]');
  if (!v) return;
  var bag = navigator.connection || {};
  // Hareket azaltma, veri tasarrufu veya yavas baglantida poster yeterli
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || bag.saveData || /2g|3g/.test(bag.effectiveType || '')) return;
  function basla() {
    v.src = v.dataset.src;
    v.removeAttribute('data-src');
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  // Mobilde 1,9 MB'lik video ilk dokunma/kaydirmada, masaustunde yukleme bitince gelir
  if (matchMedia('(max-width: 768px)').matches) {
    var ev = ['pointerdown', 'touchstart', 'scroll', 'keydown'];
    var bir = function () { ev.forEach(function (e) { window.removeEventListener(e, bir); }); basla(); };
    ev.forEach(function (e) { window.addEventListener(e, bir, { passive: true }); });
  } else if (document.readyState === 'complete') basla(); else window.addEventListener('load', basla);
})();
