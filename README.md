# Cennetta Studio — Portfolio Website

Independent media studio portfolio. Editorial design, cream/terracotta palette,
Inter + DM Serif Display + JetBrains Mono typography.

## 📁 Structure

```
cennetta-site/
├── index.html          Ana sayfa (hero + reel + 8 iş + clients + stats + CTA)
├── work.html           Tüm işler arşivi (8 marka)
├── reel.html           Video showcase (9 video)
├── studio.html         Hakkımızda + manifesto + founder note + süreç
├── contact.html        İletişim formu + FAQ
├── work/               Vaka detay sayfaları
│   ├── health-in-globe.html
│   ├── kolay-estetik.html
│   ├── tattoo.html
│   ├── doruklara.html
│   └── mayruk.html
├── assets/
│   ├── styles.css      Ortak stiller
│   └── script.js       Reveal animasyonları + aktif nav
├── media/              Tüm görseller + videolar (~47 MB)
├── sitemap.xml         Google Search Console için
├── robots.txt
└── README.md
```


## 🌍 Dil (EN/TR)
Site iki dilli: İngilizce ana dizinde, Türkçe `tr/` klasöründe.
Navbar'daki TR/EN butonu iki dil arasında geçiş yapar.
- İngilizce: cennetta.studio
- Türkçe: cennetta.studio/tr/

## 🚀 Nasıl açılır / yayınlanır

### Yerel test (bilgisayarında bakmak için)
ÖNEMLİ: index.html'e çift tıklama (file://) videoları/fontları engeller.
Bunun yerine yerel sunucu kullan:

**Yol 1 — Python:**
```
cd cennetta-site
python3 -m http.server 8000     # Windows: python -m http.server 8000
```
Sonra tarayıcıda: http://localhost:8000

**Yol 2 — VS Code:**
"Live Server" eklentisini kur → index.html'e sağ tık → "Open with Live Server"

### Canlıya alma (yayınlama)

**Netlify (en kolay — ücretsiz):**
1. netlify.com/drop adresine git
2. `cennetta-site` klasörünü olduğu gibi sürükle-bırak
3. 10 saniyede canlı URL alırsın (ör. cennetta-studio.netlify.app)
4. Sonra Domain settings'ten kendi domainini (cennetta.studio) bağlayabilirsin

**Vercel:**
1. vercel.com → New Project → klasörü yükle
2. Framework: "Other" seç → Deploy

**cPanel / kendi hosting:**
- `cennetta-site` içindeki HER ŞEYİ public_html'e yükle (klasör yapısını koru)

## 📝 Notlar
- Email: hello@cennetta.studio (kendi domainine göre değiştir)
- Domain bağlandıktan sonra sitemap.xml'i Google Search Console'a ekle
- Tüm iç linkler relatif — herhangi bir alt klasöre de yüklenebilir
