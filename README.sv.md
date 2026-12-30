[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

**Språk:** [English](./README.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Projektöversikt](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Ikon för File Centipede" />
</a>

---

# File Centipede

En allmän nedladdningshanterare, nätverksfilhanterare och filserver.

Fokuserat på att göra filöverföringar effektivare.

Ingen AI, inga påståenden om 10 gånger snabbare nedladdningar och inget försök att vara centrum för uppmärksamheten på din dator.

Bara ett verktyg för att lösa praktiska problem.


---

**Webbplats:** [http://filecxx.com](http://filecxx.com)

**Översiktspanel:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Skärmbilder

### Huvudprogram och filhanterare

![File Centipedes huvudgränssnitt](images/screenshot_software.png)

![File Centipedes huvudgränssnitt](images/screenshot_software2.png)

![File Centipedes huvudgränssnitt](images/screenshot_software3.png)

![WebDAV-filhanterare](images/screenshot_software_file_browser_webdav.png)

![SSH-filhanterare](images/screenshot_software_file_browser_ssh.png)

![FTP-filhanterare](images/screenshot_software_file_browser_ftp.png)

![Lägg till fjärranslutning för filhanteraren](images/screenshot_software_file_browser_add.png)

![Filhanterarens loggar](images/screenshot_software_file_browser_log.png)

### Lägg till nedladdningsuppgift

![Lägg till uppgift](images/screenshot_add_task.png)

![Lägg till uppgift](images/screenshot_add_task2.png)

![Lägg till uppgift](images/screenshot_add_task3.png)

![Lägg till uppgift](images/screenshot_add_task4.png)

### Redigera nedladdningsuppgift

![Redigera uppgift](images/screenshot_edit_task.png)

![Redigera uppgift](images/screenshot_edit_task2.png)

### Bekräftelsedialoger för uppgifter

![Bekräftelse av torrentuppgift](images/screenshot_torrent_confirm.png)

![Bekräftelse av HTTP-uppgift](images/screenshot_http_confirm.png)

![Bekräftelse av strömningsuppgift](images/screenshot_stream_confirm.png)

![Bekräftelse av länkuppgift](images/screenshot_links_confirm.png)

### Kategorier och inställningar

![Lägg till kategori](images/screenshot_add_catalog.png)

![Programinställningar](images/screenshot_settings.png)

![Proxyinställningar](images/screenshot_proxy.png)

### Webbplatsregler och filter

![Webbplatsregler](images/screenshot_site_rule.png)

![Webbplatsregler](images/screenshot_site_rule2.png)

![Filter](images/screenshot_filter.png)

### Övriga funktioner

![Uppdatera nedladdningsadress](images/screenshot_refresh_address.png)

![Skapa torrent](images/screenshot_create_torrent.png)

![Hastighetsgräns för nedladdning](images/screenshot_download_speed_limit.png)

![Översättningsverktyg](images/screenshot_translate.png)

![HTTP-verktyg](images/screenshot_http_tool.png)

![Verktyg för kontrollsumma](images/screenshot_checksum_tool.png)

---

## Skärmbilder från webbläsartillägget

### Verktygsfält för video

![Verktygsfält för video](images/extension_video_bar.png)

### Videopanel

![Videos Panel](images/extension_videos.png)

### Ljudpanel

![Audios Panel](images/extension_audios.png)

### Panel för anpassade filer

![Custom Files Panel](images/extension_popup_custom.png)

### Resursutforskaren: bilder

![Bilder i resursutforskaren](images/extension_res_explorer_images.png)

### Resursutforskaren: skript

![Skript i resursutforskaren](images/extension_res_explorer_scripts.png)

### Förhandsvisning av video

![Förhandsvisning av video](images/extension_preview.png)

### Videosamlare

![Videosamlare](images/extension_collector_videos.png)

### Ljudsamlare

![Ljudsamlare](images/extension_collector_audios.png)

### Tilläggsinställningar

![Inställningar för webbläsartillägget](images/extension_settings.png)

---

## Funktioner

Följande lista belyser de viktigaste funktionerna som införts i varje version. Grundläggande HTTP- och HTTPS-nedladdningsfunktioner, såsom Gzip-stöd, återupptagbara nedladdningar och nedladdningar över flera anslutningar, listas inte separat.

### 1.0 — Grundläggande nedladdningsfunktioner och verktyg

- HTTP- och HTTPS-nedladdningar
- FTP- och FTPS-nedladdningar
- Magnetlänkar och hash-adresser
- BitTorrent-nedladdningar
- Anpassade protokoll som Thunder, FlashGet och QQDL
- Nedladdningsadresser i JSON-format
- Nedladdning av M3U8-strömmar
- AES-128-dekryptering för strömningsnedladdningar (SAMPLE-AES-dekryptering stöds inte ännu)
- Anpassade HTTP-cookies, begärandehuvuden och User-Agent
- Begränsningar för torrent-seeding
- Dynamisk ändring av inställningarna för nedladdningsuppgifter
- Skydd mot olovlig nedladdning
- Uppdatera utgångna nedladdningsadresser
- Nedladdningskategorier
- Hastighetsbegränsningar för nedladdning och uppladdning
- Anpassade adresschema (`filec`, `fileu`)
- Proxyhantering
- Anpassade filter
- Trackerhantering
- Uppgifter om nedladdningsuppgifter
- Exportera torrenter från nedladdningsuppgifter
- Flerspråkigt stöd
- Köade nedladdningar eller obegränsad samtidighet
- Integration med webbläsaren Chrome
- Integration med webbläsaren Firefox
- Hämtar videor och ljud från webbsidor
- Hitta alla Magnetlänkar på en webbsida
- Översättningsverktyg
- HTTP-verktyg
- URI-kodning och avkodning
- Base64-kodning och avkodning
- Verktyg för testning av reguljära uttryck
- Skapa torrenter
- Konvertera torrenter till Magnetlänkar
- Konvertera Magnetlänkar till torrentfiler
- Verktyg för filsammanslagning
- Statistik

### 1.6 — Nedladdning av webblänkar

- Ladda ned alla länkar från en webbsida

### 2.0 — Fjärrstyrd filhantering och kommandoradsintegrering

- SSH- och SFTP-protokoll
- Kommandoradsintegrering för curl, wget, aria2 och axel
- WebDAV-protokoll
- Filuppladdningar
- Kataloguppladdningar
- Katalognedladdningar
- Fullständig filhanterare för WebDAV/WebDAVS
- Fullständig filhanterare för FTP/FTPS
- Fullständig filhanterare för SSH/SFTP
- Ihållande cache för filutforskaren

### 2.1 — Webbplatsregler

- Hantering av webbplatsregler

### 2.3 — Filverifiering

- Verktyg för kontrollsumma

### 2.6 — Fjärrnedladdningar

- Fjärrnedladdningar

### 2.9 — Förbättringar för strömning, proxy och prestanda

- Transkodning och reparation av TS-videofiler
- Inbyggd sammanslagning av video och ljud
- Stöd för HTTPS- och SOCKS5-proxy
- Gruppvis proxytest och utvinning
- Använd systemets proxyinställningar
- Flera proxylägen: Alltid, Om tillgänglig, Som reserv och Round robin
- Nedladdning av DASH-strömmar (MPD)
- Nedladdningar av direktsändningar
- Bekräftelsedialoger för strömmande uppgifter
- Strömningsuppgifter med flera filer
- Högpresterande HTTP-filserver
- HTTP-speglningar och CDN-inställningar
- Automatisk sammanslagning av video och ljud
- Gloryhole
- WebTorrent-stöd

### 2.91
- IP-filter
- WebDAV-server
- WebUI

---

## Hjälp till att förbättra översättningarna

Om du gillar den här programvaran kan du hjälpa till att göra den tillgänglig för fler genom att använda det inbyggda översättningsverktyget.

Ditt bidrag hjälper till att göra programvaran tillgänglig för användare över hela världen. Varje översättning och förbättring uppskattas.

---

## Språkfiler

- **Webbplats:** `lang/website/*.lang`
- **Programvara:** `lang/software/*.lang`
- **Webbläsartillägg:** `lang/browser_extension/*.lang`

### Så översätter du webbplatsen

![Så översätter du webbplatsen](images/document/how_to_translate_this_website.png)

---

## Licensiering och policy för källkod

### 1. Tillgänglighet på plattformar och licensiering

Denna programvara är gratis att använda på Linux och FreeBSD.

På Windows, macOS och andra plattformar distribueras programvaran som betald programvara.

### 2. Webbplatsmallar och lokalanpassning

Hela webbplatsen är byggd med statiska mallar som finns i katalogen `tpl`.

Du kan använda det inbyggda översättningsverktyget för att skapa en komplett flerspråkig version av webbplatsen.

### 3. Omfattning och begränsningar för öppen källkod

Frontend är öppen källkod och innehåller SML-källkoden som används för att implementera användargränssnittet tillsammans med tillhörande C++-källkod. Backend är fortsatt sluten källkod.

Den publikt tillgängliga källkoden för frontend är främst avsedd som referens för mjukvarudesign och implementation. Den kan inte användas ensam för att bygga hela applikationen.

Det här projektet är beroende av underliggande C++-bibliotek med kommersiell licens, inklusive SML-tolken och andra kärnbibliotek. Dessa komponenter tillhandahålls inte som gratis, gemenskapsorienterad programvara. Därför räcker den offentligt tillgängliga källkoden ensam inte för att bygga hela applikationen.

### 4. Förfrågningar om ytterligare källkod

Om du utvecklar ett projekt från grunden och verkligen behöver ytterligare källkod som teknisk referens eller grund för din implementation, kan utvecklaren beroende på omständigheterna och inom rimlig omfattning tillhandahålla relevant källkod kostnadsfritt för att hjälpa till.

Ytterligare källkod tillhandahålls däremot inte kostnadsfritt när huvudsyftet endast är att ändra upphovsrättsmeddelanden och paketera om koden som ett nytt projekt, eller att sammanställa och blanda befintlig källkod i ett projekt som sedan presenteras offentligt som ens eget arbete för personlig igenkänning.

### 5. Licensgränser

Detta uttalande förklarar projektets distributionsmodell, omfattningen av dess offentligt tillgängliga källkod och principerna för bistånd med ytterligare källkod.

De faktiska behörigheter och begränsningar som gäller för komponenterna med öppen källkod omfattas fortfarande av respektive licens och eventuell uttrycklig skriftlig tillåtelse från utvecklaren.

---


## Öppna tredjepartsbibliotek

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
