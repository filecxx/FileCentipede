[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Ikhtisar proyek](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Ikon File Centipede" />
</a>

---

# File Centipede

Pengelola unduhan serbaguna, pengelola berkas jaringan, dan server berkas.

Berfokus pada pembuatan transfer berkas agar lebih efisien.

Tanpa AI, tanpa klaim unduhan sepuluh kali lebih cepat, dan tanpa berusaha menjadi pusat perhatian di komputer Anda.

Hanya sebuah alat untuk menyelesaikan masalah praktis.


---

**Situs web:** [http://filecxx.com](http://filecxx.com)

**Dasbor:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Tangkapan Layar

### Aplikasi Utama dan Pengelola Berkas

![Antarmuka Utama File Centipede](images/screenshot_software.png)

![Antarmuka Utama File Centipede](images/screenshot_software2.png)

![Antarmuka Utama File Centipede](images/screenshot_software3.png)

![Pengelola Berkas WebDAV](images/screenshot_software_file_browser_webdav.png)

![Pengelola Berkas SSH](images/screenshot_software_file_browser_ssh.png)

![Pengelola Berkas FTP](images/screenshot_software_file_browser_ftp.png)

![Tambah Koneksi Pengelola Berkas Jarak Jauh](images/screenshot_software_file_browser_add.png)

![Log Pengelola Berkas](images/screenshot_software_file_browser_log.png)

### Tambah Tugas Unduhan

![Tambah Tugas](images/screenshot_add_task.png)

![Tambah Tugas](images/screenshot_add_task2.png)

![Tambah Tugas](images/screenshot_add_task3.png)

![Tambah Tugas](images/screenshot_add_task4.png)

### Edit Tugas Unduhan

![Edit Tugas](images/screenshot_edit_task.png)

![Edit Tugas](images/screenshot_edit_task2.png)

### Dialog Konfirmasi Tugas

![Konfirmasi Tugas Torrent](images/screenshot_torrent_confirm.png)

![Konfirmasi Tugas HTTP](images/screenshot_http_confirm.png)

![Konfirmasi Tugas Streaming](images/screenshot_stream_confirm.png)

![Konfirmasi Tugas Tautan](images/screenshot_links_confirm.png)

### Kategori dan Pengaturan

![Tambah Kategori](images/screenshot_add_catalog.png)

![Pengaturan Aplikasi](images/screenshot_settings.png)

![Pengaturan Proxy](images/screenshot_proxy.png)

### Aturan Situs dan Filter

![Aturan Situs](images/screenshot_site_rule.png)

![Aturan Situs](images/screenshot_site_rule2.png)

![Filter](images/screenshot_filter.png)

### Fitur Lainnya

![Segarkan Alamat Unduhan](images/screenshot_refresh_address.png)

![Buat Torrent](images/screenshot_create_torrent.png)

![Batas Kecepatan Unduhan](images/screenshot_download_speed_limit.png)

![Alat Penerjemahan](images/screenshot_translate.png)

![Alat HTTP](images/screenshot_http_tool.png)

![Alat Checksum](images/screenshot_checksum_tool.png)

---

## Tangkapan Layar Ekstensi Peramban

### Bilah Alat Video

![Bilah Alat Video](images/extension_video_bar.png)

### Panel Video

![Panel Video](images/extension_videos.png)

### Panel Audio

![Panel Audio](images/extension_audios.png)

### Panel Berkas Kustom

![Panel Berkas Kustom](images/extension_popup_custom.png)

### Penjelajah Sumber Daya: Gambar

![Penjelajah Sumber Daya: Gambar](images/extension_res_explorer_images.png)

### Penjelajah Sumber Daya: Skrip

![Penjelajah Sumber Daya: Skrip](images/extension_res_explorer_scripts.png)

### Pratinjau Video

![Pratinjau Video](images/extension_preview.png)

### Pengumpul Video

![Pengumpul Video](images/extension_collector_videos.png)

### Pengumpul Audio

![Pengumpul Audio](images/extension_collector_audios.png)

### Pengaturan Ekstensi

![Pengaturan Ekstensi Peramban](images/extension_settings.png)

---

## Fitur

Daftar berikut menyoroti fitur utama yang diperkenalkan pada setiap versi. Kemampuan unduhan HTTP dan HTTPS dasar, seperti dukungan Gzip, unduhan yang dapat dilanjutkan, dan unduhan multi-koneksi, tidak dicantumkan secara terpisah.

### 1.0 — Fitur Unduhan Inti dan Utilitas

- Unduhan HTTP dan HTTPS
- Unduhan FTP dan FTPS
- Tautan Magnet dan alamat hash
- Unduhan BitTorrent
- Protokol kustom seperti Thunder, FlashGet, dan QQDL
- Alamat unduhan berformat JSON
- Unduhan streaming M3U8
- Dekripsi AES-128 untuk unduhan streaming (dekripsi SAMPLE-AES belum didukung)
- Cookie HTTP, header permintaan, dan User-Agent kustom
- Batas seeding torrent
- Modifikasi dinamis pengaturan tugas unduhan
- Proteksi anti-leech
- Segarkan alamat unduhan yang kedaluwarsa
- Kategori unduhan
- Batas kecepatan unduhan dan unggahan
- Skema alamat kustom (`filec`, `fileu`)
- Pengelolaan proxy
- Filter kustom
- Pengelolaan tracker
- Detail tugas unduhan
- Ekspor torrent dari tugas unduhan
- Dukungan multibahasa
- Unduhan antrean atau konkurensi tak terbatas
- Integrasi peramban Chrome
- Integrasi peramban Firefox
- Tangkap video dan audio dari halaman web
- Temukan semua tautan Magnet pada halaman web
- Alat penerjemahan
- Alat HTTP
- Pengodean dan penguraian URI
- Pengodean dan penguraian Base64
- Alat pengujian ekspresi reguler
- Buat torrent
- Konversikan torrent ke tautan Magnet
- Konversikan tautan Magnet ke berkas torrent
- Alat penggabungan berkas
- Statistik

### 1.6 — Unduhan Tautan Web

- Unduh semua tautan dari halaman web

### 2.0 — Pengelolaan Berkas Jarak Jauh dan Integrasi Baris Perintah

- Protokol SSH dan SFTP
- Integrasi baris perintah untuk curl, wget, aria2, dan axel
- Protokol WebDAV
- Unggah berkas
- Unggah direktori
- Unduhan direktori
- Pengelola berkas WebDAV/WebDAVS berfitur lengkap
- Pengelola berkas FTP/FTPS berfitur lengkap
- Pengelola berkas SSH/SFTP berfitur lengkap
- Cache penjelajah berkas persisten

### 2.1 — Aturan Situs

- Pengelolaan aturan situs

### 2.3 — Verifikasi Berkas

- Alat checksum

### 2.6 — Unduhan Jarak Jauh

- Unduhan jarak jauh

### 2.9 — Peningkatan Streaming, Proxy, dan Performa

- Transkode dan perbaikan berkas video TS
- Penggabungan video dan audio bawaan
- Dukungan proxy HTTPS dan proxy SOCKS5
- Pengujian dan ekstraksi proxy batch
- Gunakan pengaturan proxy sistem
- Berbagai mode proxy: Selalu, Jika tersedia, Sebagai Cadangan, dan Round robin
- Unduhan streaming DASH (MPD)
- Unduhan streaming langsung
- Dialog konfirmasi tugas streaming
- Tugas streaming multi-berkas
- Server berkas HTTP berkinerja tinggi
- Pengaturan mirror HTTP dan CDN
- Penggabungan video dan audio otomatis
- Gloryhole
- Dukungan WebTorrent

### 2.91
- Filter IP
- Server WebDAV
- WebUI

---

## Bantu Tingkatkan Terjemahan

Jika Anda menyukai perangkat lunak ini, Anda dapat membantu membuatnya tersedia bagi lebih banyak orang dengan menggunakan alat penerjemah bawaan untuk menerjemahkannya ke bahasa lain.

Kontribusi Anda akan membantu membuat perangkat lunak ini dapat diakses oleh pengguna di seluruh dunia. Setiap terjemahan dan peningkatan sangat dihargai.

---

## Berkas Bahasa

- **Situs web:** `lang/website/*.lang`
- **Perangkat lunak:** `lang/software/*.lang`
- **Ekstensi peramban:** `lang/browser_extension/*.lang`

### Cara Menerjemahkan Situs Web

![Cara Menerjemahkan Situs Web](images/document/how_to_translate_this_website.png)

---

## Kebijakan Lisensi dan Kode Sumber

### 1. Ketersediaan Platform dan Lisensi

Perangkat lunak ini gratis digunakan pada Linux dan FreeBSD.

Pada Windows, macOS, dan platform lainnya, perangkat lunak ini didistribusikan sebagai perangkat lunak berbayar.

### 2. Templat Situs Web dan Lokalisasi

Seluruh situs web dibangun menggunakan templat statis yang berada di direktori `tpl`.

Anda dapat menggunakan alat penerjemah bawaan untuk menghasilkan versi situs web multibahasa yang lengkap.

### 3. Cakupan dan Batasan Sumber Terbuka

Frontend bersumber terbuka dan mencakup kode sumber SML yang digunakan untuk mengimplementasikan UI, beserta kode sumber C++ terkait. Backend tetap bersumber tertutup.

Kode sumber frontend yang tersedia untuk publik terutama ditujukan sebagai referensi untuk desain dan implementasi perangkat lunak. Kode tersebut tidak dapat digunakan sendiri untuk membangun aplikasi lengkap.

Proyek ini bergantung pada pustaka C++ mendasar yang dilisensikan secara komersial, termasuk interpreter SML dan pustaka inti lainnya. Komponen-komponen ini tidak disediakan sebagai perangkat lunak gratis yang berorientasi komunitas. Oleh karena itu, kode sumber yang tersedia untuk publik saja tidak cukup untuk membangun aplikasi lengkap.

### 4. Permintaan Kode Sumber Tambahan

Jika Anda mengembangkan proyek dari awal dan benar-benar membutuhkan kode sumber tambahan sebagai referensi teknis atau fondasi untuk implementasi Anda, pengembang dapat menyediakan kode sumber terkait secara gratis, bergantung pada keadaan dan dalam cakupan yang wajar, sebagai upaya membantu.

Namun, kode sumber tambahan tidak akan diberikan secara gratis apabila tujuan utamanya hanya mengubah pemberitahuan hak cipta dan mengemas ulang kode sebagai proyek baru, atau menyusun dan mencampurkan kode sumber yang ada menjadi suatu proyek yang kemudian dipublikasikan sebagai hasil karya sendiri untuk pengakuan pribadi.

### 5. Batas Lisensi

Pernyataan ini menjelaskan model distribusi proyek, cakupan kode sumber yang tersedia untuk publik, dan prinsip-prinsip yang mengatur bantuan kode sumber tambahan.

Izin dan pembatasan aktual yang berlaku pada komponen sumber terbuka tetap tunduk pada lisensinya masing-masing serta setiap izin tertulis eksplisit yang diberikan oleh pengembang.

---


## Pustaka Sumber Terbuka Pihak Ketiga

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
