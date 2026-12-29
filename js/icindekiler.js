/* Sol içindekiler: başlıklardan otomatik oluşur */
document.addEventListener('DOMContentLoaded', function() {
  var nav = document.getElementById('post-toc-nav');
  var toc = document.getElementById('post-toc');
  var col = document.querySelector('.post-toc-col');
  if (!nav || !toc || !col) return;

  var content = document.querySelector('.entry-content');
  if (!content) { col.style.setProperty('display', 'none', 'important'); return; }


  // Ana başlık yeterliyse alt başlıklar listeyi uzatmasın
  var headings = Array.from(content.querySelectorAll('h2'));
  if (headings.length < 5) headings = Array.from(content.querySelectorAll('h2, h3'));

  if (headings.length < 3) { col.style.setProperty('display', 'none', 'important'); return; }

  /* ── Header yüksekliği ── */
  var headerEl = document.querySelector('.site-header');
  var OFFSET   = (headerEl ? headerEl.offsetHeight : 80) + 16;

  /* ── Linkleri oluştur; tüm başlıklara temiz ID ver ── */
  headings.forEach(function(h, i) {
    h.id = 'aym-toc-' + i; // her zaman taze ID — çakışmayı önler
    var isSub = h.tagName === 'H3';
    var a = document.createElement('a');
    a.href       = '#' + h.id;
    a.className  = 'post-toc__link' + (isSub ? ' post-toc__link--sub' : '');
    a.dataset.id = h.id;
    a.textContent = h.textContent.replace(/^\d+\s+/, '').trim();
    nav.appendChild(a);
  });

  var links = Array.from(nav.querySelectorAll('a'));

  /* ── Aktif link: scroll bazlı ── */
  function getActive() {
    var scrollY = window.scrollY || window.pageYOffset;
    var active  = headings[0];
    for (var i = 0; i < headings.length; i++) {
      var absTop = headings[i].getBoundingClientRect().top + scrollY - OFFSET - 4;
      if (scrollY >= absTop) active = headings[i];
      else break;
    }
    return active;
  }

  function setActive(id) {
    links.forEach(function(l) { l.classList.remove('active'); });
    var a = nav.querySelector('[data-id="' + id + '"]');
    if (!a) return;
    a.classList.add('active');
    var inner = toc.querySelector('.post-toc__inner');
    var aTop  = a.offsetTop;
    var ih    = inner.clientHeight;
    if (aTop < inner.scrollTop || aTop > inner.scrollTop + ih - 32) {
      inner.scrollTop = aTop - ih / 2 + 16;
    }
  }

  var lastId = '';
  function onScroll() {
    var h = getActive();
    if (h && h.id !== lastId) { lastId = h.id; setActive(h.id); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Tıklama: smooth scroll ── */
  nav.addEventListener('click', function(e) {
    var a = e.target.closest('a[data-id]');
    if (!a) return;
    e.preventDefault();
    var target = document.getElementById(a.dataset.id);
    if (!target) return;
    var bolum = target.closest('details');
    if (bolum) bolum.open = true;
    var targetY = target.getBoundingClientRect().top
                  + (window.scrollY || window.pageYOffset)
                  - OFFSET;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  });
});
