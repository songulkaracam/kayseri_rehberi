# Kayseri Şehir Rehberi

**Songül Karaçam** · CEN303 Web Mobil Programlama Final Projesi

- **Canlı site:** https://songulkaracam.github.io/kayseri_rehberi/
- **GitHub deposu:** https://github.com/songulkaracam/kayseri_rehberi

CEN303 Web Mobil Programlama dersi final projesi. Kayseri'nin turistik yerlerini, yöresel yemeklerini ve müzelerini tanıtan, HTML, CSS ve JavaScript ile hazırlanmış bir şehir rehberi sitesidir.

## Sayfalar

| Sayfa | Dosya | İçerik |
| --- | --- | --- |
| Ana Sayfa | `index.html` | Tanıtım, Kayseri'nin tarihçesi, öne çıkan rotalar ve kısa bilgiler |
| Turistik Yerler | `turistik.html` | 8 turistik yer |
| Yemekler | `yemekler.html` | 8 yöresel lezzet |
| Müzeler | `muzeler.html` | 5 müze |
| İletişim | `iletisim.html` | Mesaj ve mekan önerisi formu |

## Özellikler

- Telefon, tablet ve bilgisayar ekranlarına uyumlu tasarım
- Tercihi hatırlayan karanlık mod (`localStorage`)
- `data.json` dosyasından `fetch` ile yüklenen kartlar
- Türkçe karakterlere uyumlu arama
- Mekanlar için adres, ziyaret saati, ücret ve harita bağlantısı gösteren detay penceresi
- Open-Meteo API ile canlı Kayseri hava durumu
- İletişim formunda alan doğrulama (form gösterim amaçlıdır, mesajlar bir sunucuya gönderilmez)

## Ek Özellikler (Yönerge Dışı Artı Değerler)

Zorunlu teknik gereksinimlere ek olarak kullanıcı deneyimini ve etkileşimi artırmak amacıyla projeye şu özellikler dahil edilmiştir:

- **5 sayfa:** Yönergede istenen 3 sayfa yerine Ana Sayfa, Turistik Yerler, Yemekler, Müzeler ve İletişim olmak üzere 5 sayfa hazırlandı.
- **Canlı hava durumu (Open-Meteo API):** Üst menüde Kayseri'nin anlık sıcaklığı ve hava durumu ikonu API'den çekilerek gösterilir (`js/main.js`, 344. satır).
- **Kayseri tarihçesi ve zaman çizelgesi:** Ana sayfada Asur-Hitit döneminden Cumhuriyet'e kadar şehrin geçmişini dönemlere ayıran zaman çizelgesi (`index.html`, 95-136. satırlar).
- **"Sayılarla Kayseri" kartları:** Erciyes'in yüksekliği, Kültepe'nin tarihi, coğrafi işaretli lezzet ve müze sayısını öne çıkaran bilgi kutuları (`index.html`, 71-92. satırlar).
- **"Kayseri'den Kısa Bilgiler" kaydırmalı kartları:** Önceki/sonraki butonlarıyla kaydırılan bilgi kartları (`index.html`, 187. satır; `js/main.js`, 315-327. satırlar).
- **Detay penceresi (modal) ve harita bağlantısı:** Kartlara tıklandığında mekanın adresini, ziyaret saatlerini, giriş ücretini ve Google Haritalar yol tarifi bağlantısını gösteren pencere. `ESC` tuşuyla veya pencere dışına tıklanarak kapatılabilir (`js/main.js`, 30-172. satırlar).
- **Türkçe karakterlere uyumlu arama:** `İ/i` ve `I/ı` harflerini eşit sayan, büyük/küçük harf duyarsız arama (`js/main.js`, 204. satır).
- **Sayfa kaydırma ilerleme çubuğu:** Sayfanın ne kadarının okunduğunu üst kısımda gösteren çubuk (`js/main.js`, 330-341. satırlar).
- **Erişilebilirlik:** Tüm sayfalarda `lang="tr"`; ikon butonlarında `aria-label`; mobil menü butonunda JavaScript ile güncellenen `aria-expanded` (`js/main.js`, 9. satır); formda `label for` ile bağlanmış etiketler; klavyeyle `ESC` tuşu ile modal kapatma (`js/main.js`, 168-172. satırlar) ve bağlantı, buton ve form alanlarında `:focus` vurguları (`css/style.css`, 153, 308 ve 409. satırlar).
- **Görsel kaynakları:** Kullanılan görsellerin kaynak ve lisans bilgileri README'de belirtildi.

## Kullanılan Teknolojiler

- HTML5
- CSS3 (Flexbox, Grid, medya sorguları)
- JavaScript (kütüphane kullanılmadı)
- Google Fonts (Poppins)
- [Open-Meteo API](https://open-meteo.com/)

## Nasıl Çalıştırılır?

1. Projeyi indirin:

   ```bash
   git clone https://github.com/songulkaracam/kayseri_rehberi.git
   ```

2. Klasörü VS Code ile açın.
3. Live Server eklentisini kurun.
4. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçeneğini seçin.

Veriler `fetch` ile yüklendiği için `index.html` dosyasına çift tıklayarak açıldığında kartlar görünmez.

## Klasör Yapısı

```text
kayseri_rehberi/
├── index.html
├── turistik.html
├── yemekler.html
├── muzeler.html
├── iletisim.html
├── data.json
├── css/
│   └── style.css
├── js/
│   └── main.js
└── img/
```

## Gereksinimlerin Karşılandığı Yerler

| Gereksinim | Dosya ve satır |
| --- | --- |
| Ortak gezinme menüsü (`nav`) | 5 HTML sayfasının tamamı, ör. `index.html`, 34. satır |
| Anlamsal etiketler | `index.html`: `header` 15, `main` 55, `section` 57, `article` 143, `footer` 234. satır |
| Meta viewport | `index.html`, 5. satır |
| Doğrulama nitelikli form | `iletisim.html`, 58-73. satırlar |
| Görsellerde `alt` metni | `index.html`, 58. satır; `js/main.js`, 223-226. satırlar |
| Tek harici stil dosyası | `css/style.css`; 5 sayfanın hepsinde 10. satırda bağlanır (ör. `index.html`, 10. satır) |
| Harici JavaScript dosyası | `js/main.js`; ör. `index.html`, 240. satır, `iletisim.html`, 88. satır. HTML içinde `onclick` gibi satır içi olay kullanılmadı |
| CSS değişkenleri (`:root`) | `css/style.css`, 2. satır |
| Flexbox | `css/style.css`, 80. satır |
| CSS Grid | `css/style.css`, 339. satır |
| Medya sorguları | `css/style.css`, 474-528 ve 667. satırlar. Kırılma noktaları: masaüstü `max-width: 1400px` / `1200px`, tablet `max-width: 1100px` (hamburger menü) / `992px` (2 sütun), telefon `max-width: 768px` (tek sütun) / `576px` |
| Mobilde açılıp kapanan menü | `css/style.css`, 486. satır; `js/main.js`, 7. satır |
| Geçiş ve animasyon | `css/style.css`: `transition` 149, `@keyframes` 573. satır |
| `:hover` ve `:focus` | `css/style.css`, 152-153. satırlar |
| Farklı olaylar (`addEventListener`) | `js/main.js`: `click` 7, `keydown` 168, `input` 256, `submit` 270, `scroll` 334. satır |
| `createElement` ile dinamik kartlar | `js/main.js`, 208. satır |
| Arama | `js/main.js`, 256. satır |
| `classList` ile görünüm değiştirme | `js/main.js`, 8 ve 24. satırlar |
| `fetch` ve `async/await` | `js/main.js`, 181-192. satırlar |
| Yükleniyor ve hata durumları | `js/main.js`, 184 ve 198. satırlar |
| `localStorage` (tema tercihi) | `js/main.js`, 15 ve 26. satırlar |
| JavaScript ile form doğrulama | `js/main.js`, 270-311. satırlar |
| `preventDefault` | `js/main.js`, 271. satır |
| Hata mesajlarının alanın yanında gösterilmesi | `iletisim.html`, 62, 68 ve 74. satırlar (her alanın altındaki `error-msg`); `js/main.js`, 290, 296 ve 301. satırlar |
| Başarılı gönderimde geri bildirim | `iletisim.html`, 78. satır; `js/main.js`, 305-310. satırlar |
| `textContent` ile güvenli yazma | `js/main.js`, 233-239. satırlar (`innerHTML` kullanılmadı) |

## Kullanılan API ve Veri

[Open-Meteo](https://open-meteo.com/): Kayseri'nin anlık sıcaklığı ve hava durumu için kullanıldı. API anahtarı gerektirmez (`js/main.js`, 346. satır).

### Veri yapısı (`data.json`)

Sitedeki 21 kayıt (8 turistik yer, 8 yemek, 5 müze) `data.json` dosyasında tutulur. Her sayfa `kategori` alanına göre kendi kayıtlarını filtreleyerek gösterir. Örnek kayıt:

```json
{
  "id": 1,
  "baslik": "Erciyes Kayak Merkezi",
  "kategori": "turistik",
  "ozet": "3917 metre yüksekliğiyle İç Anadolu'nun zirvesi ve Türkiye'nin önde gelen kış turizmi merkezi.",
  "konum": "Melikgazi / Kayseri",
  "adres": "Erciyes Dağı, Hacılar / Melikgazi, Kayseri",
  "saatler": "09:00 - 17:00 (Teleferik ve Pistler)",
  "ucret": "Giriş ücretsiz (Teleferik ve skipass ücretli)",
  "detay": "112 kilometreyi aşan pist uzunluğu, modern teleferik sistemleri ve dünya standartlarındaki tesisleriyle Türkiye'nin en gelişmiş kayak merkezlerinden biridir.",
  "aktiviteler": ["Kayak ve Snowboard yapmak", "Teleferik ile zirve manzarasını izlemek", "..."],
  "resim": "img/erciyes.jpg"
}
```

| Alan | Açıklama |
| --- | --- |
| `id` | Kayıt numarası |
| `baslik` | Mekan, yemek veya müze adı |
| `kategori` | `turistik`, `yemek` veya `muze` |
| `ozet` | Kartta görünen kısa açıklama |
| `konum` | Kartta görünen ilçe / bölge |
| `adres` | Detay penceresindeki açık adres ve harita araması |
| `saatler`, `ucret` | Ziyaret saatleri ve giriş ücreti (yalnızca turistik yer ve müzelerde) |
| `detay` | Detay penceresindeki uzun açıklama |
| `aktiviteler` | "Neler Yapabilirsiniz?" listesi |
| `resim` | Görselin dosya yolu |


## 🖼️ Görsel Kaynakları ve Lisans Bilgisi (Image Credits & Licensing)

Bu projede kullanılan tüm şehir, doğa, tarihi mekan, müze ve yöresel yemek görselleri; telif hakkı bulunmayan veya Creative Commons (CC) lisansı altında paylaşılan açık kaynaklı platformlardan temin edilmiştir.

* **Wikimedia Commons (CC BY-SA / Public Domain):**
  * `erciyes.jpg`, `kale.jpg`, `kapuzbasi.jpg`, `soganli-vadisi.jpg`, `sultan-sazligi.jpg`
  * `cumhuriyet-meydani.jpg`, `millet-bahcesi.jpg`, `harikalar-diyari.jpg`, `kayseri-genel.jpg`
  * `selcuklu-uygarligi-muzesi.jpg`, `gevher-nesibe.jpg`, `arkeoloji-muzesi.jpg`, `gupgupoglu-konagi.jpg`, `milli-mucadele-muzesi.jpg`, `100-yil-muzesi.jpg`
* **Unsplash & Pexels (Ücretsiz Kullanım Lisansı):**
  * `manti.jpg`, `yaglama.jpg`, `pastirma.jpg`, `sucuk.jpg`, `develi-civiklisi.jpg`, `kayseri-katmeri.jpg`, `firin-agzi.jpg`, `cemen.jpg`

> **Not:** Tüm görseller yalnızca eğitim ve tanıtım amaçlı olarak proje kapsamında kullanılmıştır.

## Ekran Görüntüleri

| Sayfa | Masaüstü | Telefon |
| --- | --- | --- |
| Ana Sayfa | <img src="img/ekran-goruntuleri/ana-sayfa-masaustu.jpg" alt="Ana Sayfa masaüstü görünümü" width="520"> | <img src="img/ekran-goruntuleri/ana-sayfa-telefon.jpg" alt="Ana Sayfa telefon görünümü" width="170"> |
| Turistik Yerler | <img src="img/ekran-goruntuleri/turistik-masaustu.jpg" alt="Turistik Yerler masaüstü görünümü" width="520"> | <img src="img/ekran-goruntuleri/turistik-telefon.jpg" alt="Turistik Yerler telefon görünümü" width="170"> |
| Yemekler | <img src="img/ekran-goruntuleri/yemekler-masaustu.jpg" alt="Yemekler masaüstü görünümü" width="520"> | <img src="img/ekran-goruntuleri/yemekler-telefon.jpg" alt="Yemekler telefon görünümü" width="170"> |
| Müzeler | <img src="img/ekran-goruntuleri/muzeler-masaustu.jpg" alt="Müzeler masaüstü görünümü" width="520"> | <img src="img/ekran-goruntuleri/muzeler-telefon.jpg" alt="Müzeler telefon görünümü" width="170"> |
| İletişim | <img src="img/ekran-goruntuleri/iletisim-masaustu.jpg" alt="İletişim masaüstü görünümü" width="520"> | <img src="img/ekran-goruntuleri/iletisim-telefon.jpg" alt="İletişim telefon görünümü" width="170"> |

| Detay penceresi | Karanlık mod | Mobil menü |
| --- | --- | --- |
| <img src="img/ekran-goruntuleri/detay-penceresi.jpg" alt="Detay penceresi" width="350"> | <img src="img/ekran-goruntuleri/karanlik-mod.jpg" alt="Karanlık mod" width="350"> | <img src="img/ekran-goruntuleri/mobil-menu.jpg" alt="Açık mobil menü" width="170"> |

## Yapay Zeka Kullanımı

Bu projede zorlandığım kısımlarda yapay zekadan yardım aldım, diğer kısımları kendim yaptım.

**Yapay zekadan yardım aldığım kısımlar:**

- Yapay zeka aracı olarak Claude ve Gemini kullandım.
- Verilerin `data.json` dosyasından `fetch` ile çekilmesi
- Detay penceresi (modal)
- Hava durumu API bağlantısı
- Üst menünün orta genişlikteki ekranlarda taşmasının düzeltilmesi
- Ana sayfadaki hava durumu bağlantısının düzeltilmesi
- "Sayılarla Kayseri" kutuları
- Ödev gereksinimlerinin kontrolü ve README dosyasının hazırlanması
- Gereksinim tablosundaki satır numaralarının doğrulanması
- GitHub Desktop ile commit/push işlemleri ve teslim öncesi son kontrol
- Hata veren kodlarda hatanın nedenini bulma ve çözüm önerisi alma
- Yazdığım kodun nasıl çalıştığını anlamak için açıklama isteme (ör. `async/await`, `addEventListener`)
- Kodun okunabilirliği için değişken ve fonksiyon adlarının düzenlenmesi

**Kendi yaptığım kısımlar:**

- Konuyu ve site adını seçtim, sitenin hangi sayfalardan oluşacağına karar verdim.
- Proje klasörünü VS Code'da kurdum, kodları adım adım dosyalarıma ekledim ve her adımı Live Server'da test ettim.
- GitHub deposunu oluşturdum ve çalışmamı aşama aşama anlamlı commit mesajlarıyla kaydettim.
- Klasör yapısını (`css/`, `js/`, `img/`) düzenledim ve görselleri anlaşılır dosya adlarıyla kaydettim.
- Mekan, yemek ve müze bilgilerini `data.json` dosyasına kendim yazdım.
- Siteyi farklı ekran boyutlarında (telefon, tablet, masaüstü) deneyip menü taşması ve arama hatası gibi sorunları tespit ettim.
- Siteyi GitHub Pages ile yayına aldım.
- Ekran görüntülerini aldım ve README dosyasını hazırladım.
- Sayfaların HTML yapısı
- Tasarım, renkler ve CSS düzeni
- Mekan, yemek ve müze içeriklerinin ve görsellerinin hazırlanması
- Karanlık mod, mobil menü ve iletişim formu
- Aramada Türkçe büyük/küçük harf sorununun çözülmesi
- Mekanların adres, saat ve ücret bilgilerini araştırma
- Tarihçe bölümü ve zaman çizelgesi