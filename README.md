# Kayseri Şehir Rehberi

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

## Yapay Zeka Kullanımı

Bu projede zorlandığım kısımlarda yapay zekadan yardım aldım, diğer kısımları kendim yaptım.

**Yapay zekadan yardım aldığım kısımlar:**

- Verilerin `data.json` dosyasından `fetch` ile çekilmesi
- Detay penceresi (modal)
- Hava durumu API bağlantısı
- Üst menünün orta genişlikteki ekranlarda taşmasının düzeltilmesi
- Ana sayfadaki hava durumu bağlantısının düzeltilmesi
- "Sayılarla Kayseri" kutuları

**Kendi yaptığım kısımlar:**

- Sayfaların HTML yapısı
- Tasarım, renkler ve CSS düzeni
- Mekan, yemek ve müze içeriklerinin ve görsellerinin hazırlanması
- Karanlık mod, mobil menü ve iletişim formu
- Aramada Türkçe büyük/küçük harf sorununun çözülmesi
- Mekanların adres, saat ve ücret bilgilerini araştırma
- Tarihçe bölümü ve zaman çizelgesi