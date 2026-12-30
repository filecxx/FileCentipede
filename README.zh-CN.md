[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![项目概览](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="File Centipede 图标" />
</a>

---

# File Centipede

一个通用的文件下载管理器、网络文件管理器和文件服务器。

它专注于提高文件传输效率。

没有 AI，没有“下载速度快 10 倍”之类的说法，也不试图成为你电脑中的主角。

只是一个解决实际问题的工具。


---

**网站：** [http://filecxx.com](http://filecxx.com)

**控制面板：** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI：** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API：** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## 截图

### 主应用程序和文件管理器

![File Centipede 主界面](images/screenshot_software.png)

![File Centipede 主界面](images/screenshot_software2.png)

![File Centipede 主界面](images/screenshot_software3.png)

![WebDAV 文件管理器](images/screenshot_software_file_browser_webdav.png)

![SSH 文件管理器](images/screenshot_software_file_browser_ssh.png)

![FTP 文件管理器](images/screenshot_software_file_browser_ftp.png)

![添加远程文件管理器连接](images/screenshot_software_file_browser_add.png)

![文件管理器日志](images/screenshot_software_file_browser_log.png)

### 添加下载任务

![添加任务](images/screenshot_add_task.png)

![添加任务](images/screenshot_add_task2.png)

![添加任务](images/screenshot_add_task3.png)

![添加任务](images/screenshot_add_task4.png)

### 编辑下载任务

![编辑任务](images/screenshot_edit_task.png)

![编辑任务](images/screenshot_edit_task2.png)

### 任务确认对话框

![种子任务确认](images/screenshot_torrent_confirm.png)

![HTTP 任务确认](images/screenshot_http_confirm.png)

![流媒体任务确认](images/screenshot_stream_confirm.png)

![链接任务确认](images/screenshot_links_confirm.png)

### 分类和设置

![添加分类](images/screenshot_add_catalog.png)

![应用程序设置](images/screenshot_settings.png)

![代理设置](images/screenshot_proxy.png)

### 站点规则和过滤器

![站点规则](images/screenshot_site_rule.png)

![站点规则](images/screenshot_site_rule2.png)

![过滤器](images/screenshot_filter.png)

### 其他功能

![刷新下载地址](images/screenshot_refresh_address.png)

![创建种子](images/screenshot_create_torrent.png)

![下载速度限制](images/screenshot_download_speed_limit.png)

![翻译工具](images/screenshot_translate.png)

![HTTP 工具](images/screenshot_http_tool.png)

![校验和工具](images/screenshot_checksum_tool.png)

---

## 浏览器扩展截图

### 视频工具栏

![视频工具栏](images/extension_video_bar.png)

### 视频面板

![视频面板](images/extension_videos.png)

### 音频面板

![音频面板](images/extension_audios.png)

### 自定义文件面板

![自定义文件面板](images/extension_popup_custom.png)

### 资源浏览器：图像

![资源浏览器图像](images/extension_res_explorer_images.png)

### 资源浏览器：脚本

![资源浏览器脚本](images/extension_res_explorer_scripts.png)

### 视频预览

![视频预览](images/extension_preview.png)

### 视频采集器

![视频采集器](images/extension_collector_videos.png)

### 音频采集器

![音频采集器](images/extension_collector_audios.png)

### 扩展设置

![浏览器扩展设置](images/extension_settings.png)

---

## 功能

以下按版本列出主要新增功能。Gzip 支持、断点续传和多连接下载等 HTTP/HTTPS 基本能力不再单独列出。

### 1.0 — 核心下载功能和实用工具

- HTTP 和 HTTPS 下载
- FTP 和 FTPS 下载
- 磁力链接和哈希地址
- BitTorrent 下载
- Thunder、FlashGet 和 QQDL 等自定义协议
- JSON 格式的下载地址
- M3U8 流下载
- 流媒体下载的 AES-128 解密（暂不支持 SAMPLE-AES 解密）
- 自定义 HTTP Cookie、请求标头和 User-Agent
- 种子做种限制
- 动态修改下载任务设置
- 防盗链保护
- 刷新已过期的下载地址
- 下载分类
- 下载和上传速度限制
- 自定义地址方案（`filec`、`fileu`）
- 代理管理
- 自定义过滤器
- Tracker 管理
- 下载任务详情
- 从下载任务导出种子文件
- 多语言支持
- 排队下载或不限并发数
- Chrome 浏览器集成
- Firefox 浏览器集成
- 从网页捕获视频和音频
- 查找网页中的所有磁力链接
- 翻译工具
- HTTP 工具
- URI 编码和解码
- Base64 编码和解码
- 正则表达式测试工具
- 创建种子文件
- 将种子文件转换为磁力链接
- 将磁力链接转换为种子文件
- 文件合并工具
- 统计信息

### 1.6 — 网页链接下载

- 下载网页中的所有链接

### 2.0 — 远程文件管理和命令行集成

- SSH 和 SFTP 协议
- 集成 curl、wget、aria2 和 axel 命令行工具
- WebDAV 协议
- 文件上传
- 目录上传
- 目录下载
- 功能完整的 WebDAV/WebDAVS 文件管理器
- 功能完整的 FTP/FTPS 文件管理器
- 功能完整的 SSH/SFTP 文件管理器
- 持久化文件浏览器缓存

### 2.1 — 站点规则

- 站点规则管理

### 2.3 — 文件校验

- 校验和工具

### 2.6 — 远程下载

- 远程下载

### 2.9 — 流媒体、代理和性能改进

- TS 视频文件转码和修复
- 内置视频和音频合并
- 支持 HTTPS 代理和 SOCKS5 代理
- 批量测试和提取代理
- 使用系统代理设置
- 多种代理模式：始终使用、可用时使用、作为备用和轮询
- DASH（MPD）流下载
- 直播流下载
- 流媒体任务确认对话框
- 多文件流媒体任务
- 高性能 HTTP 文件服务器
- HTTP 镜像和 CDN 设置
- 自动合并视频和音频
- Gloryhole
- 支持 WebTorrent

### 2.91
- IP 过滤器
- WebDAV 服务器
- WebUI

---

## 帮助改进翻译

如果你喜欢这款软件，可以使用内置翻译工具将其翻译成其他语言，让更多人能够使用。

你的贡献将帮助世界各地的用户使用这款软件。我们感谢每一份翻译和改进。

---

## 语言文件

- **网站：** `lang/website/*.lang`
- **软件：** `lang/software/*.lang`
- **浏览器扩展：** `lang/browser_extension/*.lang`

### 如何翻译网站

![如何翻译网站](images/document/how_to_translate_this_website.png)

---

## 许可和源代码政策

### 1. 平台支持和许可

本软件可在 Linux 和 FreeBSD 上免费使用。

在 Windows、macOS 和其他平台上，本软件以付费软件形式发行。

### 2. 网站模板和本地化

整个网站使用静态模板构建，模板位于 `tpl` 目录中。

你可以使用内置翻译工具生成完整的多语言网站版本。

### 3. 开源范围和限制

前端为开源项目，包含用于实现用户界面的 SML 源代码及相关 C++ 源代码。后端仍为闭源。

公开的前端源代码主要供软件设计和实现参考，无法单独用于构建完整应用程序。

本项目依赖采用商业许可的底层 C++ 库，包括 SML 解释器及其他核心库。这些组件并非免费提供的社区软件。因此，仅凭公开的源代码不足以构建完整应用程序。

### 4. 额外源代码申请

如果你正在从零开始开发项目，并确实需要额外源代码作为技术参考或实现基础，开发者可能会视具体情况，在合理范围内免费提供相关源代码以提供帮助。

但是，如果主要目的只是修改版权声明并将代码重新包装成新项目，或将现有源代码拼装混合后作为自己的作品公开展示以博取个人声誉，则不会免费提供额外源代码。

### 5. 许可边界

本声明旨在说明项目的发行模式、公开源代码的范围，以及提供额外源代码协助时所遵循的原则。

开源组件的实际权限和限制仍以各自的许可证及开发者明确提供的书面授权为准。

---


## 第三方开源库

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
