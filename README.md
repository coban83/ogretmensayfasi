# Öğretmen Paneli — Öğrenci Takip ve 9. Sınıf Matematik Yazılı Sınavları

Hacı Dudu Mehmet Gebizli Kız Anadolu İmam Hatip Lisesi (Fen ve Sosyal Bilimler Proje Okulu) Matematik Zümresi için hazırlanmış; sol panelde hızlı öğrenci takip ve bağlantı erişimi, ana çalışma alanında ise sınıf listesi, öğrenci detayı, ders programı ve **MEB 9. Sınıf Matematik Ders Kitabı** referanslı **1., 2., 3. Yazılı Sınavları ile Cevap Anahtarı** bölümünü sunan web uygulamasıdır.

## Özellikler

- **Öğrenci Takip Paneli:** Öğrenci arama, durum filtreleme, hızlı öğrenci ekleme, harici takip ve oyun bağlantıları düzenleme.
- **Sınıf ve Ders Yönetimi:** Sınıf listesi, seçili öğrenci not/devam/gözlem yönetimi, günlük ders akışı ve yapılacaklar listesi.
- **Yazılılar ve Cevaplar Sekmesi:**
  - Üst menüdeki **Yazılılara Git** / **Yazılılar ve Cevaplar** ve sol paneldeki **Yazılılar ve Cevaplar** butonları ile tek tıkla erişim.
  - **1. Yazılı (0–50. Sayfalar)**, **2. Yazılı (50–100. Sayfalar)** ve **3. Yazılı (100–200. Sayfalar)** için etkileşimli sınav kâğıdı görünümü, okul logolu ve **Matematik Öğretmeni / İmza** alanlı yazdırılabilir A4 sayfa düzeni.
  - **Cevaplar ve Çözüm Anahtarı Alanı:** Soruların doğru şıklarını ve kısa çözümlerini tek veya tüm yazılılar hâlinde görüntüleme, gizleme/gösterme ve kendini test etme.
  - `public/dosyalar/` altındaki 4 Word (`.docx`) belgesini doğrudan indirme desteği.

## GitHub Pages ile Ücretsiz Yayınlama

Bu klasörün (`kod/`) **içeriğini** doğrudan GitHub deponuzun ana dizinine (`main` dalına) yüklediğinizde, projedeki `.github/workflows/deploy.yml` dosyası sayesinde site otomatik olarak derlenip yayınlanır:

1. GitHub'da yeni bir depo (ör. `ogretmen-paneli`) oluşturun.
2. `kod` klasörünün içindeki tüm dosya ve klasörleri (`.github`, `public`, `src`, `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`, `README.md` vb.) deponun kök dizinine yükleyin / `git push` yapın.
3. Depo sayfasında **Settings → Pages** bölümüne girin.
4. **Build and deployment → Source** seçeneğini **GitHub Actions** yapın.
5. **Actions** sekmesindeki iş tamamlandığında siteniz `https://<kullanici-adiniz>.github.io/<depo-adiniz>/` adresinde yayına alınacaktır.

## Yerelde Çalıştırma (İsteğe Bağlı)

Bilgisayarınızda Node.js kuruluysa:

```bash
npm install
npm run dev
```

Üretim derlemesi almak için:

```bash
npm run build
```
