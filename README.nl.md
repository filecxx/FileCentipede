[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Projectoverzicht](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Pictogram van File Centipede" />
</a>

---

# File Centipede

Een downloadmanager voor algemeen gebruik, netwerkbestandsbeheerder en bestandsserver.

Gericht op efficiëntere bestandsoverdrachten.

Geen AI, geen beweringen dat downloads 10 keer sneller zijn en geen poging om op uw computer in het middelpunt van de belangstelling te staan.
Gewoon een hulpmiddel om praktische problemen op te lossen.


---

**Website:** [http://filecxx.com](http://filecxx.com)

**Dashboard:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Schermopnamen

### Hoofdprogramma en bestandsbeheer

![Hoofdinterface van File Centipede](images/screenshot_software.png)

![Hoofdinterface van File Centipede](images/screenshot_software2.png)

![Hoofdinterface van File Centipede](images/screenshot_software3.png)

![WebDAV-bestandsbeheer](images/screenshot_software_file_browser_webdav.png)

![SSH-bestandsbeheer](images/screenshot_software_file_browser_ssh.png)

![FTP-bestandsbeheer](images/screenshot_software_file_browser_ftp.png)

![Verbinding met extern bestandsbeheer toevoegen](images/screenshot_software_file_browser_add.png)

![Logboeken van bestandsbeheer](images/screenshot_software_file_browser_log.png)

### Downloadtaak toevoegen

![Taak toevoegen](images/screenshot_add_task.png)

![Taak toevoegen](images/screenshot_add_task2.png)

![Taak toevoegen](images/screenshot_add_task3.png)

![Taak toevoegen](images/screenshot_add_task4.png)

### Downloadtaak bewerken

![Taak bewerken](images/screenshot_edit_task.png)

![Taak bewerken](images/screenshot_edit_task2.png)

### Bevestigingsvensters voor taken

![Bevestiging van torrenttaak](images/screenshot_torrent_confirm.png)

![Bevestiging van HTTP-taak](images/screenshot_http_confirm.png)

![Bevestiging van streamingtaak](images/screenshot_stream_confirm.png)

![Bevestiging van linktaak](images/screenshot_links_confirm.png)

### Categorieën en instellingen

![Categorie toevoegen](images/screenshot_add_catalog.png)

![Toepassingsinstellingen](images/screenshot_settings.png)

![Proxy-instellingen](images/screenshot_proxy.png)

### Siteregels en filters

![Siteregels](images/screenshot_site_rule.png)

![Siteregels](images/screenshot_site_rule2.png)

![Filters](images/screenshot_filter.png)

### Overige functies

![Downloadadres vernieuwen](images/screenshot_refresh_address.png)

![Torrent maken](images/screenshot_create_torrent.png)

![Downloadsnelheidslimiet](images/screenshot_download_speed_limit.png)

![Vertaalhulpmiddel](images/screenshot_translate.png)

![HTTP-hulpmiddel](images/screenshot_http_tool.png)

![Hulpmiddel voor controlesommen](images/screenshot_checksum_tool.png)

---

## Schermopnamen van de browserextensie

### Videowerkbalk

![Videowerkbalk](images/extension_video_bar.png)

### Videopaneel

![Videopaneel](images/extension_videos.png)

### Audiopaneel

![Audiopaneel](images/extension_audios.png)

### Paneel voor aangepaste bestanden

![Paneel voor aangepaste bestanden](images/extension_popup_custom.png)

### Bronnenverkenner: afbeeldingen

![Bronnenverkenner: afbeeldingen](images/extension_res_explorer_images.png)

### Bronnenverkenner: scripts

![Bronnenverkenner: scripts](images/extension_res_explorer_scripts.png)

### Videovoorbeeld

![Videovoorbeeld](images/extension_preview.png)

### Videoverzamelaar

![Videoverzamelaar](images/extension_collector_videos.png)

### Audioverzamelaar

![Audioverzamelaar](images/extension_collector_audios.png)

### Extensie-instellingen

![Instellingen voor browserextensie](images/extension_settings.png)

---

## Functies

De volgende lijst belicht de belangrijkste functies die in elke versie zijn geïntroduceerd. Basismogelijkheden voor HTTP- en HTTPS-downloads, zoals Gzip-ondersteuning, hervatbare downloads en downloads met meerdere verbindingen, worden niet afzonderlijk vermeld.

### 1.0 — Kernfuncties voor downloads en hulpmiddelen

- HTTP- en HTTPS-downloads
- FTP- en FTPS-downloads
- Magnet-links en hashadressen
- BitTorrent-downloads
- Aangepaste protocollen zoals Thunder, FlashGet en QQDL
- Downloadadressen in JSON-indeling
- M3U8-streamdownloads
- AES-128-decryptie voor streamdownloads (SAMPLE-AES-decryptie wordt nog niet ondersteund)
- Aangepaste HTTP-cookies, verzoekheaders en User-Agent
- Limieten voor torrent-seeding
- Dynamische wijziging van instellingen voor downloadtaken
- Bescherming tegen leechen
- Verlopen downloadadressen vernieuwen
- Downloadcategorieën
- Limieten voor download- en uploadsnelheid
- Aangepaste adressenschema’s (`filec`, `fileu`)
- Proxybeheer
- Aangepaste filters
- Trackerbeheer
- Details van downloadtaken
- Torrents exporteren uit downloadtaken
- Ondersteuning voor meerdere talen
- Downloads in wachtrij of onbeperkte gelijktijdigheid
- Integratie met Chrome
- Integratie met Firefox
- Video en audio van webpagina’s opnemen
- Alle Magnet-links op een webpagina vinden
- Vertaalhulpmiddel
- HTTP-hulpmiddel
- URI-codering en -decodering
- Base64-codering en -decodering
- Hulpmiddel voor het testen van reguliere expressies
- Torrents maken
- Torrents naar Magnet-links converteren
- Magnet-links naar torrentbestanden converteren
- Hulpmiddel voor het samenvoegen van bestanden
- Statistieken

### 1.6 — Downloads van weblinks

- Alle links van een webpagina downloaden

### 2.0 — Bestandsbeheer op afstand en integratie met de opdrachtregel

- SSH- en SFTP-protocollen
- Integratie met de opdrachtregel voor curl, wget, aria2 en axel
- WebDAV-protocol
- Bestanduploads
- Mapuploads
- Mapdownloads
- Volledig uitgeruste WebDAV/WebDAVS-bestandsbeheerder
- Volledig uitgeruste FTP/FTPS-bestandsbeheerder
- Volledig uitgeruste SSH/SFTP-bestandsbeheerder
- Permanente caches voor de bestandsbrowser

### 2.1 — Siteregels

- Beheer van siteregels

### 2.3 — Bestandsverificatie

- Hulpmiddel voor controlesommen

### 2.6 — Downloads op afstand

- Downloads op afstand

### 2.9 — Verbeteringen voor streaming, proxy en prestaties

- Transcoderen en repareren van TS-videobestanden
- Ingebouwde samenvoeging van video en audio
- Ondersteuning voor HTTPS-proxy en SOCKS5-proxy
- Batchgewijze proxytesten en -extractie
- Systeemproxy-instellingen gebruiken
- Meerdere proxymodi: Altijd, Indien beschikbaar, Als back-up en Round robin
- DASH (MPD)-streamdownloads
- Live stream-downloads
- Bevestigingsvensters voor streamingtaken
- Streamingtaken met meerdere bestanden
- HTTP-fileserver met hoge prestaties
- HTTP-spiegels en CDN-instellingen
- Automatische samenvoeging van video en audio
- Gloryhole
- Ondersteuning voor WebTorrent

### 2.91
- IP-filter
- WebDAV-server
- WebUI

---

## Help mee met het verbeteren van vertalingen

Als u deze software nuttig vindt, kunt u helpen deze aan meer mensen beschikbaar te maken door het ingebouwde vertaalhulpmiddel te gebruiken om deze naar andere talen te vertalen.

Uw bijdrage helpt de software toegankelijk te maken voor gebruikers wereldwijd. Iedere vertaling en verbetering wordt gewaardeerd.

---

## Taaldossiers

- **Website:** `lang/website/*.lang`
- **Software:** `lang/software/*.lang`
- **Browserextensie:** `lang/browser_extension/*.lang`

### De website vertalen

![De website vertalen](images/document/how_to_translate_this_website.png)

---

## Licentiebeleid en beleid voor broncode

### 1. Beschikbaarheid per platform en licenties

Deze software is gratis te gebruiken op Linux en FreeBSD.

Op Windows, macOS en andere platforms wordt de software als betaalde software aangeboden.

### 2. Websitesjablonen en lokalisatie

De volledige website is opgebouwd met statische sjablonen die zich in de map `tpl` bevinden.

U kunt het ingebouwde vertaalhulpmiddel gebruiken om een volledige meertalige versie van de website te maken.

### 3. Reikwijdte en beperkingen van open source

De frontend is open source en omvat de SML-broncode die wordt gebruikt voor de gebruikersinterface, samen met de bijbehorende C++-broncode. De backend blijft closed source.

De publiek beschikbare frontend-broncode is voornamelijk bedoeld als referentie voor het ontwerp en de implementatie van software. Zij kan niet zelfstandig worden gebruikt om de volledige applicatie te bouwen.

Dit project is afhankelijk van onderliggende commercieel gelicenseerde C++-bibliotheken, waaronder de SML-interpreter en andere kernbibliotheken. Deze onderdelen worden niet als gratis, communitygerichte software aangeboden. Daardoor is uitsluitend de publiek beschikbare broncode onvoldoende om de volledige applicatie te bouwen.

### 4. Verzoeken om aanvullende broncode

Als u een project vanaf nul ontwikkelt en werkelijk aanvullende broncode nodig hebt als technische referentie of basis voor uw implementatie, kan de ontwikkelaar relevante broncode gratis verstrekken, afhankelijk van de omstandigheden en binnen een redelijke omvang, om u te helpen.

Aanvullende broncode wordt echter niet gratis verstrekt wanneer het hoofddoel slechts is om auteursrechtvermeldingen te wijzigen en de code als nieuw project te herpakken, of om bestaande broncode te verzamelen en te combineren tot een project dat vervolgens publiekelijk als eigen werk wordt gepresenteerd om persoonlijke erkenning te krijgen.

### 5. Licentiegrenzen

Deze verklaring verduidelijkt het distributiemodel van het project, de reikwijdte van de publiek beschikbare broncode en de beginselen voor ondersteuning met aanvullende broncode.

De feitelijke rechten en beperkingen die op de open-sourcecomponenten van toepassing zijn, blijven onderworpen aan hun respectieve licenties en aan iedere uitdrukkelijke schriftelijke toestemming van de ontwikkelaar.

---


## Open-sourcebibliotheken van derden

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
