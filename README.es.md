[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

**Idiomas:** [English](./README.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Descripción general del proyecto](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Icono de File Centipede" />
</a>

---

# File Centipede

Un gestor de descargas de uso general, gestor de archivos de red y servidor de archivos.

Diseñado para hacer que las transferencias de archivos sean más eficientes.

Sin IA, sin afirmaciones de descargas 10 veces más rápidas y sin intentar ser el centro de atención en tu ordenador.

Solo una herramienta para resolver problemas prácticos.


---

**Sitio web:** [http://filecxx.com](http://filecxx.com)

**Panel de control:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Capturas de pantalla

### Aplicación principal y gestor de archivos

![Interfaz principal de File Centipede](images/screenshot_software.png)

![Interfaz principal de File Centipede](images/screenshot_software2.png)

![Interfaz principal de File Centipede](images/screenshot_software3.png)

![Gestor de archivos WebDAV](images/screenshot_software_file_browser_webdav.png)

![Gestor de archivos SSH](images/screenshot_software_file_browser_ssh.png)

![Gestor de archivos FTP](images/screenshot_software_file_browser_ftp.png)

![Añadir conexión remota al gestor de archivos](images/screenshot_software_file_browser_add.png)

![Registros del gestor de archivos](images/screenshot_software_file_browser_log.png)

### Añadir tarea de descarga

![Añadir tarea](images/screenshot_add_task.png)

![Añadir tarea](images/screenshot_add_task2.png)

![Añadir tarea](images/screenshot_add_task3.png)

![Añadir tarea](images/screenshot_add_task4.png)

### Editar tarea de descarga

![Editar tarea](images/screenshot_edit_task.png)

![Editar tarea](images/screenshot_edit_task2.png)

### Diálogos de confirmación de tareas

![Confirmación de tarea torrent](images/screenshot_torrent_confirm.png)

![Confirmación de tarea HTTP](images/screenshot_http_confirm.png)

![Confirmación de tarea de transmisión](images/screenshot_stream_confirm.png)

![Confirmación de tarea de enlaces](images/screenshot_links_confirm.png)

### Categorías y ajustes

![Añadir categoría](images/screenshot_add_catalog.png)

![Ajustes de la aplicación](images/screenshot_settings.png)

![Ajustes de proxy](images/screenshot_proxy.png)

### Reglas de sitios y filtros

![Reglas de sitios](images/screenshot_site_rule.png)

![Reglas de sitios](images/screenshot_site_rule2.png)

![Filtros](images/screenshot_filter.png)

### Otras funciones

![Actualizar dirección de descarga](images/screenshot_refresh_address.png)

![Crear torrent](images/screenshot_create_torrent.png)

![Límite de velocidad de descarga](images/screenshot_download_speed_limit.png)

![Herramienta de traducción](images/screenshot_translate.png)

![Herramienta HTTP](images/screenshot_http_tool.png)

![Herramienta de suma de comprobación](images/screenshot_checksum_tool.png)

---

## Capturas de pantalla de la extensión del navegador

### Barra de herramientas de vídeo

![Barra de herramientas de vídeo](images/extension_video_bar.png)

### Panel de vídeos

![Videos Panel](images/extension_videos.png)

### Panel de audios

![Audios Panel](images/extension_audios.png)

### Panel de archivos personalizados

![Custom Files Panel](images/extension_popup_custom.png)

### Explorador de recursos: imágenes

![Imágenes del explorador de recursos](images/extension_res_explorer_images.png)

### Explorador de recursos: scripts

![Scripts del explorador de recursos](images/extension_res_explorer_scripts.png)

### Vista previa de vídeo

![Vista previa de vídeo](images/extension_preview.png)

### Recolector de vídeos

![Recolector de vídeos](images/extension_collector_videos.png)

### Recolector de audios

![Recolector de audios](images/extension_collector_audios.png)

### Ajustes de la extensión

![Ajustes de la extensión del navegador](images/extension_settings.png)

---

## Funciones

La siguiente lista destaca las principales funciones incorporadas en cada versión. Las capacidades básicas de descarga HTTP y HTTPS, como la compatibilidad con Gzip, las descargas reanudables y las descargas multiconexión, no se indican por separado.

### 1.0 — Funciones principales de descarga y utilidades

- Descargas HTTP y HTTPS
- Descargas FTP y FTPS
- Enlaces Magnet y direcciones hash
- Descargas BitTorrent
- Protocolos personalizados como Thunder, FlashGet y QQDL
- Direcciones de descarga con formato JSON
- Descargas de transmisiones M3U8
- Descifrado AES-128 para descargas de transmisiones (el descifrado SAMPLE-AES aún no es compatible)
- Cookies HTTP, encabezados de solicitud y User-Agent personalizados
- Límites de compartición de torrents
- Modificación dinámica de la configuración de tareas de descarga
- Protección antileech
- Actualizar direcciones de descarga caducadas
- Categorías de descarga
- Límites de velocidad de descarga y subida
- Esquemas de dirección personalizados (`filec`, `fileu`)
- Gestión de proxies
- Filtros personalizados
- Gestión de trackers
- Detalles de las tareas de descarga
- Exportar torrents desde las tareas de descarga
- Compatibilidad con varios idiomas
- Descargas en cola o concurrencia ilimitada
- Integración con el navegador Chrome
- Integración con el navegador Firefox
- Capturar vídeos y audios de páginas web
- Encontrar todos los enlaces Magnet de una página web
- Herramienta de traducción
- Herramienta HTTP
- Codificación y decodificación URI
- Codificación y decodificación Base64
- Herramienta de prueba de expresiones regulares
- Crear torrents
- Convertir torrents en enlaces Magnet
- Convertir enlaces Magnet en archivos torrent
- Herramienta de unión de archivos
- Estadísticas

### 1.6 — Descargas de enlaces web

- Descargar todos los enlaces de una página web

### 2.0 — Gestión remota de archivos e integración con línea de comandos

- Protocolos SSH y SFTP
- Integración de línea de comandos para curl, wget, aria2 y axel
- Protocolo WebDAV
- Subida de archivos
- Subida de directorios
- Descarga de directorios
- Gestor de archivos WebDAV/WebDAVS completo
- Gestor de archivos FTP/FTPS completo
- Gestor de archivos SSH/SFTP completo
- Cachés persistentes del explorador de archivos

### 2.1 — Reglas de sitios

- Gestión de reglas de sitios

### 2.3 — Verificación de archivos

- Herramienta de suma de comprobación

### 2.6 — Descargas remotas

- Descargas remotas

### 2.9 — Mejoras de streaming, proxy y rendimiento

- Transcodificación y reparación de archivos de vídeo TS
- Unión integrada de vídeo y audio
- Compatibilidad con proxy HTTPS y SOCKS5
- Prueba y extracción masiva de proxies
- Usar la configuración de proxy del sistema
- Varios modos de proxy: Siempre, Si está disponible, Como respaldo y Round robin
- Descargas de transmisiones DASH (MPD)
- Descargas de transmisiones en directo
- Diálogos de confirmación de tareas de transmisión
- Tareas de transmisión con varios archivos
- Servidor de archivos HTTP de alto rendimiento
- Ajustes de réplicas HTTP y CDN
- Unión automática de vídeo y audio
- Gloryhole
- Compatibilidad con WebTorrent

### 2.91
- Filtro IP
- Servidor WebDAV
- WebUI

---

## Ayuda a mejorar las traducciones

Si te gusta este software, puedes ayudar a hacerlo accesible a más personas utilizando la herramienta de traducción integrada.

Tu contribución ayudará a que el software sea accesible para usuarios de todo el mundo. Se agradece cualquier traducción y mejora.

---

## Archivos de idioma

- **Sitio web:** `lang/website/*.lang`
- **Software:** `lang/software/*.lang`
- **Extensión del navegador:** `lang/browser_extension/*.lang`

### Cómo traducir el sitio web

![Cómo traducir el sitio web](images/document/how_to_translate_this_website.png)

---

## Licencia y política sobre el código fuente

### 1. Disponibilidad en plataformas y licencia

Este software es gratuito en Linux y FreeBSD.

En Windows, macOS y otras plataformas, el software se distribuye como software de pago.

### 2. Plantillas del sitio web y localización

Todo el sitio web se construye con plantillas estáticas, ubicadas en el directorio `tpl`.

Puedes utilizar la herramienta de traducción integrada para generar una versión multilingüe completa del sitio web.

### 3. Alcance y limitaciones del código abierto

El frontend es de código abierto e incluye el código fuente SML utilizado para implementar la interfaz de usuario, junto con el código fuente C++ asociado. El backend sigue siendo de código cerrado.

El código fuente público del frontend está destinado principalmente a servir como referencia para el diseño y la implementación del software. No puede utilizarse por sí solo para construir la aplicación completa.

Este proyecto depende de bibliotecas C++ subyacentes con licencia comercial, incluido el intérprete SML y otras bibliotecas principales. Estos componentes no se ofrecen como software gratuito orientado a la comunidad. Por ello, el código fuente disponible públicamente por sí solo no basta para construir la aplicación completa.

### 4. Solicitudes de código fuente adicional

Si estás desarrollando un proyecto desde cero y realmente necesitas código fuente adicional como referencia técnica o base para tu implementación, el desarrollador puede proporcionar el código relevante sin coste, según las circunstancias y dentro de un alcance razonable, como ayuda.

Sin embargo, no se proporcionará código fuente adicional de forma gratuita cuando el propósito principal sea simplemente modificar los avisos de copyright y reempaquetar el código como un proyecto nuevo, o ensamblar y mezclar código fuente existente en un proyecto que luego se presenta públicamente como propio para obtener reconocimiento personal.

### 5. Límites de la licencia

Esta declaración aclara el modelo de distribución del proyecto, el alcance de su código fuente disponible públicamente y los principios que regulan la asistencia con código fuente adicional.

Los permisos y las restricciones reales aplicables a los componentes de código abierto siguen sujetos a sus respectivas licencias y a cualquier autorización escrita explícita proporcionada por el desarrollador.

---


## Bibliotecas de código abierto de terceros

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
