[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Visão geral do projeto](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Ícone do File Centipede" />
</a>

---

# File Centipede

Um gerenciador de downloads de uso geral, gerenciador de arquivos de rede e servidor de arquivos.

Focado em tornar as transferências de arquivos mais eficientes.

Sem IA, sem afirmações de downloads 10 vezes mais rápidos e sem tentar ser o centro das atenções no seu computador.

Apenas uma ferramenta para resolver problemas práticos.


---

**Site:** [http://filecxx.com](http://filecxx.com)

**Painel:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Capturas de tela

### Aplicativo principal e gerenciador de arquivos

![Interface principal do File Centipede](images/screenshot_software.png)

![Interface principal do File Centipede](images/screenshot_software2.png)

![Interface principal do File Centipede](images/screenshot_software3.png)

![Gerenciador de arquivos WebDAV](images/screenshot_software_file_browser_webdav.png)

![Gerenciador de arquivos SSH](images/screenshot_software_file_browser_ssh.png)

![Gerenciador de arquivos FTP](images/screenshot_software_file_browser_ftp.png)

![Adicionar conexão remota ao gerenciador de arquivos](images/screenshot_software_file_browser_add.png)

![Logs do gerenciador de arquivos](images/screenshot_software_file_browser_log.png)

### Adicionar tarefa de download

![Adicionar tarefa](images/screenshot_add_task.png)

![Adicionar tarefa](images/screenshot_add_task2.png)

![Adicionar tarefa](images/screenshot_add_task3.png)

![Adicionar tarefa](images/screenshot_add_task4.png)

### Editar tarefa de download

![Editar tarefa](images/screenshot_edit_task.png)

![Editar tarefa](images/screenshot_edit_task2.png)

### Diálogos de confirmação de tarefas

![Confirmação da tarefa Torrent](images/screenshot_torrent_confirm.png)

![Confirmação da tarefa HTTP](images/screenshot_http_confirm.png)

![Confirmação da tarefa de stream](images/screenshot_stream_confirm.png)

![Confirmação da tarefa de link](images/screenshot_links_confirm.png)

### Categorias e configurações

![Adicionar categoria](images/screenshot_add_catalog.png)

![Configurações do aplicativo](images/screenshot_settings.png)

![Configurações de proxy](images/screenshot_proxy.png)

### Regras e filtros de sites

![Regras de sites](images/screenshot_site_rule.png)

![Regras de sites](images/screenshot_site_rule2.png)

![Filtros](images/screenshot_filter.png)

### Outros recursos

![Atualizar endereço de download](images/screenshot_refresh_address.png)

![Criar Torrent](images/screenshot_create_torrent.png)

![Limite de velocidade de download](images/screenshot_download_speed_limit.png)

![Ferramenta de tradução](images/screenshot_translate.png)

![Ferramenta HTTP](images/screenshot_http_tool.png)

![Ferramenta de checksum](images/screenshot_checksum_tool.png)

---

## Capturas de tela da extensão do navegador

### Barra de ferramentas de vídeo

![Barra de ferramentas de vídeo](images/extension_video_bar.png)

### Painel de vídeos

![Painel de vídeos](images/extension_videos.png)

### Painel de áudio

![Painel de áudio](images/extension_audios.png)

### Painel de arquivos personalizados

![Painel de arquivos personalizados](images/extension_popup_custom.png)

### Explorador de recursos: imagens

![Imagens do explorador de recursos](images/extension_res_explorer_images.png)

### Explorador de recursos: scripts

![Scripts do explorador de recursos](images/extension_res_explorer_scripts.png)

### Prévia de vídeo

![Prévia do vídeo](images/extension_preview.png)

### Coletor de vídeos

![Coletor de vídeos](images/extension_collector_videos.png)

### Coletor de áudio

![Coletor de áudio](images/extension_collector_audios.png)

### Configurações da extensão

![Configurações da extensão do navegador](images/extension_settings.png)

---

## Recursos

A lista a seguir destaca os principais recursos introduzidos em cada versão. Recursos básicos de download por HTTP e HTTPS, como suporte a Gzip, retomada de downloads e downloads com várias conexões, não são listados separadamente.

### 1.0 — Recursos principais de download e utilitários

- Downloads por HTTP e HTTPS
- Downloads por FTP e FTPS
- Links Magnet e endereços hash
- Downloads por BitTorrent
- Protocolos personalizados como Thunder, FlashGet e QQDL
- Endereços de download em formato JSON
- Downloads de streams M3U8
- Descriptografia AES-128 para streams (SAMPLE-AES ainda não é suportado)
- Cookies HTTP, cabeçalhos de requisição e User-Agent personalizados
- Limites de compartilhamento de torrents
- Modificação dinâmica das configurações da tarefa de download
- Proteção contra download indesejado
- Atualizar endereços de download expirados
- Categorias de download
- Limites de velocidade de download e upload
- Esquemas de endereço personalizados (`filec`, `fileu`)
- Gerenciamento de proxies
- Filtros personalizados
- Gerenciamento de trackers
- Detalhes da tarefa de download
- Exportar torrents das tarefas de download
- Suporte multilíngue
- Downloads em fila ou concorrência ilimitada
- Integração com o navegador Chrome
- Integração com o navegador Firefox
- Capturar vídeos e áudio de páginas da web
- Encontrar todos os links Magnet em uma página da web
- Ferramenta de tradução
- Ferramenta HTTP
- Codificação e decodificação de URI
- Codificação e decodificação Base64
- Ferramenta de teste de expressões regulares
- Criar torrents
- Converter torrents em links Magnet
- Converter links Magnet em arquivos torrent
- Ferramenta de mesclagem de arquivos
- Estatísticas

### 1.6 — Downloads de links da web

- Baixar todos os links de uma página da web

### 2.0 — Gerenciamento remoto de arquivos e integração com linha de comando

- Protocolos SSH e SFTP
- Integração de linha de comando com curl, wget, aria2 e axel
- Protocolo WebDAV
- Uploads de arquivos
- Uploads de diretórios
- Downloads de diretórios
- Gerenciador de arquivos WebDAV/WebDAVS completo
- Gerenciador de arquivos FTP/FTPS completo
- Gerenciador de arquivos SSH/SFTP completo
- Caches persistentes do navegador de arquivos

### 2.1 — Regras de sites

- Gerenciamento de regras de sites

### 2.3 — Verificação de arquivos

- Ferramenta de checksum

### 2.6 — Downloads remotos

- Downloads remotos

### 2.9 — Streaming, proxy e melhorias de desempenho

- Transcodificação e reparo de arquivos de vídeo TS
- Mesclagem integrada de vídeo e áudio
- Suporte a proxy HTTPS e SOCKS5
- Teste e extração de proxies em lote
- Usar configurações de proxy do sistema
- Diversos modos de proxy: Sempre, Se disponível, Como backup e Round robin
- Downloads de streams DASH (MPD)
- Downloads de streams ao vivo
- Diálogos de confirmação de tarefas de stream
- Tarefas de stream com vários arquivos
- Servidor de arquivos HTTP de alto desempenho
- Espelhos HTTP e configurações de CDN
- Mesclagem automática de vídeo e áudio
- Gloryhole
- Suporte a WebTorrent

### 2.91
- Filtro de IP
- Servidor WebDAV
- WebUI

---

## Ajude a melhorar as traduções

Se você gosta deste software, pode ajudar a torná-lo disponível para mais pessoas usando a ferramenta de tradução integrada para traduzir o programa para outros idiomas.

Sua contribuição ajudará a tornar o software acessível a usuários de todo o mundo. Toda tradução e melhoria é apreciada.

---

## Arquivos de idioma

- **Site:** `lang/website/*.lang`
- **Software:** `lang/software/*.lang`
- **Extensão do navegador:** `lang/browser_extension/*.lang`

### Como traduzir o site

![Como traduzir o site](images/document/how_to_translate_this_website.png)

---

## Política de licenciamento e código-fonte

### 1. Disponibilidade por plataforma e licenciamento

Este software é gratuito para uso no Linux e no FreeBSD.

No Windows, macOS e outras plataformas, o software é distribuído como software pago.

### 2. Modelos do site e localização

Todo o site é construído com modelos estáticos, que estão localizados no diretório `tpl`.

Você pode usar a ferramenta de tradução integrada para gerar uma versão multilíngue completa do site.

### 3. Escopo e limitações do código aberto

O frontend é de código aberto e inclui o código-fonte SML usado para implementar a interface, juntamente com o código-fonte C++ associado. O backend permanece fechado.

O código-fonte público do frontend destina-se principalmente a servir como referência para o projeto e a implementação do software. Ele não pode ser usado isoladamente para construir o aplicativo completo.

Este projeto depende de bibliotecas C++ subjacentes licenciadas comercialmente, incluindo o interpretador SML e outras bibliotecas essenciais. Esses componentes não são fornecidos como software gratuito voltado à comunidade. Portanto, o código-fonte publicamente disponível não é suficiente por si só para construir o aplicativo completo.

### 4. Solicitações de código-fonte adicional

Se você estiver desenvolvendo um projeto do zero e realmente precisar de código-fonte adicional como referência técnica ou fundamento da sua implementação, o desenvolvedor poderá fornecer gratuitamente o código relevante, dependendo das circunstâncias e dentro de um âmbito razoável, como forma de ajudar.

Entretanto, não será fornecido código-fonte adicional gratuitamente quando o objetivo principal for apenas modificar avisos de direitos autorais e reempacotar o código como um novo projeto, ou reunir e misturar código-fonte existente em um projeto que seja divulgado publicamente como trabalho próprio para obter reconhecimento pessoal.

### 5. Limites de licenciamento

Esta declaração esclarece o modelo de distribuição do projeto, o alcance do código-fonte publicamente disponível e os princípios que regem a assistência adicional com código-fonte.

As permissões e restrições efetivamente aplicáveis aos componentes de código aberto continuam sujeitas às respectivas licenças e a qualquer autorização escrita explícita fornecida pelo desenvolvedor.

---


## Bibliotecas de código aberto de terceiros

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
