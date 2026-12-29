/* Çerez onayı + ölçüm. Google etiketleri ziyaretçinin ilk hareketinde, Clarity yalnızca onayla yüklenir.
   Ölçüm yalnızca canlı alan adında çalışır (yerel ve demo ziyaretleri istatistiği bozmaz). */
(function (w, d) {
  'use strict';
  var K = 'aym_cerez', OMUR = 15552e6, CANLI = /(^|\.)aymaksanmakina\.com$/.test(location.hostname);
  var kutu = d.getElementById('aym-cerez');
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  function oku() { try { var o = JSON.parse(localStorage.getItem(K) || 'null'); return o && o.t > Date.now() - OMUR ? o.v : null; } catch (e) { return null; } }
  function izin(v) { var g = v === 'evet' ? 'granted' : 'denied'; return { analytics_storage: g, ad_storage: g, ad_user_data: g, ad_personalization: g }; }
  function ekle(u) { var j = d.createElement('script'); j.async = true; j.src = u; d.head.appendChild(j); }
  var clarityVar = false;
  function clarity() {
    if (clarityVar || !CANLI) return; clarityVar = true;
    w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); };
    ekle('https://www.clarity.ms/tag/v4ytnxrple'); w.clarity('consent');
  }
  var v = oku();
  gtag('consent', 'default', izin(v));
  gtag('js', new Date()); gtag('config', 'GT-MJWKZR4N');
  if (v === 'evet') clarity(); else if (!v && kutu) kutu.hidden = false;

  if (kutu) kutu.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cerez]'); if (!b) return;
    var s = b.getAttribute('data-cerez');
    try { localStorage.setItem(K, JSON.stringify({ v: s, t: Date.now() })); } catch (x) {}
    kutu.hidden = true; gtag('consent', 'update', izin(s));
    if (s === 'evet') clarity(); else if (w.clarity) w.clarity('consent', false);
  });
  d.addEventListener('click', function (e) { if (e.target.closest('[data-cerez-ac]')) { e.preventDefault(); kutu.hidden = false; } });

  if (!CANLI) return;
  var ev = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown'], bitti = false;
  function yukle() {
    if (bitti) return; bitti = true;
    ev.forEach(function (x) { w.removeEventListener(x, yukle); });
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    ekle('https://www.googletagmanager.com/gtm.js?id=GTM-M2H7PJWH'); ekle('https://www.googletagmanager.com/gtag/js?id=GT-MJWKZR4N');
  }
  ev.forEach(function (x) { w.addEventListener(x, yukle, { passive: true }); });
})(window, document);
