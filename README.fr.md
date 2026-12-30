[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![Vue d’ensemble du projet](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="Icône de File Centipede" />
</a>

---

# File Centipede

Gestionnaire de téléchargements polyvalent, gestionnaire de fichiers réseau et serveur de fichiers.

Conçu pour rendre les transferts de fichiers plus efficaces.

Sans IA, sans prétention de téléchargements dix fois plus rapides et sans chercher à devenir le centre d’attention sur votre ordinateur.

Simplement un outil destiné à résoudre des problèmes pratiques.


---

**Site web :** [http://filecxx.com](http://filecxx.com)

**Tableau de bord :** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## Captures d’écran

### Application principale et gestionnaire de fichiers

![Interface principale de File Centipede](images/screenshot_software.png)

![Interface principale de File Centipede](images/screenshot_software2.png)

![Interface principale de File Centipede](images/screenshot_software3.png)

![Gestionnaire de fichiers WebDAV](images/screenshot_software_file_browser_webdav.png)

![Gestionnaire de fichiers SSH](images/screenshot_software_file_browser_ssh.png)

![Gestionnaire de fichiers FTP](images/screenshot_software_file_browser_ftp.png)

![Ajouter une connexion au gestionnaire de fichiers distant](images/screenshot_software_file_browser_add.png)

![Journaux du gestionnaire de fichiers](images/screenshot_software_file_browser_log.png)

### Ajouter une tâche de téléchargement

![Ajouter une tâche](images/screenshot_add_task.png)

![Ajouter une tâche](images/screenshot_add_task2.png)

![Ajouter une tâche](images/screenshot_add_task3.png)

![Ajouter une tâche](images/screenshot_add_task4.png)

### Modifier une tâche de téléchargement

![Modifier une tâche](images/screenshot_edit_task.png)

![Modifier une tâche](images/screenshot_edit_task2.png)

### Boîtes de dialogue de confirmation des tâches

![Confirmation de tâche Torrent](images/screenshot_torrent_confirm.png)

![Confirmation de tâche HTTP](images/screenshot_http_confirm.png)

![Confirmation de tâche de flux](images/screenshot_stream_confirm.png)

![Confirmation de tâche de lien](images/screenshot_links_confirm.png)

### Catégories et paramètres

![Ajouter une catégorie](images/screenshot_add_catalog.png)

![Paramètres de l’application](images/screenshot_settings.png)

![Paramètres du proxy](images/screenshot_proxy.png)

### Règles de site et filtres

![Règles de site](images/screenshot_site_rule.png)

![Règles de site](images/screenshot_site_rule2.png)

![Filtres](images/screenshot_filter.png)

### Autres fonctionnalités

![Actualiser l’adresse de téléchargement](images/screenshot_refresh_address.png)

![Créer un Torrent](images/screenshot_create_torrent.png)

![Limite de vitesse de téléchargement](images/screenshot_download_speed_limit.png)

![Outil de traduction](images/screenshot_translate.png)

![Outil HTTP](images/screenshot_http_tool.png)

![Outil de somme de contrôle](images/screenshot_checksum_tool.png)

---

## Captures d’écran de l’extension du navigateur

### Barre d’outils vidéo

![Barre d’outils vidéo](images/extension_video_bar.png)

### Panneau des vidéos

![Panneau des vidéos](images/extension_videos.png)

### Panneau des fichiers audio

![Panneau des fichiers audio](images/extension_audios.png)

### Panneau des fichiers personnalisés

![Panneau des fichiers personnalisés](images/extension_popup_custom.png)

### Explorateur de ressources : images

![Images de l’explorateur de ressources](images/extension_res_explorer_images.png)

### Explorateur de ressources : scripts

![Scripts de l’explorateur de ressources](images/extension_res_explorer_scripts.png)

### Aperçu vidéo

![Aperçu vidéo](images/extension_preview.png)

### Collecteur de vidéos

![Collecteur de vidéos](images/extension_collector_videos.png)

### Collecteur de fichiers audio

![Collecteur de fichiers audio](images/extension_collector_audios.png)

### Paramètres de l’extension

![Paramètres de l’extension du navigateur](images/extension_settings.png)

---

## Fonctionnalités

La liste suivante présente les principales fonctionnalités ajoutées dans chaque version. Les capacités de téléchargement HTTP et HTTPS de base, telles que la prise en charge de Gzip, la reprise des téléchargements et les téléchargements multiconnexion, ne sont pas recensées séparément.

### 1.0 — Fonctionnalités principales de téléchargement et utilitaires

- Téléchargements HTTP et HTTPS
- Téléchargements FTP et FTPS
- Liens Magnet et adresses de hachage
- Téléchargements BitTorrent
- Protocoles personnalisés tels que Thunder, FlashGet et QQDL
- Adresses de téléchargement au format JSON
- Téléchargements de flux M3U8
- Déchiffrement AES-128 pour les téléchargements de flux (SAMPLE-AES non pris en charge pour le moment)
- Cookies HTTP, en-têtes de requête et User-Agent personnalisés
- Limites de partage des torrents
- Modification dynamique des paramètres des tâches de téléchargement
- Protection contre le leeching
- Actualiser les adresses de téléchargement expirées
- Catégories de téléchargement
- Limites de vitesse de téléchargement et d’envoi
- Schémas d’adresses personnalisés (`filec`, `fileu`)
- Gestion des proxys
- Filtres personnalisés
- Gestion des trackers
- Détails des tâches de téléchargement
- Exporter des torrents depuis les tâches de téléchargement
- Prise en charge multilingue
- Téléchargements en file d’attente ou concurrence illimitée
- Intégration au navigateur Chrome
- Intégration au navigateur Firefox
- Capturer les vidéos et l’audio des pages web
- Trouver tous les liens Magnet d’une page web
- Outil de traduction
- Outil HTTP
- Encodage et décodage URI
- Encodage et décodage Base64
- Outil de test des expressions régulières
- Créer des torrents
- Convertir les torrents en liens Magnet
- Convertir les liens Magnet en fichiers torrent
- Outil de fusion de fichiers
- Statistiques

### 1.6 — Téléchargements depuis des liens web

- Télécharger tous les liens d’une page web

### 2.0 — Gestion distante des fichiers et intégration en ligne de commande

- Protocoles SSH et SFTP
- Intégration en ligne de commande pour curl, wget, aria2 et axel
- Protocole WebDAV
- Téléversements de fichiers
- Téléversements de répertoires
- Téléchargements de répertoires
- Gestionnaire de fichiers WebDAV/WebDAVS complet
- Gestionnaire de fichiers FTP/FTPS complet
- Gestionnaire de fichiers SSH/SFTP complet
- Caches persistants du navigateur de fichiers

### 2.1 — Règles de site

- Gestion des règles de site

### 2.3 — Vérification des fichiers

- Outil de somme de contrôle

### 2.6 — Téléchargements distants

- Téléchargements distants

### 2.9 — Streaming, proxy et améliorations des performances

- Transcodage et réparation des fichiers vidéo TS
- Fusion intégrée des fichiers vidéo et audio
- Prise en charge des proxys HTTPS et SOCKS5
- Test et extraction de proxys par lot
- Utiliser les paramètres proxy du système
- Plusieurs modes de proxy : Toujours, Si disponible, Comme secours et À tour de rôle
- Téléchargements de flux DASH (MPD)
- Téléchargements de flux en direct
- Boîtes de dialogue de confirmation des tâches de flux
- Tâches de flux avec plusieurs fichiers
- Serveur de fichiers HTTP hautes performances
- Mirroirs HTTP et paramètres CDN
- Fusion automatique des fichiers vidéo et audio
- Gloryhole
- Prise en charge de WebTorrent

### 2.91
- Filtre IP
- Serveur WebDAV
- WebUI

---

## Aidez à améliorer les traductions

Si vous aimez ce logiciel, vous pouvez aider à le rendre accessible à davantage de personnes en utilisant l’outil de traduction intégré pour le traduire dans d’autres langues.

Votre contribution aidera à rendre le logiciel accessible aux utilisateurs du monde entier. Toute traduction ou amélioration est appréciée.

---

## Fichiers linguistiques

- **Site web :** `lang/website/*.lang`
- **Logiciel:** `lang/software/*.lang`
- **Extension de navigateur:** `lang/browser_extension/*.lang`

### Comment traduire le site web

![Comment traduire le site web](images/document/how_to_translate_this_website.png)

---

## Licence et politique relative au code source

### 1. Disponibilité sur les plateformes et licence

Ce logiciel est gratuit sous Linux et FreeBSD.

Sous Windows, macOS et sur les autres plateformes, le logiciel est distribué comme logiciel payant.

### 2. Modèles du site web et localisation

L’ensemble du site web est construit à partir de modèles statiques situés dans le répertoire `tpl`.

Vous pouvez utiliser l’outil de traduction intégré pour générer une version entièrement multilingue du site web.

### 3. Portée et limites de l’ouverture du code source

Le frontend est open source et comprend le code source SML utilisé pour implémenter l’interface utilisateur, ainsi que le code source C++ associé. Le backend reste propriétaire.

Le code source public du frontend est principalement destiné à servir de référence pour la conception et l’implémentation du logiciel. Il ne peut pas être utilisé seul pour construire l’application complète.

Ce projet dépend de bibliothèques C++ sous-jacentes à licence commerciale, notamment l’interpréteur SML et d’autres bibliothèques essentielles. Ces composants ne sont pas fournis comme logiciels gratuits destinés à la communauté. Par conséquent, le code source publiquement disponible seul ne suffit pas à construire l’application complète.

### 4. Demandes de code source supplémentaire

Si vous développez un projet depuis le début et avez réellement besoin de code source supplémentaire comme référence technique ou comme base pour votre implémentation, le développeur peut fournir gratuitement le code pertinent, selon les circonstances et dans une mesure raisonnable, dans une démarche d’aide.

Cependant, aucun code source supplémentaire ne sera fourni gratuitement lorsque l’objectif principal est simplement de modifier les mentions de droits d’auteur et de reconditionner le code comme nouveau projet, ou d’assembler et mélanger du code source existant dans un projet ensuite présenté publiquement comme sa propre création afin d’obtenir une reconnaissance personnelle.

### 5. Limites de la licence

Cette déclaration précise le modèle de distribution du projet, la portée de son code source public et les principes régissant l’assistance supplémentaire relative au code source.

Les autorisations et restrictions réelles applicables aux composants open source restent soumises à leurs licences respectives ainsi qu’à toute autorisation écrite explicite accordée par le développeur.

---


## Bibliothèques open source tierces

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
