[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Русский](./README.ru.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Tiếng Việt](./README.vi.md) · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md) · [Bahasa Indonesia](./README.id.md) · [Italiano](./README.it.md) · [Polski](./README.pl.md) · [Español](./README.es.md) · [Svenska](./README.sv.md) · [Esperanto](./README.eo.md)

---

![프로젝트 개요](https://user-images.githubusercontent.com/100348948/165334090-0b1a6f28-554e-484b-9946-1ffef010fa78.png)

<a href="http://filecxx.com" target="_blank">
  <img src="./style/images/logo_128.png" width="128" alt="File Centipede 아이콘" />
</a>

---

# File Centipede

범용 다운로드 관리자, 네트워크 파일 관리자 및 파일 서버입니다.

파일 전송을 보다 효율적으로 만드는 데 중점을 둡니다.

AI를 사용하지 않으며, 다운로드 속도가 10배 빨라진다는 주장을 하지 않고, 컴퓨터에서 주목의 중심이 되려고 하지 않습니다.

실용적인 문제를 해결하기 위한 도구입니다.


---

**웹사이트:** [http://filecxx.com](http://filecxx.com)

**대시보드:** [https://w.filecxx.com](https://w.filecxx.com)


<a href="https://get.microsoft.com/installer/download/9p34kg3x1bh0?referrer=appbadge" target="_self" >
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

---


**WebUI:** [https://github.com/filecxx/FileCentipede_WebUI](https://github.com/filecxx/FileCentipede_WebUI)

**API:** [https://github.com/filecxx/FileCentipede-API](https://github.com/filecxx/FileCentipede-API)

---
## 스크린샷

### 기본 애플리케이션 및 파일 관리자

![File Centipede 기본 인터페이스](images/screenshot_software.png)

![File Centipede 기본 인터페이스](images/screenshot_software2.png)

![File Centipede 기본 인터페이스](images/screenshot_software3.png)

![WebDAV 파일 관리자](images/screenshot_software_file_browser_webdav.png)

![SSH 파일 관리자](images/screenshot_software_file_browser_ssh.png)

![FTP 파일 관리자](images/screenshot_software_file_browser_ftp.png)

![원격 파일 관리자 연결 추가](images/screenshot_software_file_browser_add.png)

![파일 관리자 로그](images/screenshot_software_file_browser_log.png)

### 다운로드 작업 추가

![작업 추가](images/screenshot_add_task.png)

![작업 추가](images/screenshot_add_task2.png)

![작업 추가](images/screenshot_add_task3.png)

![작업 추가](images/screenshot_add_task4.png)

### 다운로드 작업 편집

![작업 편집](images/screenshot_edit_task.png)

![작업 편집](images/screenshot_edit_task2.png)

### 작업 확인 대화상자

![Torrent 작업 확인](images/screenshot_torrent_confirm.png)

![HTTP 작업 확인](images/screenshot_http_confirm.png)

![스트림 작업 확인](images/screenshot_stream_confirm.png)

![링크 작업 확인](images/screenshot_links_confirm.png)

### 카테고리 및 설정

![카테고리 추가](images/screenshot_add_catalog.png)

![애플리케이션 설정](images/screenshot_settings.png)

![프록시 설정](images/screenshot_proxy.png)

### 사이트 규칙 및 필터

![사이트 규칙](images/screenshot_site_rule.png)

![사이트 규칙](images/screenshot_site_rule2.png)

![필터](images/screenshot_filter.png)

### 기타 기능

![다운로드 주소 새로 고침](images/screenshot_refresh_address.png)

![Torrent 생성](images/screenshot_create_torrent.png)

![다운로드 속도 제한](images/screenshot_download_speed_limit.png)

![번역 도구](images/screenshot_translate.png)

![HTTP 도구](images/screenshot_http_tool.png)

![체크섬 도구](images/screenshot_checksum_tool.png)

---

## 브라우저 확장 스크린샷

### 동영상 도구 모음

![동영상 도구 모음](images/extension_video_bar.png)

### 동영상 패널

![동영상 패널](images/extension_videos.png)

### 오디오 패널

![오디오 패널](images/extension_audios.png)

### 사용자 지정 파일 패널

![사용자 지정 파일 패널](images/extension_popup_custom.png)

### 리소스 탐색기: 이미지

![리소스 탐색기 이미지](images/extension_res_explorer_images.png)

### 리소스 탐색기: 스크립트

![리소스 탐색기 스크립트](images/extension_res_explorer_scripts.png)

### 동영상 미리보기

![동영상 미리보기](images/extension_preview.png)

### 동영상 수집기

![동영상 수집기](images/extension_collector_videos.png)

### 오디오 수집기

![오디오 수집기](images/extension_collector_audios.png)

### 확장 프로그램 설정

![브라우저 확장 프로그램 설정](images/extension_settings.png)

---

## 기능

다음 목록은 각 버전에서 도입된 주요 기능을 강조합니다. Gzip 지원, 이어받기, 다중 연결 다운로드 같은 기본 HTTP 및 HTTPS 다운로드 기능은 별도로 나열하지 않습니다.

### 1.0 — 핵심 다운로드 기능 및 유틸리티

- HTTP 및 HTTPS 다운로드
- FTP 및 FTPS 다운로드
- Magnet 링크 및 해시 주소
- BitTorrent 다운로드
- Thunder, FlashGet, QQDL 같은 사용자 지정 프로토콜
- JSON 형식 다운로드 주소
- M3U8 스트림 다운로드
- 스트림 다운로드용 AES-128 복호화(SAMPLE-AES 복호화는 아직 미지원)
- 사용자 지정 HTTP 쿠키, 요청 헤더 및 User-Agent
- Torrent 시딩 제한
- 다운로드 작업 설정 동적 변경
- 다운로드 부정방지 보호
- 만료된 다운로드 주소 새로 고침
- 다운로드 카테고리
- 다운로드 및 업로드 속도 제한
- 사용자 지정 주소 스킴(`filec`, `fileu`)
- 프록시 관리
- 사용자 지정 필터
- 트래커 관리
- 다운로드 작업 세부 정보
- 다운로드 작업에서 Torrent 내보내기
- 다국어 지원
- 대기열 다운로드 또는 무제한 동시성
- Chrome 브라우저 통합
- Firefox 브라우저 통합
- 웹 페이지에서 동영상 및 오디오 캡처
- 웹 페이지의 모든 Magnet 링크 찾기
- 번역 도구
- HTTP 도구
- URI 인코딩 및 디코딩
- Base64 인코딩 및 디코딩
- 정규식 테스트 도구
- Torrent 생성
- Torrent를 Magnet 링크로 변환
- Magnet 링크를 Torrent 파일로 변환
- 파일 병합 도구
- 통계

### 1.6 — 웹 링크 다운로드

- 웹 페이지의 모든 링크 다운로드

### 2.0 — 원격 파일 관리 및 명령줄 통합

- SSH 및 SFTP 프로토콜
- curl, wget, aria2, axel 명령줄 통합
- WebDAV 프로토콜
- 파일 업로드
- 디렉터리 업로드
- 디렉터리 다운로드
- 완전한 기능의 WebDAV/WebDAVS 파일 관리자
- 완전한 기능의 FTP/FTPS 파일 관리자
- 완전한 기능의 SSH/SFTP 파일 관리자
- 지속적인 파일 브라우저 캐시

### 2.1 — 사이트 규칙

- 사이트 규칙 관리

### 2.3 — 파일 검증

- 체크섬 도구

### 2.6 — 원격 다운로드

- 원격 다운로드

### 2.9 — 스트리밍, 프록시 및 성능 향상

- TS 동영상 파일 트랜스코딩 및 복구
- 내장 동영상 및 오디오 병합
- HTTPS 프록시 및 SOCKS5 프록시 지원
- 프록시 일괄 테스트 및 추출
- 시스템 프록시 설정 사용
- 여러 프록시 모드: 항상, 사용 가능 시, 백업으로, 라운드 로빈
- DASH(MPD) 스트림 다운로드
- 라이브 스트림 다운로드
- 스트림 작업 확인 대화상자
- 다중 파일 스트림 작업
- 고성능 HTTP 파일 서버
- HTTP 미러 및 CDN 설정
- 동영상 및 오디오 자동 병합
- Gloryhole
- WebTorrent 지원

### 2.91
- IP 필터
- WebDAV 서버
- WebUI

---

## 번역 개선에 참여하기

이 소프트웨어가 마음에 든다면 내장 번역 도구로 다른 언어로 번역하여 더 많은 사람들이 사용할 수 있도록 도울 수 있습니다.

여러분의 기여는 전 세계 사용자들이 소프트웨어를 이용할 수 있도록 돕습니다. 모든 번역과 개선에 감사드립니다.

---

## 언어 파일

- **웹사이트:** `lang/website/*.lang`
- **소프트웨어:** `lang/software/*.lang`
- **브라우저 확장 프로그램:** `lang/browser_extension/*.lang`

### 웹사이트 번역 방법

![웹사이트 번역 방법](images/document/how_to_translate_this_website.png)

---

## 라이선스 및 소스 코드 정책

### 1. 플랫폼 제공 및 라이선스

이 소프트웨어는 Linux 및 FreeBSD에서 무료로 사용할 수 있습니다.

Windows, macOS 및 기타 플랫폼에서는 유료 소프트웨어로 배포됩니다.

### 2. 웹사이트 템플릿 및 지역화

전체 웹사이트는 `tpl` 디렉터리에 있는 정적 템플릿을 사용하여 구축됩니다.

내장 번역 도구를 사용하여 완전한 다국어 버전의 웹사이트를 생성할 수 있습니다.

### 3. 오픈 소스 범위 및 제한

프런트엔드는 오픈 소스이며 UI 구현에 사용되는 SML 소스 코드와 관련 C++ 소스 코드를 포함합니다. 백엔드는 클로즈드 소스입니다.

공개된 프런트엔드 소스 코드는 주로 소프트웨어 설계 및 구현을 위한 참고 자료로 제공됩니다. 이 코드만으로는 완전한 애플리케이션을 구축할 수 없습니다.

이 프로젝트는 SML 인터프리터 및 기타 핵심 라이브러리를 포함해 상용 라이선스가 적용되는 기반 C++ 라이브러리에 의존합니다. 이러한 구성 요소는 무료 커뮤니티용 소프트웨어로 제공되지 않습니다. 따라서 공개된 소스 코드만으로는 완전한 애플리케이션을 구축할 수 없습니다.

### 4. 추가 소스 코드 요청

처음부터 프로젝트를 개발하면서 구현을 위한 기술적 참고 자료나 기반으로 추가 소스 코드가 정말 필요한 경우, 상황에 따라 합리적인 범위에서 개발자가 지원 목적으로 관련 소스 코드를 무료로 제공할 수 있습니다.

다만, 주된 목적이 저작권 고지사항을 수정하고 코드를 새 프로젝트로 재패키징하는 것에 그치거나, 기존 소스 코드를 조합하여 개인적 인정을 위해 자신의 작업인 것처럼 공개하는 프로젝트를 만드는 것이라면 추가 소스 코드는 무료로 제공되지 않습니다.

### 5. 라이선스 경계

이 설명은 프로젝트의 배포 모델, 공개 소스 코드의 범위, 그리고 추가 소스 코드 지원에 적용되는 원칙을 명확히 합니다.

오픈 소스 구성 요소에 적용되는 실제 권한과 제한은 각각의 라이선스 및 개발자가 명시적으로 제공한 서면 허가에 따릅니다.

---


## 타사 오픈 소스 라이브러리

- [Boost](https://www.boost.org)
- [Qt](https://qt.io/)
- [libtorrent](https://www.libtorrent.org)

---
