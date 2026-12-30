[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Proje genel bakış](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="File Centipede simgesi" />
</a>

---

# File Centipede

Genel amaçlı bir indirme yöneticisi, ağ dosya yöneticisi ve dosya sunucusu.

Dosya aktarımlarını daha verimli hâle getirmeye odaklıdır.

Yapay zekâ yok, indirmelerin 10 kat daha hızlı olduğu iddiası yok ve bilgisayarınızda ilgi odağı olmaya çalışmıyor.
Yalnızca pratik sorunları çözmeye yarayan bir araç.


---

**Web sitesi:** [http://filecxx.com](http://filecxx.com)

**Kontrol paneli:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Ekran Görüntüleri

### Ana Uygulama ve Dosya Yöneticisi

![File Centipede ana arayüzü](images/screenshot_software.png)

![File Centipede ana arayüzü](images/screenshot_software2.png)

![File Centipede ana arayüzü](images/screenshot_software3.png)

![WebDAV dosya yöneticisi](images/screenshot_software_file_browser_webdav.png)

![SSH dosya yöneticisi](images/screenshot_software_file_browser_ssh.png)

![FTP dosya yöneticisi](images/screenshot_software_file_browser_ftp.png)

![Uzak dosya yöneticisi bağlantısı ekle](images/screenshot_software_file_browser_add.png)

![Dosya yöneticisi günlükleri](images/screenshot_software_file_browser_log.png)

### İndirme Görevi Ekle

![Görev ekle](images/screenshot_add_task.png)

![Görev ekle](images/screenshot_add_task2.png)

![Görev ekle](images/screenshot_add_task3.png)

![Görev ekle](images/screenshot_add_task4.png)

### İndirme Görevini Düzenle

![Görevi düzenle](images/screenshot_edit_task.png)

![Görevi düzenle](images/screenshot_edit_task2.png)

### Görev Onay İletişim Kutuları

![Torrent görevi onayı](images/screenshot_torrent_confirm.png)

![HTTP görevi onayı](images/screenshot_http_confirm.png)

![Akış görevi onayı](images/screenshot_stream_confirm.png)

![Bağlantı görevi onayı](images/screenshot_links_confirm.png)

### Kategoriler ve Ayarlar

![Kategori ekle](images/screenshot_add_catalog.png)

![Uygulama ayarları](images/screenshot_settings.png)

![Proxy ayarları](images/screenshot_proxy.png)

### Site Kuralları ve Filtreler

![Site kuralları](images/screenshot_site_rule.png)

![Site kuralları](images/screenshot_site_rule2.png)

![Filtreler](images/screenshot_filter.png)

### Diğer Özellikler

![İndirme adresini yenile](images/screenshot_refresh_address.png)

![Torrent oluştur](images/screenshot_create_torrent.png)

![İndirme hız sınırı](images/screenshot_download_speed_limit.png)

![Çeviri aracının](images/screenshot_translate.png)

![HTTP aracının](images/screenshot_http_tool.png)

![Sağlama toplamı aracının](images/screenshot_checksum_tool.png)

---

## Tarayıcı Uzantısı Ekran Görüntüleri

### Video Araç Çubuğu

![Video araç çubuğu](images/extension_video_bar.png)

### Videolar Panosu

![Videolar panosu](images/extension_videos.png)

### Sesler Panosu

![Sesler panosu](images/extension_audios.png)

### Özel Dosyalar Panosu

![Özel dosyalar panosu](images/extension_popup_custom.png)

### Kaynak Gezgini: Görseller

![Kaynak Gezgini: Görseller](images/extension_res_explorer_images.png)

### Kaynak Gezgini: Betikler

![Kaynak Gezgini: Betikler](images/extension_res_explorer_scripts.png)

### Video Önizleme

![Video önizleme](images/extension_preview.png)

### Video Toplayıcı

![Video toplayıcı](images/extension_collector_videos.png)

### Ses Toplayıcı

![Ses toplayıcı](images/extension_collector_audios.png)

### Uzantı Ayarları

![Tarayıcı uzantısı ayarları](images/extension_settings.png)

---

## Özellikler

Aşağıdaki liste, her sürümde eklenen başlıca özellikleri gösterir. Gzip desteği, devam ettirilebilir indirmeler ve çoklu bağlantılı indirmeler gibi temel HTTP ve HTTPS indirme özellikleri ayrı olarak listelenmemiştir.

### 1.0 — Temel İndirme Özellikleri ve Yardımcı Araçlar

- HTTP ve HTTPS indirmeleri
- FTP ve FTPS indirmeleri
- Magnet bağlantıları ve hash adresleri
- BitTorrent indirmeleri
- Thunder, FlashGet ve QQDL gibi özel protokoller
- JSON biçimli indirme adresleri
- M3U8 akış indirmeleri
- Akış indirmeleri için AES-128 şifre çözme (SAMPLE-AES şifre çözme henüz desteklenmiyor)
- Özel HTTP çerezleri, istek başlıkları ve User-Agent
- Torrent gönderim sınırları
- İndirme görevi ayarlarının dinamik olarak değiştirilmesi
- Leecher önleme koruması
- Süresi dolmuş indirme adreslerini yenileme
- İndirme kategorileri
- İndirme ve yükleme hız sınırları
- Özel adres şemaları (`filec`, `fileu`)
- Proxy yönetimi
- Özel filtreler
- İzleyici yönetimi
- İndirme görevi ayrıntıları
- İndirme görevlerinden torrentleri dışa aktarma
- Çoklu dil desteği
- Sıradaki indirmeler veya sınırsız eşzamanlılık
- Chrome tarayıcı entegrasyonu
- Firefox tarayıcı entegrasyonu
- Web sayfalarındaki video ve sesleri yakalama
- Bir web sayfasındaki tüm Magnet bağlantılarını bulma
- Çeviri aracını
- HTTP aracını
- URI kodlama ve kod çözme
- Base64 kodlama ve kod çözme
- Düzenli ifade test aracı
- Torrent oluşturma
- Torrentleri Magnet bağlantılarına dönüştürme
- Magnet bağlantılarını torrent dosyalarına dönüştürme
- Dosya birleştirme aracı
- İstatistikler

### 1.6 — Web Bağlantısı İndirmeleri

- Bir web sayfasındaki tüm bağlantıları indirme

### 2.0 — Uzak Dosya Yönetimi ve Komut Satırı Entegrasyonu

- SSH ve SFTP protokolleri
- curl, wget, aria2 ve axel için komut satırı entegrasyonu
- WebDAV protokolü
- Dosya yüklemeleri
- Dizin yüklemeleri
- Dizin indirmeleri
- Tam özellikli WebDAV/WebDAVS dosya yöneticisi
- Tam özellikli FTP/FTPS dosya yöneticisi
- Tam özellikli SSH/SFTP dosya yöneticisi
- Kalıcı dosya tarayıcı önbellekleri

### 2.1 — Site Kuralları

- Site kuralı yönetimi

### 2.3 — Dosya Doğrulama

- Sağlama toplamı aracı

### 2.6 — Uzak İndirmeler

- Uzak indirmeler

### 2.9 — Akış, Proxy ve Performans İyileştirmeleri

- TS video dosyalarını dönüştürme ve onarma
- Yerleşik video ve ses birleştirme
- HTTPS proxy ve SOCKS5 proxy desteği
- Toplu proxy testi ve çıkarma
- Sistem proxy ayarlarını kullanma
- Birden fazla proxy modu: Her zaman, Kullanılabilirse, Yedek olarak ve Döngüsel
- DASH (MPD) akış indirmeleri
- Canlı akış indirmeleri
- Akış görevi onay iletişim kutuları
- Çok dosyalı akış görevleri
- Yüksek performanslı HTTP dosya sunucusu
- HTTP aynaları ve CDN ayarları
- Otomatik video ve ses birleştirme
- Gloryhole
- WebTorrent desteği

### 2.91
- IP filtresi
- WebDAV sunucusu
- WebUI

---

## Çevirileri Geliştirmeye Yardım Edin

Bu yazılımı beğendiyseniz, dahili çeviri aracını kullanarak başka dillere çevrilmesine yardımcı olabilir ve daha fazla kişiye ulaşmasını sağlayabilirsiniz.

Katkınız yazılımın dünya çapındaki kullanıcılar için erişilebilir olmasına yardımcı olur. Her çeviri ve iyileştirme takdir edilir.

---

## Dil Dosyaları

- **Web sitesi:** `lang/website/*.lang`
- **Yazılım:** `lang/software/*.lang`
- **Tarayıcı uzantısı:** `lang/browser_extension/*.lang`

### Web Sitesi Nasıl Çevrilir

![Web sitesini çevirme](images/document/how_to_translate_this_website.png)

---

## Lisanslama ve Kaynak Kodu Politikası

### 1. Platform Kullanılabilirliği ve Lisanslama

Bu yazılım Linux ve FreeBSD üzerinde ücretsiz kullanılabilir.

Windows, macOS ve diğer platformlarda yazılım ücretli olarak dağıtılır.

### 2. Web Sitesi Şablonları ve Yerelleştirme

Web sitesinin tamamı `tpl` dizininde bulunan statik şablonlarla oluşturulmuştur.

Web sitesinin eksiksiz çok dilli bir sürümünü oluşturmak için dahili çeviri aracını kullanabilirsiniz.

### 3. Açık Kaynak Kapsamı ve Sınırlamalar

Ön yüz açık kaynaklıdır ve UI uygulamasında kullanılan SML kaynak kodunu, ilgili C++ kaynak koduyla birlikte içerir. Arka yüz kapalı kaynak olarak kalır.

Herkese açık ön yüz kaynak kodu öncelikle yazılım tasarımı ve uygulaması için referans olarak hazırlanmıştır. Tam uygulamayı tek başına oluşturmak için kullanılamaz.

Bu proje, SML yorumlayıcısı ve diğer çekirdek kitaplıklar dahil ticari lisanslı temel C++ kitaplıklarına bağlıdır. Bu bileşenler ücretsiz, topluluk odaklı yazılım olarak sunulmamaktadır. Bu nedenle yalnızca herkese açık kaynak kodu tam uygulamayı oluşturmak için yeterli değildir.

### 4. Ek Kaynak Kodu Talepleri

Baştan bir proje geliştiriyorsanız ve uygulamanız için teknik referans veya temel olarak gerçekten ek kaynak koduna ihtiyacınız varsa, geliştirici duruma göre ve makul ölçüler içinde yardımcı olmak amacıyla ilgili kaynak kodunu ücretsiz sağlayabilir.

Ancak temel amaç yalnızca telif hakkı bildirimlerini değiştirmek, kodu yeni bir proje olarak yeniden paketlemek veya mevcut kaynak kodu birleştirip karıştırarak kişisel tanınırlık adına herkese açık şekilde kendi eseriymiş gibi sunulan bir proje oluşturmaksa ek kaynak kodu ücretsiz olarak sağlanmaz.

### 5. Lisanslama Sınırları

Bu açıklama, projenin dağıtım modelini, herkese açık kaynak kodunun kapsamını ve ek kaynak kodu desteğini yöneten ilkeleri açıklar.

Açık kaynak bileşenlere uygulanan gerçek izin ve kısıtlamalar, ilgili lisanslarına ve geliştirici tarafından sağlanan açık yazılı yetkilendirmelere tabidir.

---


## Üçüncü Taraf Açık Kaynak Kitaplıkları

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
