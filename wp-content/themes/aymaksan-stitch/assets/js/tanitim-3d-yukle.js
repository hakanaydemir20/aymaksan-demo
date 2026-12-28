/* 3D tanitim: Three.js (~170 KB) yalnizca sahne ekrana yaklasinca yuklenir. */
(function () {
  'use strict';
  var el = document.getElementById('v3d-tanitim-sahne');
  if (!el || !window.WebGLRenderingContext) return;
  var modul = new URL('tanitim-3d.js', document.currentScript.src).href;
  function yukle() { import(modul); }
  function izle() {
    if (!('IntersectionObserver' in window)) { yukle(); return; }
    var io = new IntersectionObserver(function (e) {
      if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); yukle(); }
    }, { rootMargin: '50px' });
    io.observe(el);
  }
  if (document.readyState === 'complete') izle(); else window.addEventListener('load', izle);
})();
