[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Projektübersicht](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="File-Centipede-Symbol" />
</a>

---

# File Centipede

Ein universeller Download-Manager, Netzwerk-Dateimanager und Dateiserver.

Entwickelt, um Dateiübertragungen effizienter zu machen.

Keine KI, keine Behauptungen über zehnmal schnellere Downloads und kein Versuch, auf Ihrem Computer im Mittelpunkt der Aufmerksamkeit zu stehen.

Einfach ein Werkzeug zur Lösung praktischer Probleme.


---

**Webseite:** [http://filecxx.com](http://filecxx.com)

**Dashboard:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Bildschirmfotos

### Hauptanwendung und Dateimanager

![Hauptoberfläche von File Centipede](images/screenshot_software.png)

![Hauptoberfläche von File Centipede](images/screenshot_software2.png)

![Hauptoberfläche von File Centipede](images/screenshot_software3.png)

![WebDAV-Dateimanager](images/screenshot_software_file_browser_webdav.png)

![SSH-Dateimanager](images/screenshot_software_file_browser_ssh.png)

![FTP-Dateimanager](images/screenshot_software_file_browser_ftp.png)

![Verbindung zu entferntem Dateimanager hinzufügen](images/screenshot_software_file_browser_add.png)

![Protokolle des Dateimanagers](images/screenshot_software_file_browser_log.png)

### Download-Aufgabe hinzufügen

![Aufgabe hinzufügen](images/screenshot_add_task.png)

![Aufgabe hinzufügen](images/screenshot_add_task2.png)

![Aufgabe hinzufügen](images/screenshot_add_task3.png)

![Aufgabe hinzufügen](images/screenshot_add_task4.png)

### Download-Aufgabe bearbeiten

![Aufgabe bearbeiten](images/screenshot_edit_task.png)

![Aufgabe bearbeiten](images/screenshot_edit_task2.png)

### Bestätigungsdialoge für Aufgaben

![Bestätigung der Torrent-Aufgabe](images/screenshot_torrent_confirm.png)

![Bestätigung der HTTP-Aufgabe](images/screenshot_http_confirm.png)

![Bestätigung der Streaming-Aufgabe](images/screenshot_stream_confirm.png)

![Bestätigung der Link-Aufgabe](images/screenshot_links_confirm.png)

### Kategorien und Einstellungen

![Kategorie hinzufügen](images/screenshot_add_catalog.png)

![Anwendungseinstellungen](images/screenshot_settings.png)

![Proxy-Einstellungen](images/screenshot_proxy.png)

### Website-Regeln und Filter

![Website-Regeln](images/screenshot_site_rule.png)

![Website-Regeln](images/screenshot_site_rule2.png)

![Filter](images/screenshot_filter.png)

### Weitere Funktionen

![Download-Adresse aktualisieren](images/screenshot_refresh_address.png)

![Torrent erstellen](images/screenshot_create_torrent.png)

![Download-Geschwindigkeitsbegrenzung](images/screenshot_download_speed_limit.png)

![Übersetzungswerkzeug](images/screenshot_translate.png)

![HTTP-Werkzeug](images/screenshot_http_tool.png)

![Prüfsummen-Werkzeug](images/screenshot_checksum_tool.png)

---

## Bildschirmfotos der Browser-Erweiterung

### Video-Werkzeugleiste

![Video-Werkzeugleiste](images/extension_video_bar.png)

### Bereich „Videos“

![Bereich „Videos“](images/extension_videos.png)

### Bereich „Audios“

![Bereich „Audios“](images/extension_audios.png)

### Bereich „Benutzerdefinierte Dateien“

![Bereich „Benutzerdefinierte Dateien“](images/extension_popup_custom.png)

### Ressourcen-Explorer: Bilder

![Ressourcen-Explorer: Bilder](images/extension_res_explorer_images.png)

### Ressourcen-Explorer: Skripts

![Ressourcen-Explorer: Skripts](images/extension_res_explorer_scripts.png)

### Videovorschau

![Videovorschau](images/extension_preview.png)

### Videosammler

![Videosammler](images/extension_collector_videos.png)

### Audiosammler

![Audiosammler](images/extension_collector_audios.png)

### Erweiterungseinstellungen

![Einstellungen der Browser-Erweiterung](images/extension_settings.png)

---

## Funktionen

Die folgende Liste zeigt die wichtigsten Funktionen, die in den jeweiligen Versionen eingeführt wurden. Grundlegende HTTP- und HTTPS-Download-Funktionen wie Gzip-Unterstützung, fortsetzbare Downloads und Downloads mit mehreren Verbindungen werden nicht gesondert aufgeführt.

### 1.0 — Download-Kernfunktionen und Dienstprogramme

- HTTP- und HTTPS-Downloads
- FTP- und FTPS-Downloads
- Magnet-Links und Hash-Adressen
- BitTorrent-Downloads
- Benutzerdefinierte Protokolle wie Thunder, FlashGet und QQDL
- Download-Adressen im JSON-Format
- M3U8-Stream-Downloads
- AES-128-Entschlüsselung für Stream-Downloads (SAMPLE-AES wird noch nicht unterstützt)
- Benutzerdefinierte HTTP-Cookies, Request-Header und User-Agent
- Torrent-Seeding-Begrenzungen
- Dynamische Änderung der Einstellungen für Download-Aufgaben
- Leech-Schutz
- Abgelaufene Download-Adressen aktualisieren
- Download-Kategorien
- Begrenzungen für Download- und Upload-Geschwindigkeit
- Benutzerdefinierte Adressschemata (`filec`, `fileu`)
- Proxy-Verwaltung
- Benutzerdefinierte Filter
- Tracker-Verwaltung
- Details der Download-Aufgabe
- Torrents aus Download-Aufgaben exportieren
- Mehrsprachige Unterstützung
- Warteschlangen-Downloads oder unbegrenzte Parallelität
- Chrome-Browserintegration
- Firefox-Browserintegration
- Videos und Audio von Webseiten erfassen
- Alle Magnet-Links auf einer Webseite finden
- Übersetzungswerkzeug
- HTTP-Werkzeug
- URI-Codierung und -Decodierung
- Base64-Codierung und -Decodierung
- Werkzeug zum Testen regulärer Ausdrücke
- Torrents erstellen
- Torrents in Magnet-Links umwandeln
- Magnet-Links in Torrent-Dateien umwandeln
- Werkzeug zum Zusammenführen von Dateien
- Statistiken

### 1.6 — Downloads von Weblinks

- Alle Links einer Webseite herunterladen

### 2.0 — Verwaltung entfernter Dateien und Befehlszeilenintegration

- SSH- und SFTP-Protokolle
- Befehlszeilenintegration für curl, wget, aria2 und axel
- WebDAV-Protokoll
- Datei-Uploads
- Verzeichnis-Uploads
- Verzeichnis-Downloads
- Voll ausgestatteter WebDAV/WebDAVS-Dateimanager
- Voll ausgestatteter FTP/FTPS-Dateimanager
- Voll ausgestatteter SSH/SFTP-Dateimanager
- Persistente Caches des Dateibrowsers

### 2.1 — Website-Regeln

- Verwaltung von Website-Regeln

### 2.3 — Dateiprüfung

- Prüfsummen-Werkzeug

### 2.6 — Remote-Downloads

- Remote-Downloads

### 2.9 — Verbesserungen für Streaming, Proxy und Leistung

- Transkodierung und Reparatur von TS-Videodateien
- Integriertes Zusammenführen von Video und Audio
- Unterstützung für HTTPS-Proxy und SOCKS5-Proxy
- Batch-Proxy-Test und Extraktion
- System-Proxyeinstellungen verwenden
- Mehrere Proxy-Modi: Immer, Wenn verfügbar, Als Sicherung und Round Robin
- DASH-(MPD)-Stream-Downloads
- Live-Stream-Downloads
- Bestätigungsdialoge für Stream-Aufgaben
- Stream-Aufgaben mit mehreren Dateien
- Leistungsstarker HTTP-Dateiserver
- HTTP-Spiegel und CDN-Einstellungen
- Automatisches Zusammenführen von Video und Audio
- Gloryhole
- WebTorrent-Unterstützung

### 2.91
- IP-Filter
- WebDAV-Server
- WebUI

---

## Bei Übersetzungen mithelfen

Wenn Ihnen diese Software gefällt, können Sie mit dem integrierten Übersetzungswerkzeug dazu beitragen, sie in andere Sprachen zu übersetzen und für mehr Menschen zugänglich zu machen.

Ihr Beitrag hilft dabei, die Software Nutzern auf der ganzen Welt zugänglich zu machen. Jede Übersetzung und Verbesserung wird geschätzt.

---

## Sprachdateien

- **Webseite:** `lang/website/*.lang`
- **Software:** `lang/software/*.lang`
- **Browser-Erweiterung:** `lang/browser_extension/*.lang`

### So übersetzen Sie die Website

![So übersetzen Sie die Website](images/document/how_to_translate_this_website.png)

---

## Lizenzierung und Richtlinien zum Quellcode

### 1. Verfügbarkeit und Lizenzierung je Plattform

Diese Software kann unter Linux und FreeBSD kostenlos verwendet werden.

Unter Windows, macOS und anderen Plattformen wird die Software als kostenpflichtige Software vertrieben.

### 2. Website-Vorlagen und Lokalisierung

Die gesamte Website basiert auf statischen Vorlagen, die sich im Verzeichnis `tpl` befinden.

Sie können das integrierte Übersetzungswerkzeug verwenden, um eine vollständige mehrsprachige Version der Website zu erstellen.

### 3. Umfang und Einschränkungen der Open-Source-Komponenten

Das Frontend ist Open Source und enthält den SML-Quellcode zur Implementierung der Benutzeroberfläche sowie den dazugehörigen C++-Quellcode. Das Backend bleibt geschlossen.

Der öffentlich verfügbare Frontend-Quellcode dient hauptsächlich als Referenz für Softwaredesign und Implementierung. Er kann nicht allein verwendet werden, um die vollständige Anwendung zu erstellen.

Dieses Projekt hängt von zugrunde liegenden kommerziell lizenzierten C++-Bibliotheken ab, darunter der SML-Interpreter und andere Kernbibliotheken. Diese Komponenten werden nicht als kostenlose, gemeinschaftsorientierte Software bereitgestellt. Folglich reicht der öffentlich verfügbare Quellcode allein nicht aus, um die vollständige Anwendung zu erstellen.

### 4. Anfragen nach zusätzlichem Quellcode

Wenn Sie ein Projekt von Grund auf entwickeln und wirklich zusätzlichen Quellcode als technische Referenz oder Grundlage für Ihre Implementierung benötigen, kann der Entwickler je nach Umständen und in angemessenem Umfang einschlägigen Quellcode kostenlos bereitstellen, um zu helfen.

Zusätzlicher Quellcode wird jedoch nicht kostenlos bereitgestellt, wenn der hauptsächliche Zweck lediglich darin besteht, Urheberrechtshinweise zu ändern und den Code als neues Projekt neu zu verpacken oder vorhandenen Quellcode zu einem Projekt zusammenzustellen und zu mischen, das anschließend öffentlich als eigene Arbeit zur persönlichen Anerkennung präsentiert wird.

### 5. Lizenzgrenzen

Diese Erklärung erläutert das Distributionsmodell des Projekts, den Umfang seines öffentlich verfügbaren Quellcodes und die Grundsätze für die Bereitstellung zusätzlichen Quellcodes.

Die tatsächlichen Nutzungsrechte und Einschränkungen für die Open-Source-Komponenten unterliegen weiterhin ihren jeweiligen Lizenzen sowie einer ausdrücklichen schriftlichen Genehmigung durch den Entwickler.

---


## Open-Source-Bibliotheken von Drittanbietern

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
