// Uzun metin bölümleri: "Tümünü aç" düğmesi
document.addEventListener('click', function (e) {
  var d = e.target.closest('[data-akordiyon]');
  if (!d) return;
  var hepsi = d.parentElement.querySelectorAll('.akordiyon__bolum');
  var en = document.documentElement.lang === 'en', ac = d.textContent === (en ? 'Open all' : 'Tümünü aç');
  hepsi.forEach(function (b) { b.open = ac; });
  d.textContent = ac ? (en ? 'Close all' : 'Tümünü kapat') : (en ? 'Open all' : 'Tümünü aç');
});
