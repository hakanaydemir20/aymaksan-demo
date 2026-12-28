# Yapılan Geliştirmeler

**Tarih:** 28 Aralık 2026
**Kapsam:** SEO düzeltmeleri 77 sayfanın tamamında, hız düzeltmeleri yalnızca ana sayfada.

## Sonuçlar

Lighthouse, mobil, yerel sunucu (`localhost`).

| Ana sayfa | Önce | Sonra |
|---|---|---|
| Performans | 36 | 90–91 |
| Erişilebilirlik | 92 | 100 |
| Best Practices | 77 | 77 * |
| SEO | 83 | 100 |
| En büyük öğenin görünmesi (LCP) | 24,4 sn | 2,8–2,9 sn |
| Kilitlenme (TBT) | 2.880 ms | 20–70 ms |
| Düzen kayması (CLS) | 0,001 | 0 |
| Sayfa boyutu | 6,5 MB | yaklaşık 0,5 MB |

\* Puanı düşüren iki uyarı siteden değil, ölçüm yapılan bilgisayardaki antivirüsün sayfaya eklediği betikten geliyor. Başka bir Chrome ölçümünde bu kategori 100 çıktı.

**Tüm sayfalarda SEO:** önce 75–83, sonra 77/77 sayfada 100.

Performans puanı bilgisayara, bağlantıya ve Chrome uzantılarına göre değişir. Ölçümü gizli pencerede yapın.

## SEO (77 sayfa)

- Canonical etiketi her sayfada tek ve tam adres (`https://aymaksanmakina.com/...`). Önceden göreliydi ve 67 sayfada iki kez yazılmıştı.
- `hreflang`, `og:url`, `og:image`, `twitter:image` ve yapısal veri (JSON-LD) adresleri tam adrese çevrildi.
- Kategori adresleri, canlı sitenin yönlendirdiği son adresi (`/kategori/` olmadan) gösteriyor.
- 6 kategori sayfasına meta açıklama eklendi.
- Blogun 2. ve 3. sayfalarına ayrı başlık ve açıklama verildi.
- Metni çıplak URL olan 6 bağlantı okunur hale getirildi.

## Hız (ana sayfa)

- **Hero videosu:** Önce sabit görsel görünür. Video masaüstünde sayfa yüklendikten sonra, mobilde ilk dokunma veya kaydırmada başlar. Yavaş bağlantı, veri tasarrufu veya hareket azaltma ayarında yalnızca görsel kalır.
- **3D sahne:** Three.js, sahne ekrana yaklaşınca yüklenir.
- **Google etiketleri:** GTM iki kez yükleniyordu, teke indirildi. GTM ve gtag artık ziyaretçinin ilk hareketinde yüklenir.
- **Logo:** 1,8 MB'lık PNG yerine 23 KB'lık WebP.
- **Yazı tipleri:** İkon fontu yalnızca kullanılan 40 ikonu içerir. Tüm fontlar hazır olunca tek seferde devreye girer; o ana kadar benzer ölçülü yedek font görünür.
- **CSS:** Birleştirildi, kullanılmayan kurallar ayıklandı ve sayfaya gömüldü.
- Ekran dışındaki bölümlerin çizimi ertelendi, görsellere boyut bilgisi eklendi.
- Kullanılmayan QR kod ve SplitText betikleri kaldırıldı.

## Erişilebilirlik

- Soluk metin ve bağlantı renkleri okunur kontrasta getirildi (ortak CSS, tüm sayfalar).
- Kapalı mobil menü artık klavye ve ekran okuyucu sırasına girmiyor (tüm sayfalar).
- Ana sayfada başlık sırası, bağlantı etiketleri ve süs ikonları düzeltildi.

## Eklenen dosyalar

`wp-content/themes/aymaksan-stitch/assets/` altında:

- `css/home.min.css`: ana sayfa CSS'inin kaynağı
- `js/hero-video.js`: hero videosunun geç yüklenmesi
- `js/tanitim-3d-yukle.js`: 3D sahnenin geç yüklenmesi
- `images/aymaksan-logo-simge-162.webp`: küçük başlık logosu

`wp-content/uploads/2026/06/` altında:

- `aymaksan-hero-poster.webp`: hero görseli
- `logo1-clean-330.webp`: menü ve footer logosu

## Bilinmesi gerekenler

- **Ana sayfa CSS'i ayrıdır.** `style.css`, `animations.css` veya `responsive.css` içindeki değişiklikler ana sayfaya kendiliğinden yansımaz. `home.min.css` ve `index.html` içindeki `aymaksan-home-css` bloğu da güncellenmelidir.
- **Yeni ikon eklenirse** adı, `index.html` içindeki ikon fontu adresinin `icon_names` listesine alfabetik sırayla eklenmelidir.
- **Analitik:** Sayfada hiç hareket etmeden çıkan ziyaretçiler ana sayfada sayılmaz.
- **WordPress teması:** Düzeltmeler bu statik kopyada yapıldı. Demo temadan yeniden üretilirse, temaya da işlenmedikçe kaybolur.

## Kalan işler

- Hız düzeltmelerini diğer 76 sayfaya uygulamak (büyük logo ve tam ikon fontu orada hâlâ yükleniyor).
- Canlıya geçerken `/3d-teklif/` sayfasını ve yapısal verideki iki görseli yüklemek; 28 Aralık 2026'da canlı alan adında 404 veriyorlardı.
- Canlı sunucuda sıkıştırma ve önbellek başlıklarını ayarlamak.
- `robots.txt` ve site haritası bu kopyada yok; canlı sitede bulunduklarını kontrol etmek.
- Gizlilik, KVKK ve hizmet şartları sayfaları `noindex`; bilinçli tercih olduğunu doğrulamak.
