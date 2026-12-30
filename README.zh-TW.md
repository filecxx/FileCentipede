[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![專案總覽](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="File Centipede 圖示" />
</a>

---

# File Centipede

一款通用下載管理器、網路檔案管理器及檔案伺服器。

致力於讓檔案傳輸更加有效率。

不含 AI、不宣稱下載速度快 10 倍，也不試圖成為你電腦上的焦點。

只是一個解決實際問題的工具。


---

**網站：** [http://filecxx.com](http://filecxx.com)

**控制台：** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI：** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API：** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## 螢幕截圖

### 主應用程式與檔案管理器

![File Centipede 主介面](images/screenshot_software.png)

![File Centipede 主介面](images/screenshot_software2.png)

![File Centipede 主介面](images/screenshot_software3.png)

![WebDAV 檔案管理器](images/screenshot_software_file_browser_webdav.png)

![SSH 檔案管理器](images/screenshot_software_file_browser_ssh.png)

![FTP 檔案管理器](images/screenshot_software_file_browser_ftp.png)

![新增遠端檔案管理器連線](images/screenshot_software_file_browser_add.png)

![檔案管理器記錄](images/screenshot_software_file_browser_log.png)

### 新增下載任務

![新增任務](images/screenshot_add_task.png)

![新增任務](images/screenshot_add_task2.png)

![新增任務](images/screenshot_add_task3.png)

![新增任務](images/screenshot_add_task4.png)

### 編輯下載任務

![編輯任務](images/screenshot_edit_task.png)

![編輯任務](images/screenshot_edit_task2.png)

### 任務確認對話框

![種子任務確認](images/screenshot_torrent_confirm.png)

![HTTP 任務確認](images/screenshot_http_confirm.png)

![串流任務確認](images/screenshot_stream_confirm.png)

![連結任務確認](images/screenshot_links_confirm.png)

### 分類與設定

![新增分類](images/screenshot_add_catalog.png)

![應用程式設定](images/screenshot_settings.png)

![代理伺服器設定](images/screenshot_proxy.png)

### 網站規則與篩選器

![網站規則](images/screenshot_site_rule.png)

![網站規則](images/screenshot_site_rule2.png)

![篩選器](images/screenshot_filter.png)

### 其他功能

![重新整理下載位址](images/screenshot_refresh_address.png)

![建立種子](images/screenshot_create_torrent.png)

![下載速度限制](images/screenshot_download_speed_limit.png)

![翻譯工具](images/screenshot_translate.png)

![HTTP 工具](images/screenshot_http_tool.png)

![校驗和工具](images/screenshot_checksum_tool.png)

---

## 瀏覽器擴充功能截圖

### 影片工具列

![影片工具列](images/extension_video_bar.png)

### 影片面板

![影片面板](images/extension_videos.png)

### 音訊面板

![音訊面板](images/extension_audios.png)

### 自訂檔案面板

![自訂檔案面板](images/extension_popup_custom.png)

### 資源瀏覽器：圖片

![資源瀏覽器圖片](images/extension_res_explorer_images.png)

### 資源瀏覽器：指令碼

![資源瀏覽器指令碼](images/extension_res_explorer_scripts.png)

### 影片預覽

![影片預覽](images/extension_preview.png)

### 影片擷取器

![影片擷取器](images/extension_collector_videos.png)

### 音訊擷取器

![音訊擷取器](images/extension_collector_audios.png)

### 擴充功能設定

![瀏覽器擴充功能設定](images/extension_settings.png)

---

## 功能

以下依版本列出主要新增功能。Gzip 支援、續傳下載和多連線下載等 HTTP/HTTPS 基本能力不再另外列出。

### 1.0 — 核心下載功能與實用工具

- HTTP 和 HTTPS 下載
- FTP 和 FTPS 下載
- 磁力連結與雜湊位址
- BitTorrent 下載
- Thunder、FlashGet 和 QQDL 等自訂協定
- JSON 格式的下載位址
- M3U8 串流下載
- 串流下載的 AES-128 解密（目前尚不支援 SAMPLE-AES 解密）
- 自訂 HTTP Cookie、要求標頭和 User-Agent
- 種子做種限制
- 動態修改下載任務設定
- 防盜連保護
- 重新整理已過期的下載位址
- 下載分類
- 下載與上傳速度限制
- 自訂位址配置（`filec`、`fileu`）
- 代理伺服器管理
- 自訂篩選器
- Tracker 管理
- 下載任務詳細資訊
- 從下載任務匯出種子檔案
- 多語言支援
- 排隊下載或不限並行數
- Chrome 瀏覽器整合
- Firefox 瀏覽器整合
- 從網頁擷取影片與音訊
- 尋找網頁中的所有磁力連結
- 翻譯工具
- HTTP 工具
- URI 編碼與解碼
- Base64 編碼與解碼
- 正規表示式測試工具
- 建立種子檔案
- 將種子檔案轉換為磁力連結
- 將磁力連結轉換為種子檔案
- 檔案合併工具
- 統計資訊

### 1.6 — 網頁連結下載

- 下載網頁中的所有連結

### 2.0 — 遠端檔案管理與命令列整合

- SSH 和 SFTP 協定
- 整合 curl、wget、aria2 和 axel 命令列工具
- WebDAV 協定
- 檔案上傳
- 資料夾上傳
- 資料夾下載
- 功能完整的 WebDAV/WebDAVS 檔案管理器
- 功能完整的 FTP/FTPS 檔案管理器
- 功能完整的 SSH/SFTP 檔案管理器
- 持續保存檔案瀏覽器快取

### 2.1 — 網站規則

- 網站規則管理

### 2.3 — 檔案驗證

- 校驗和工具

### 2.6 — 遠端下載

- 遠端下載

### 2.9 — 串流、代理與效能改進

- TS 影片檔案轉碼與修復
- 內建影片與音訊合併
- 支援 HTTPS 代理伺服器和 SOCKS5 代理伺服器
- 批次測試與擷取代理伺服器
- 使用系統代理設定
- 多種代理模式：一律使用、可用時使用、作為備援及循環輪替
- DASH（MPD）串流下載
- 直播串流下載
- 串流任務確認對話框
- 多檔案串流任務
- 高效能 HTTP 檔案伺服器
- HTTP 鏡像站與 CDN 設定
- 自動合併影片與音訊
- Gloryhole
- 支援 WebTorrent

### 2.91
- IP 篩選器
- WebDAV 伺服器
- WebUI

---

## 協助改進翻譯

如果你喜歡這款軟體，可以使用內建翻譯工具將其翻譯成其他語言，讓更多人能夠使用。

你的貢獻將協助世界各地的使用者使用這款軟體。我們感謝每一份翻譯與改進。

---

## 語言檔案

- **網站：** `lang/website/*.lang`
- **軟體：** `lang/software/*.lang`
- **瀏覽器擴充功能：** `lang/browser_extension/*.lang`

### 如何翻譯網站

![如何翻譯網站](images/document/how_to_translate_this_website.png)

---

## 授權與原始碼政策

### 1. 平台支援與授權

本軟體可在 Linux 和 FreeBSD 上免費使用。

在 Windows、macOS 和其他平台上，本軟體以付費軟體形式發行。

### 2. 網站範本與在地化

整個網站使用靜態範本建置，範本位於 `tpl` 目錄中。

你可以使用內建翻譯工具產生完整的多語言網站版本。

### 3. 開放原始碼範圍與限制

前端為開放原始碼專案，包含用於實作使用者介面的 SML 原始碼及相關 C++ 原始碼。後端仍為封閉原始碼。

公開的前端原始碼主要供軟體設計與實作參考，無法單獨用來建置完整應用程式。

本專案相依於採用商業授權的底層 C++ 函式庫，包括 SML 直譯器及其他核心函式庫。這些元件並非免費提供的社群軟體。因此，僅憑公開的原始碼不足以建置完整應用程式。

### 4. 額外原始碼申請

如果你正從零開始開發專案，並確實需要額外原始碼作為技術參考或實作基礎，開發者可能會視具體情況，在合理範圍內免費提供相關原始碼以提供協助。

但是，如果主要目的只是修改著作權聲明並將程式碼重新包裝成新專案，或將現有原始碼拼裝混合後作為自己的作品公開展示以博取個人聲譽，則不會免費提供額外原始碼。

### 5. 授權界線

本聲明旨在說明專案的發行模式、公開原始碼的範圍，以及提供額外原始碼協助時所遵循的原則。

開放原始碼元件的實際權限與限制仍以各自的授權條款及開發者明確提供的書面授權為準。

---


## 第三方開放原始碼函式庫

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
