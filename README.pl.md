[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

**Języki:** [English](./README.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Przegląd projektu](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Ikona File Centipede" />
</a>

---

# File Centipede

Uniwersalny menedżer pobierania, sieciowy menedżer plików i serwer plików.

Skupiony na zwiększeniu efektywności transferów plików.

Bez AI, bez zapewnień o dziesięciokrotnie szybszych pobieraniach i bez prób skupiania uwagi na tym programie.

Po prostu narzędzie do rozwiązania praktycznych problemów.


---

**Strona internetowa:** [http://filecxx.com](http://filecxx.com)

**Panel sterowania:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Zrzuty ekranu

### Główna aplikacja i menedżer plików

![Główny interfejs File Centipede](images/screenshot_software.png)

![Główny interfejs File Centipede](images/screenshot_software2.png)

![Główny interfejs File Centipede](images/screenshot_software3.png)

![Menedżer plików WebDAV](images/screenshot_software_file_browser_webdav.png)

![Menedżer plików SSH](images/screenshot_software_file_browser_ssh.png)

![Menedżer plików FTP](images/screenshot_software_file_browser_ftp.png)

![Dodaj zdalne połączenie menedżera plików](images/screenshot_software_file_browser_add.png)

![Dzienniki menedżera plików](images/screenshot_software_file_browser_log.png)

### Dodawanie zadania pobierania

![Dodaj zadanie](images/screenshot_add_task.png)

![Dodaj zadanie](images/screenshot_add_task2.png)

![Dodaj zadanie](images/screenshot_add_task3.png)

![Dodaj zadanie](images/screenshot_add_task4.png)

### Edytowanie zadania pobierania

![Edytuj zadanie](images/screenshot_edit_task.png)

![Edytuj zadanie](images/screenshot_edit_task2.png)

### Okna potwierdzania zadań

![Potwierdzenie zadania torrent](images/screenshot_torrent_confirm.png)

![Potwierdzenie zadania HTTP](images/screenshot_http_confirm.png)

![Potwierdzenie zadania strumieniowania](images/screenshot_stream_confirm.png)

![Potwierdzenie zadania linków](images/screenshot_links_confirm.png)

### Kategorie i ustawienia

![Dodaj kategorię](images/screenshot_add_catalog.png)

![Ustawienia aplikacji](images/screenshot_settings.png)

![Ustawienia proxy](images/screenshot_proxy.png)

### Reguły witryn i filtry

![Reguły witryn](images/screenshot_site_rule.png)

![Reguły witryn](images/screenshot_site_rule2.png)

![Filtry](images/screenshot_filter.png)

### Inne funkcje

![Odśwież adres pobierania](images/screenshot_refresh_address.png)

![Utwórz torrent](images/screenshot_create_torrent.png)

![Limit prędkości pobierania](images/screenshot_download_speed_limit.png)

![Narzędzie tłumaczeniowe](images/screenshot_translate.png)

![Narzędzie HTTP](images/screenshot_http_tool.png)

![Narzędzie sumy kontrolnej](images/screenshot_checksum_tool.png)

---

## Zrzuty ekranu rozszerzenia przeglądarki

### Pasek narzędzi wideo

![Pasek narzędzi wideo](images/extension_video_bar.png)

### Panel filmów

![Videos Panel](images/extension_videos.png)

### Panel nagrań audio

![Audios Panel](images/extension_audios.png)

### Panel plików niestandardowych

![Custom Files Panel](images/extension_popup_custom.png)

### Eksplorator zasobów: obrazy

![Obrazy eksploratora zasobów](images/extension_res_explorer_images.png)

### Eksplorator zasobów: skrypty

![Skrypty eksploratora zasobów](images/extension_res_explorer_scripts.png)

### Podgląd wideo

![Podgląd wideo](images/extension_preview.png)

### Zbieranie filmów

![Zbieranie filmów](images/extension_collector_videos.png)

### Zbieranie nagrań audio

![Zbieranie nagrań audio](images/extension_collector_audios.png)

### Ustawienia rozszerzenia

![Ustawienia rozszerzenia przeglądarki](images/extension_settings.png)

---

## Funkcje

Poniższa lista przedstawia najważniejsze funkcje wprowadzane w poszczególnych wersjach. Podstawowe możliwości pobierania HTTP i HTTPS, takie jak obsługa Gzip, pobieranie wznowione i pobieranie wielopołączeniowe, nie są wymienione osobno.

### 1.0 — Podstawowe funkcje pobierania i narzędzia

- Pobieranie przez HTTP i HTTPS
- Pobieranie przez FTP i FTPS
- Linki Magnet i adresy hash
- Pobieranie przez BitTorrent
- Niestandardowe protokoły, takie jak Thunder, FlashGet i QQDL
- Adresy pobierania w formacie JSON
- Pobieranie strumieni M3U8
- Odszyfrowanie AES-128 dla pobierania strumieni (odszyfrowanie SAMPLE-AES nie jest jeszcze obsługiwane)
- Niestandardowe ciasteczka HTTP, nagłówki żądań i User-Agent
- Limity wysyłania torrentów
- Dynamiczna zmiana ustawień zadań pobierania
- Ochrona przed leechingiem
- Odświeżanie wygasłych adresów pobierania
- Kategorie pobierania
- Limity prędkości pobierania i wysyłania
- Niestandardowe schematy adresów (`filec`, `fileu`)
- Zarządzanie proxy
- Filtry niestandardowe
- Zarządzanie trackerami
- Szczegóły zadań pobierania
- Eksportowanie torrentów z zadań pobierania
- Obsługa wielu języków
- Pobieranie kolejkowe lub nieograniczona współbieżność
- Integracja z przeglądarką Chrome
- Integracja z przeglądarką Firefox
- Pobieranie filmów i nagrań audio ze stron
- Znajdowanie wszystkich linków Magnet na stronie
- Narzędzie tłumaczeniowe
- Narzędzie HTTP
- Kodowanie i dekodowanie URI
- Kodowanie i dekodowanie Base64
- Narzędzie testowania wyrażenia regularne
- Tworzenie torrentów
- Konwersja torrentów na linki Magnet
- Konwersja linków Magnet na pliki torrent
- Narzędzie scalania plików
- Statystyki

### 1.6 — Pobieranie linków ze stron

- Pobieranie wszystkich linków ze strony

### 2.0 — Zdalne zarządzanie plikami i integracja z wierszem poleceń

- Protokoły SSH i SFTP
- Integracja z wierszem poleceń dla curl, wget, aria2 i axel
- Protokół WebDAV
- Wysyłanie plików
- Wysyłanie katalogów
- Pobieranie katalogów
- Pełnowartościowy menedżer plików WebDAV/WebDAVS
- Pełnowartościowy menedżer plików FTP/FTPS
- Pełnowartościowy menedżer plików SSH/SFTP
- Trwałe pamięci podręczne przeglądarki plików

### 2.1 — Reguły witryn

- Zarządzanie regułami witryn

### 2.3 — Weryfikacja plików

- Narzędzie sum kontrolnych

### 2.6 — Pobierania zdalne

- Pobierania zdalne

### 2.9 — Ulepszenia strumieniowania, proxy i wydajności

- Transkodowanie i naprawa plików wideo TS
- Wbudowane scalanie wideo i audio
- Obsługa proxy HTTPS i SOCKS5
- Grupowe testowanie i pobieranie proxy
- Używanie ustawień proxy systemu
- Wiele trybów proxy: Zawsze, Jeśli dostępny, Kopia zapasowa i Round robin
- Pobieranie strumieni DASH (MPD)
- Pobieranie transmisji na żywo
- Okna potwierdzania zadań strumieniowania
- Zadania strumieniowania obejmujące wiele plików
- Wydajny serwer plików HTTP
- Lustra HTTP i ustawienia CDN
- Automatyczne scalanie wideo i audio
- Gloryhole
- Obsługa WebTorrent

### 2.91
- Filtr IP
- Serwer WebDAV
- WebUI

---

## Pomóż ulepszyć tłumaczenia

Jeśli podoba Ci się to oprogramowanie, możesz pomóc udostępnić je większej liczbie osób, używając wbudowanego narzędzia tłumaczeniowego.

Twój wkład pomoże udostępnić oprogramowanie użytkownikom na całym świecie. Każde tłumaczenie i ulepszenie jest mile widziane.

---

## Pliki językowe

- **Strona internetowa:** `lang/website/*.lang`
- **Oprogramowanie:** `lang/software/*.lang`
- **Rozszerzenie przeglądarki:** `lang/browser_extension/*.lang`

### Jak przetłumaczyć stronę internetową

![Jak przetłumaczyć stronę internetową](images/document/how_to_translate_this_website.png)

---

## Licencjonowanie i zasady dotyczące kodu źródłowego

### 1. Dostępność na platformach i licencjonowanie

To oprogramowanie jest darmowe w systemach Linux i FreeBSD.

W systemach Windows, macOS i na innych platformach oprogramowanie jest dystrybuowane jako płatne.

### 2. Szablony strony i lokalizacja

Cała witryna jest zbudowana przy użyciu statycznych szablonów znajdujących się w katalogu `tpl`.

Możesz użyć wbudowanego narzędzia tłumaczeniowego, aby wygenerować pełną wielojęzyczną wersję witryny.

### 3. Zakres i ograniczenia open source

Frontend jest oprogramowaniem open source i obejmuje kod źródłowy SML używany do implementacji interfejsu użytkownika oraz związany z nim kod źródłowy C++. Backend pozostaje oprogramowaniem zamkniętym.

Publicznie dostępny kod źródłowy frontendu ma przede wszystkim służyć jako odniesienie do projektowania i implementacji oprogramowania. Sam nie wystarczy do zbudowania kompletnej aplikacji.

Ten projekt korzysta z bazowych bibliotek C++ objętych licencją komercyjną, w tym interpretera SML i innych bibliotek podstawowych. Te komponenty nie są udostępniane jako darmowe oprogramowanie skierowane do społeczności. W rezultacie sam publicznie dostępny kod źródłowy nie wystarcza do zbudowania kompletnej aplikacji.

### 4. Prośby o dodatkowy kod źródłowy

Jeśli tworzysz projekt od podstaw i naprawdę potrzebujesz dodatkowego kodu źródłowego jako odniesienia technicznego lub podstawy implementacji, deweloper może, w zależności od okoliczności i w rozsądnym zakresie, udostępnić odpowiedni kod źródłowy bezpłatnie.

Dodatkowy kod źródłowy nie zostanie jednak udostępniony bezpłatnie, gdy głównym celem jest jedynie zmiana informacji o prawach autorskich i przedstawienie kodu jako nowego projektu albo połączenie istniejącego kodu źródłowego w projekt, który następnie zostaje publicznie przedstawiony jako własna praca dla osobistego uznania.

### 5. Granice licencji

Niniejsze oświadczenie wyjaśnia model dystrybucji projektu, zakres publicznie dostępnego kodu źródłowego oraz zasady udzielania pomocy dotyczącej dodatkowego kodu źródłowego.

Rzeczywiste uprawnienia i ograniczenia dotyczące komponentów open source nadal podlegają ich odpowiednim licencjom oraz wszelkim wyraźnym pisemnym autoryzacjom udzielonym przez dewelopera.

---


## Zewnętrzne biblioteki open source

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
