[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

**Lingue:** [English](./README.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Panoramica del progetto](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Icona di File Centipede" />
</a>

---

# File Centipede

Un gestore di download generico, un gestore di file di rete e un server di file.

Pensato per rendere più efficienti i trasferimenti di file.

Niente IA, nessuna promessa di download 10 volte più veloci e nessun tentativo di essere al centro dell'attenzione sul tuo computer.

Solo uno strumento per risolvere problemi pratici.


---

**Sito web:** [http://filecxx.com](http://filecxx.com)

**Pannello di controllo:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Screenshot

### Applicazione principale e gestione dei file

![Interfaccia principale di File Centipede](images/screenshot_software.png)

![Interfaccia principale di File Centipede](images/screenshot_software2.png)

![Interfaccia principale di File Centipede](images/screenshot_software3.png)

![Gestore di file WebDAV](images/screenshot_software_file_browser_webdav.png)

![Gestore di file SSH](images/screenshot_software_file_browser_ssh.png)

![Gestore di file FTP](images/screenshot_software_file_browser_ftp.png)

![Aggiungi una connessione remota al gestore dei file](images/screenshot_software_file_browser_add.png)

![Log del gestore di file](images/screenshot_software_file_browser_log.png)

### Aggiungi attività di download

![Aggiungi attività](images/screenshot_add_task.png)

![Aggiungi attività](images/screenshot_add_task2.png)

![Aggiungi attività](images/screenshot_add_task3.png)

![Aggiungi attività](images/screenshot_add_task4.png)

### Modifica attività di download

![Modifica attività](images/screenshot_edit_task.png)

![Modifica attività](images/screenshot_edit_task2.png)

### Finestre di conferma delle attività

![Conferma dell'attività torrent](images/screenshot_torrent_confirm.png)

![Conferma dell'attività HTTP](images/screenshot_http_confirm.png)

![Conferma dell'attività di streaming](images/screenshot_stream_confirm.png)

![Conferma dell'attività dei collegamenti](images/screenshot_links_confirm.png)

### Categorie e impostazioni

![Aggiungi categoria](images/screenshot_add_catalog.png)

![Impostazioni dell'applicazione](images/screenshot_settings.png)

![Impostazioni proxy](images/screenshot_proxy.png)

### Regole dei siti e filtri

![Regole dei siti](images/screenshot_site_rule.png)

![Regole dei siti](images/screenshot_site_rule2.png)

![Filtri](images/screenshot_filter.png)

### Altre funzionalità

![Aggiorna indirizzo di download](images/screenshot_refresh_address.png)

![Crea torrent](images/screenshot_create_torrent.png)

![Limite di velocità di download](images/screenshot_download_speed_limit.png)

![Strumento di traduzione](images/screenshot_translate.png)

![Strumento HTTP](images/screenshot_http_tool.png)

![Strumento checksum](images/screenshot_checksum_tool.png)

---

## Screenshot dell'estensione del browser

### Barra degli strumenti video

![Barra degli strumenti video](images/extension_video_bar.png)

### Pannello dei video

![Videos Panel](images/extension_videos.png)

### Pannello degli audio

![Audios Panel](images/extension_audios.png)

### Pannello dei file personalizzati

![Custom Files Panel](images/extension_popup_custom.png)

### Esploratore delle risorse: immagini

![Immagini dell'esploratore delle risorse](images/extension_res_explorer_images.png)

### Esploratore delle risorse: script

![Script dell'esploratore delle risorse](images/extension_res_explorer_scripts.png)

### Anteprima video

![Anteprima video](images/extension_preview.png)

### Raccogli video

![Raccogli video](images/extension_collector_videos.png)

### Raccogli audio

![Raccogli audio](images/extension_collector_audios.png)

### Impostazioni dell'estensione

![Impostazioni dell'estensione del browser](images/extension_settings.png)

---

## Funzionalità

L'elenco seguente evidenzia le principali funzionalità introdotte in ciascuna versione. Le capacità di base di download HTTP e HTTPS, come il supporto Gzip, i download ripristinabili e i download su più connessioni, non sono elencate separatamente.

### 1.0 — Funzionalità principali di download e utilità

- Download HTTP e HTTPS
- Download FTP e FTPS
- Collegamenti Magnet e indirizzi hash
- Download BitTorrent
- Protocolli personalizzati come Thunder, FlashGet e QQDL
- Indirizzi di download in formato JSON
- Download di flussi M3U8
- Decrittografia AES-128 per i download in streaming (la decrittografia SAMPLE-AES non è ancora supportata)
- Cookie HTTP, intestazioni delle richieste e User-Agent personalizzati
- Limiti di condivisione dei torrent
- Modifica dinamica delle impostazioni delle attività di download
- Protezione anti-leeching
- Aggiorna indirizzi di download scaduti
- Categorie di download
- Limiti di velocità di download e upload
- Schemi di indirizzi personalizzati (`filec`, `fileu`)
- Gestione dei proxy
- Filtri personalizzati
- Gestione dei tracker
- Dettagli delle attività di download
- Esporta torrent dalle attività di download
- Supporto multilingue
- Download in coda o concorrenza illimitata
- Integrazione con il browser Chrome
- Integrazione con il browser Firefox
- Cattura video e audio dalle pagine web
- Trova tutti i collegamenti Magnet in una pagina web
- Strumento di traduzione
- Strumento HTTP
- Codifica e decodifica URI
- Codifica e decodifica Base64
- Strumento di test delle espressioni regolari
- Crea torrent
- Converti torrent in collegamenti Magnet
- Converti collegamenti Magnet in file torrent
- Strumento di unione dei file
- Statistiche

### 1.6 — Download dei collegamenti web

- Scarica tutti i collegamenti da una pagina web

### 2.0 — Gestione remota dei file e integrazione della riga di comando

- Protocolli SSH e SFTP
- Integrazione della riga di comando per curl, wget, aria2 e axel
- Protocollo WebDAV
- Caricamento di file
- Caricamento di directory
- Download di directory
- Gestore di file WebDAV/WebDAVS completo
- Gestore di file FTP/FTPS completo
- Gestore di file SSH/SFTP completo
- Cache persistenti del navigatore di file

### 2.1 — Regole dei siti

- Gestione delle regole dei siti

### 2.3 — Verifica dei file

- Strumento di controllo della checksum

### 2.6 — Download remoti

- Download remoti

### 2.9 — Miglioramenti per lo streaming, i proxy e le prestazioni

- Transcodifica e riparazione dei file video TS
- Unione integrata di video e audio
- Supporto per proxy HTTPS e SOCKS5
- Test ed estrazione batch dei proxy
- Usa le impostazioni proxy di sistema
- Modalità proxy multiple: Sempre, Se disponibile, Come backup e Round robin
- Download di flussi DASH (MPD)
- Download di trasmissioni live
- Finestre di conferma delle attività di streaming
- Attività di streaming con più file
- Server di file HTTP ad alte prestazioni
- Impostazioni per mirror HTTP e CDN
- Unione automatica di video e audio
- Gloryhole
- Supporto WebTorrent

### 2.91
- Filtro IP
- Server WebDAV
- WebUI

---

## Contribuisci a migliorare le traduzioni

Se ti piace questo software, puoi contribuire a renderlo disponibile a più persone usando lo strumento di traduzione integrato per tradurlo in altre lingue.

Il tuo contributo aiuterà a rendere il software accessibile agli utenti di tutto il mondo. Ogni traduzione e miglioramento sono apprezzati.

---

## File delle lingue

- **Sito web:** `lang/website/*.lang`
- **Software:** `lang/software/*.lang`
- **Estensione del browser:** `lang/browser_extension/*.lang`

### Come tradurre il sito web

![Come tradurre il sito web](images/document/how_to_translate_this_website.png)

---

## Licenze e politica sul codice sorgente

### 1. Disponibilità sulle piattaforme e licenze

Questo software è gratuito su Linux e FreeBSD.

Su Windows, macOS e altre piattaforme, il software viene distribuito a pagamento.

### 2. Modelli del sito web e localizzazione

L'intero sito web è realizzato con modelli statici, situati nella directory `tpl`.

Puoi usare lo strumento di traduzione integrato per generare una versione completa multilingue del sito web.

### 3. Ambito e limiti dell'open source

Il frontend è open source e include il codice sorgente SML usato per implementare l'interfaccia utente, insieme al relativo codice sorgente C++. Il backend rimane closed source.

Il codice sorgente frontend reso pubblico è principalmente inteso come riferimento per la progettazione e l'implementazione del software. Non può essere usato da solo per costruire l'applicazione completa.

Questo progetto dipende da librerie C++ sottostanti con licenza commerciale, incluso l'interprete SML e altre librerie principali. Questi componenti non sono forniti come software gratuito orientato alla comunità. Di conseguenza, il solo codice sorgente pubblico non è sufficiente per costruire l'applicazione completa.

### 4. Richieste di codice sorgente aggiuntivo

Se stai sviluppando un progetto da zero e hai realmente bisogno di codice sorgente aggiuntivo come riferimento tecnico o base per la tua implementazione, lo sviluppatore può fornire gratuitamente il codice pertinente, a seconda delle circostanze e entro limiti ragionevoli, per offrire assistenza.

Tuttavia, il codice sorgente aggiuntivo non verrà fornito gratuitamente quando lo scopo principale è semplicemente modificare le note sul copyright e ripacchettare il codice come nuovo progetto, oppure assemblare e mescolare codice sorgente esistente in un progetto presentato pubblicamente come opera propria per ottenere riconoscimento personale.

### 5. Limiti della licenza

Questa dichiarazione chiarisce il modello di distribuzione del progetto, l'ambito del codice sorgente pubblicamente disponibile e i principi che disciplinano l'assistenza relativa a codice sorgente aggiuntivo.

Le autorizzazioni e restrizioni effettive applicabili ai componenti open source restano subordinate alle rispettive licenze e a qualsiasi autorizzazione scritta esplicita fornita dallo sviluppatore.

---


## Librerie open source di terze parti

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
