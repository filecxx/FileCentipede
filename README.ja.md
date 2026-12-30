[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![プロジェクト概要](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="File Centipede アイコン" />
</a>

---

# File Centipede

汎用ダウンロードマネージャー、ネットワークファイルマネージャー、およびファイルサーバーです。

ファイル転送をより効率的にすることに重点を置いています。

AIは使用せず、ダウンロードが10倍高速になるなどと主張せず、コンピューター上の目立つ存在になることも目指していません。

実用的な問題を解決するためのツールです。


---

**ウェブサイト：** [http://filecxx.com](http://filecxx.com)

**ダッシュボード：** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## スクリーンショット

### メインアプリケーションとファイルマネージャー

![File Centipede メイン画面](images/screenshot_software.png)

![File Centipede メイン画面](images/screenshot_software2.png)

![File Centipede メイン画面](images/screenshot_software3.png)

![WebDAVファイルマネージャー](images/screenshot_software_file_browser_webdav.png)

![SSHファイルマネージャー](images/screenshot_software_file_browser_ssh.png)

![FTPファイルマネージャー](images/screenshot_software_file_browser_ftp.png)

![リモートファイルマネージャー接続の追加](images/screenshot_software_file_browser_add.png)

![ファイルマネージャーのログ](images/screenshot_software_file_browser_log.png)

### ダウンロードタスクの追加

![タスクの追加](images/screenshot_add_task.png)

![タスクの追加](images/screenshot_add_task2.png)

![タスクの追加](images/screenshot_add_task3.png)

![タスクの追加](images/screenshot_add_task4.png)

### ダウンロードタスクの編集

![タスクの編集](images/screenshot_edit_task.png)

![タスクの編集](images/screenshot_edit_task2.png)

### タスク確認ダイアログ

![Torrentタスクの確認](images/screenshot_torrent_confirm.png)

![HTTPタスクの確認](images/screenshot_http_confirm.png)

![ストリームタスクの確認](images/screenshot_stream_confirm.png)

![リンクタスクの確認](images/screenshot_links_confirm.png)

### カテゴリと設定

![カテゴリの追加](images/screenshot_add_catalog.png)

![アプリケーション設定](images/screenshot_settings.png)

![プロキシ設定](images/screenshot_proxy.png)

### サイトルールとフィルター

![サイトルール](images/screenshot_site_rule.png)

![サイトルール](images/screenshot_site_rule2.png)

![フィルター](images/screenshot_filter.png)

### その他の機能

![ダウンロードアドレスの更新](images/screenshot_refresh_address.png)

![Torrentの作成](images/screenshot_create_torrent.png)

![ダウンロード速度制限](images/screenshot_download_speed_limit.png)

![翻訳ツール](images/screenshot_translate.png)

![HTTPツール](images/screenshot_http_tool.png)

![チェックサムツール](images/screenshot_checksum_tool.png)

---

## ブラウザー拡張機能のスクリーンショット

### 動画ツールバー

![動画ツールバー](images/extension_video_bar.png)

### 動画パネル

![動画パネル](images/extension_videos.png)

### 音声パネル

![音声パネル](images/extension_audios.png)

### カスタムファイルパネル

![カスタムファイルパネル](images/extension_popup_custom.png)

### リソースエクスプローラー：画像

![リソースエクスプローラーの画像](images/extension_res_explorer_images.png)

### リソースエクスプローラー：スクリプト

![リソースエクスプローラーのスクリプト](images/extension_res_explorer_scripts.png)

### 動画プレビュー

![動画プレビュー](images/extension_preview.png)

### 動画コレクター

![動画コレクター](images/extension_collector_videos.png)

### 音声コレクター

![音声コレクター](images/extension_collector_audios.png)

### 拡張機能の設定

![ブラウザー拡張機能の設定](images/extension_settings.png)

---

## 機能

以下のリストでは、各バージョンで導入された主な機能を取り上げています。Gzipサポート、ダウンロードの再開、マルチコネクションダウンロードなどの基本的なHTTPおよびHTTPSダウンロード機能は個別には記載していません。

### 1.0 — ダウンロードの中核機能とユーティリティ

- HTTPおよびHTTPSダウンロード
- FTPおよびFTPSダウンロード
- Magnetリンクおよびハッシュアドレス
- BitTorrentダウンロード
- Thunder、FlashGet、QQDLなどのカスタムプロトコル
- JSON形式のダウンロードアドレス
- M3U8ストリームダウンロード
- ストリームダウンロードのAES-128復号（SAMPLE-AES復号はまだ未対応）
- カスタムHTTP Cookie、リクエストヘッダー、User-Agent
- Torrentシード上限
- ダウンロードタスク設定の動的変更
- ダウンロード不正防止保護
- 期限切れダウンロードアドレスの更新
- ダウンロードカテゴリ
- ダウンロードおよびアップロード速度制限
- カスタムアドレススキーム（`filec`、`fileu`）
- プロキシ管理
- カスタムフィルター
- トラッカー管理
- ダウンロードタスクの詳細
- ダウンロードタスクからのTorrentエクスポート
- 多言語対応
- キューによるダウンロードまたは無制限の同時実行
- Chromeブラウザー連携
- Firefoxブラウザー連携
- Webページから動画と音声をキャプチャ
- Webページ上のすべてのMagnetリンクを検出
- 翻訳ツール
- HTTPツール
- URIのエンコードとデコード
- Base64のエンコードとデコード
- 正規表現テストツール
- Torrentの作成
- TorrentをMagnetリンクに変換
- MagnetリンクをTorrentファイルに変換
- ファイル結合ツール
- 統計

### 1.6 — Webリンクのダウンロード

- Webページ上のすべてのリンクをダウンロード

### 2.0 — リモートファイル管理とコマンドライン連携

- SSHおよびSFTPプロトコル
- curl、wget、aria2、axelとのコマンドライン連携
- WebDAVプロトコル
- ファイルアップロード
- ディレクトリアップロード
- ディレクトリダウンロード
- 高機能なWebDAV/WebDAVSファイルマネージャー
- 高機能なFTP/FTPSファイルマネージャー
- 高機能なSSH/SFTPファイルマネージャー
- 永続的なファイルブラウザーキャッシュ

### 2.1 — サイトルール

- サイトルール管理

### 2.3 — ファイル検証

- チェックサムツール

### 2.6 — リモートダウンロード

- リモートダウンロード

### 2.9 — ストリーミング、プロキシ、パフォーマンスの強化

- TS動画ファイルのトランスコードと修復
- 内蔵の動画・音声結合機能
- HTTPSプロキシおよびSOCKS5プロキシ対応
- プロキシの一括テストと抽出
- システムプロキシ設定を使用
- 複数のプロキシモード：常時、利用可能時、バックアップ時、ラウンドロビン
- DASH（MPD）ストリームダウンロード
- ライブストリームダウンロード
- ストリームタスク確認ダイアログ
- 複数ファイルのストリームタスク
- 高性能HTTPファイルサーバー
- HTTPミラーおよびCDN設定
- 動画・音声の自動結合
- Gloryhole
- WebTorrent対応

### 2.91
- IPフィルター
- WebDAVサーバー
- WebUI

---

## 翻訳の改善にご協力ください

このソフトウェアを気に入った場合は、内蔵の翻訳ツールを使用して他の言語に翻訳し、より多くの人が利用できるようご協力ください。

あなたの貢献は、世界中のユーザーがソフトウェアを利用できるようにする助けになります。翻訳や改善にはどれも感謝しております。

---

## 言語ファイル

- **ウェブサイト：** `lang/website/*.lang`
- **ソフトウェア:** `lang/software/*.lang`
- **ブラウザー拡張機能:** `lang/browser_extension/*.lang`

### ウェブサイトの翻訳方法

![ウェブサイトの翻訳方法](images/document/how_to_translate_this_website.png)

---

## ライセンスおよびソースコードポリシー

### 1. プラットフォームでの提供状況とライセンス

このソフトウェアはLinuxおよびFreeBSDで無料で利用できます。

Windows、macOS、その他のプラットフォームでは、有料ソフトウェアとして配布されています。

### 2. ウェブサイトテンプレートとローカライズ

ウェブサイト全体は、`tpl`ディレクトリにある静的テンプレートを使用して構築されています。

内蔵の翻訳ツールを使用すると、完全な多言語版のウェブサイトを生成できます。

### 3. オープンソースの範囲と制限

フロントエンドはオープンソースであり、UIの実装に使用するSMLソースコードと、関連するC++ソースコードが含まれます。バックエンドはクローズドソースです。

公開されているフロントエンドのソースコードは、主にソフトウェア設計と実装の参考資料として提供されています。そのソースコードだけで完全なアプリケーションを構築することはできません。

このプロジェクトは、SMLインタープリターを含む商用ライセンスの基盤となるC++ライブラリに依存しています。これらのコンポーネントは、無料でコミュニティ向けに提供されるソフトウェアではありません。そのため、公開されているソースコードだけでは完全なアプリケーションを構築できません。

### 4. 追加ソースコードの提供に関する要請

ゼロからプロジェクトを開発しており、実装の技術的な参考資料または基盤として追加ソースコードが本当に必要な場合、状況に応じて合理的な範囲内で、支援のために開発者が関連ソースコードを無償で提供することがあります。

ただし、主な目的が著作権表示を変更してコードを新しいプロジェクトとして再パッケージ化すること、または既存ソースコードを組み合わせて個人の評価を得るために自分の成果として公表するプロジェクトにすることだけの場合、追加ソースコードは無償提供されません。

### 5. ライセンスの範囲

この記述は、プロジェクトの配布モデル、公開ソースコードの範囲、および追加ソースコード支援を受ける際の原則を明確にしています。

オープンソースコンポーネントに適用される実際の許可と制限は、それぞれのライセンスおよび開発者が明示的に書面で提供する許可に従います。

---


## サードパーティ製オープンソースライブラリ

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
