<div align="center">

<h1>Tistory live ranking</h1>

<p><strong>지금 읽히는 글을, 내 티스토리 첫 줄에.</strong></p>

<p>HOT 배지 옆에서 인기 글 제목이 한 줄로 순환하고, 화살표를 누르면 최근 1시간과 24시간 TOP 5가 펼쳐지는 티스토리 위젯입니다.<br>블로그 주소만 입력하면 설치 코드를 받을 수 있고 로그인은 필요하지 않습니다.</p>

<p>
  <a href="https://tistory-live-ranking.tistory-live-ranking.workers.dev/start/"><strong>내 블로그에 설치하기</strong></a>
  &nbsp;|&nbsp;
  <a href="https://tistory-live-ranking.tistory-live-ranking.workers.dev/">디자인 미리보기</a>
  &nbsp;|&nbsp;
  <a href="docs/media/intro.mp4">소개 영상(MP4)</a>
  &nbsp;|&nbsp;
  <a href="#개발-문서">개발 문서</a>
</p>

<p>
  <a href="https://github.com/hyunolike/tistory-live-ranking/actions/workflows/ci.yml"><img alt="Verify" src="https://github.com/hyunolike/tistory-live-ranking/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="Cloudflare Workers" src="https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflareworkers&logoColor=white">
  <img alt="Cloudflare D1" src="https://img.shields.io/badge/D1-F38020?logo=cloudflare&logoColor=white">
</p>

<a href="docs/media/intro.mp4"><img src="docs/media/intro-preview.gif" width="720" alt="HOT 티커에서 인기 글 제목이 바뀌고, 화살표를 누르자 TOP 5 패널이 펼쳐진 뒤 최근 1시간 순위로 바뀌는 미리보기"></a>

<sub>GIF는 README에서 바로 재생됩니다. 누르면 소리가 있는 21초 소개 영상이 열립니다. <a href="docs/media/intro-poster.jpg">썸네일</a> | <a href="docs/media/README.md">제작 기록</a><br>
영상 속 순위와 조회수는 위젯의 예시 데이터이며 실제 방문 통계가 아닙니다.</sub>

</div>

---

**목차** &nbsp; [3단계 설치](#3단계로-설치하기) | [기능](#기능) | [동작 방식](#동작-방식) | [수치의 의미](#수치의-의미와-한계) | [자주 묻는 질문](#자주-묻는-질문) | [직접 설치](#스킨에-직접-설치하기) | [로컬 개발](#로컬-개발) | [API](#api) | [자체 배포](#자체-cloudflare-배포)

## 3단계로 설치하기

1. [설치 페이지](https://tistory-live-ranking.tistory-live-ranking.workers.dev/start/)에서 `이름.tistory.com` 주소를 입력하고 **설치 코드 만들기**를 누릅니다.
2. 현재 스킨을 백업한 뒤, 받은 코드를 스킨 HTML의 공통 영역에 붙여 넣고 저장합니다. 모든 글에서 실행돼야 집계됩니다.
3. 설치 페이지로 돌아와 **설치 확인하기**를 누르면 집계를 시작합니다.

티스토리 비밀번호를 입력하지 않으며, 스킨은 블로그 소유자가 직접 적용합니다. 같은 주소로 다시 등록하면 동일한 설치 코드를 받습니다. 집계 ID는 공개 식별자이며 관리자 비밀키가 아닙니다.

<p>
  <img src="docs/images/preview-1440.png" width="66%" align="top" alt="블로그 상단에 HOT 한 줄 티커가 들어간 데스크톱 미리보기">
  <img src="docs/images/expanded-390.png" width="28%" align="top" alt="모바일 너비에서 TOP 5 패널을 펼친 모습">
</p>

<sub>왼쪽은 데스크톱, 오른쪽은 390px에서 펼친 모습입니다. 캡처의 순위와 조회수는 예시입니다. [설치 페이지](docs/images/onboarding-1440.png) | [모바일](docs/images/preview-390.png) | [320px](docs/images/preview-320.png) | [320px 펼침](docs/images/expanded-320.png) | [설치 페이지 320px](docs/images/onboarding-320.png)</sub>

## 기능

- **한 줄 HOT 티커.** 인기 글 제목 하나를 5초마다 바꿔 보여 줍니다. 제목을 누르면 원문으로 이동합니다.
- **TOP 5 패널.** 화살표를 누르면 최근 24시간(기본)과 최근 1시간 순위를 고를 수 있습니다. Escape나 바깥 클릭으로 닫힙니다.
- **30분 중복 제외 조회.** 같은 IP가 같은 글을 새로고침해도 30분 동안 한 번만 반영합니다. 순위는 60초마다 갱신하고, 숨긴 탭에서는 갱신을 멈춥니다.
- **스킨과 충돌하지 않는 구조.** Shadow DOM으로 CSS를 분리했습니다. 기존 스킨의 붉은 강조색과 모노스페이스 숫자, 얇은 테두리를 따르고, 300px 사이드바와 320px 화면에도 맞춰집니다.
- **배려하는 움직임.** 마우스를 올리거나 키보드로 포커스하거나 목록을 펼치면 순환을 멈춥니다. 숨긴 탭과 모션 줄이기 설정에서도 멈추고, 일시정지 버튼으로 계속 정지할 수도 있습니다.
- **여러 블로그 지원.** 블로그마다 조회수와 중복 제외를 따로 관리합니다. 기존 hyunolike 설치 코드와 API는 그대로 동작합니다.

## 동작 방식

![티스토리 위젯의 조회와 순위 요청을 Cloudflare Worker가 처리하고 D1에 저장하며 예약 작업이 공개 글 카탈로그를 갱신하는 구조](docs/images/architecture.png)

<details>
<summary>텍스트 다이어그램</summary>

```mermaid
flowchart LR
  subgraph Blog["티스토리 공개 글"]
    W["blog-live-ranking<br/>widget.js"]
  end
  subgraph CF["Cloudflare Workers"]
    API["/api/views<br/>/api/rankings"]
    Cron["매시간 예약 작업"]
  end
  D1[("D1<br/>글 카탈로그와 조회")]
  SM["블로그 sitemap<br/>공개 글 HTML"]
  W -- "조회 1건 (postId)" --> API
  API -- "TOP 5 JSON" --> W
  API <--> D1
  Cron -- "새 글 등록과 재검증" --> SM
  Cron --> D1
```

</details>

- TypeScript 웹 컴포넌트가 `/widget.js` 하나로 로드됩니다. Worker가 API와 정적 파일을 함께 제공하고 조회는 D1에 저장합니다.
- 홈, 검색, 공지, 미등록 글과 보호글은 집계하지 않습니다. 읽기 API는 검증한 글의 제목과 URL만 제공합니다.
- 카탈로그는 매시간 sitemap을 확인하고 검증이 오래된 글 10개를 다시 확인합니다. 24시간 넘게 확인하지 못한 글은 집계와 표시에서 빠집니다.
- 숫자 주소와 `/entry/글제목` 주소를 지원합니다. sitemap에서 최대 1,000개 글을 대상으로 하며, 등록할 때 최대 3개를 먼저 검증하고 나머지는 실제 방문과 예약 작업에서 확인합니다.

## 수치의 의미와 한계

이 숫자는 위젯을 설치한 이후의 **중복 제외 조회**이며 티스토리 통계와 다를 수 있습니다. 실제 고유 방문자나 동시 접속자를 뜻하지 않습니다.

- 같은 공인 IP를 쓰는 독자는 한 명으로 처리될 수 있습니다. UTC 날짜가 바뀌면 지문이 바뀌어 중복 기준이 초기화됩니다.
- IP는 매일 바뀌는 HMAC 지문으로만 저장하며 원본 IP는 저장하지 않습니다. 조회 이벤트는 7일 동안 보관한 뒤 정리합니다.
- Origin 검사는 인증이 아닙니다. 공개 수집 API의 고의적 조작이나 자동 브라우저를 완전히 막지는 못합니다.
- 글 삭제와 보호 전환은 카탈로그의 다음 확인 때 반영되며 즉시 반영을 보장하지 않습니다.
- 브라우저 스크립트를 막았거나 기본 모바일웹으로 들어온 방문은 집계에서 빠질 수 있습니다.
- 운영 배포와 실제 스킨, Safari와 iOS 실기기에서의 결과는 로컬 Chromium 검사 결과와 구분합니다.

## 자주 묻는 질문

<details>
<summary><strong>개인 도메인을 연결한 블로그도 쓸 수 있나요?</strong></summary>

아직은 티스토리 기본 하위 도메인(`이름.tistory.com`)만 지원합니다.
</details>

<details>
<summary><strong>모바일에서 집계가 안 돼요.</strong></summary>

티스토리 설정에서 **모바일웹 자동 연결을 해제**해 사용자 스킨이 모바일에도 적용되게 해 주세요. `/m/글번호` 같은 기본 모바일웹에서는 위젯이 실행되지 않습니다.
</details>

<details>
<summary><strong>등록이나 설치 확인 횟수에 제한이 있나요?</strong></summary>

설치 확인은 분당 한 번, 새 주소 등록은 같은 IP에서 시간당 5회까지 가능합니다.
</details>

<details>
<summary><strong>색을 블로그에 맞게 바꿀 수 있나요?</strong></summary>

CSS 변수 `--ranking-accent`, `--ranking-text`, `--ranking-muted`, `--ranking-border`로 조정합니다. 보라색 배지라면 `blog-live-ranking { --ranking-accent: #5e2bb8; }`로 지정합니다.
</details>

<details>
<summary><strong>미리보기 화면에서도 조회가 쌓이나요?</strong></summary>

아니요. [디자인 미리보기](https://tistory-live-ranking.tistory-live-ranking.workers.dev/)는 예시 데이터로만 그립니다. [실제 API 결과](https://tistory-live-ranking.tistory-live-ranking.workers.dev/?live=1) 화면도 운영 집계를 보여 줄 뿐 조회를 수집하지 않습니다. 수집 없이 디자인만 보려면 컴포넌트에 `demo`, 로더에 `data-track="false"`를 지정합니다.
</details>

## 스킨에 직접 설치하기

설치 페이지를 쓰지 않는 방식이며, 아래 조각은 hyunolike 블로그 스킨에 맞춰 준비했습니다. 스킨을 백업하고 아래 조각만 추가합니다. 스킨 전체를 덮어쓰지 않습니다.

```html
<blog-live-ranking api-base="https://tistory-live-ranking.tistory-live-ranking.workers.dev"></blog-live-ranking>
<script src="https://tistory-live-ranking.tistory-live-ranking.workers.dev/widget.js" defer></script>
```

<details>
<summary><strong>위치별 삽입 조각</strong></summary>

- **상단:** [top-band.html](examples/top-band.html)을 AI 채팅 공지 스크립트 뒤, `[##_revenue_list_upper_##]` 앞에 넣습니다. [top-band.css](examples/top-band.css)는 `style.css` 맨 아래에 추가합니다.
- **사이드바:** [sidebar.html](examples/sidebar.html)을 별도 사이드바 모듈로 추가합니다. 300px 영역에도 맞춰집니다.
- **한 파일로:** [install.html](examples/install.html)을 지정한 위치에 붙여 넣습니다. 여러 조각을 함께 쓸 때 `widget.js`는 한 번만 넣습니다.
- 표시 영역을 홈에만 넣더라도 **수집 스크립트는 모든 공개 글에서 실행**돼야 합니다. 실제 공개 글에서 `/api/views`가 202를 돌려주는지 확인하세요.
- 선정 기록, 프로젝트 메뉴, AI 채팅과 기존 사이드바 목록은 그대로 둡니다. 문제가 생기면 추가한 HTML과 CSS, script 조각을 지우면 원래대로 돌아갑니다.
</details>

<details>
<summary><strong>AI 눈치게임 홍보 배너 (선택)</strong></summary>

`site="hyunolike"`로 설치한 소유자 블로그에는 순위 아래에 홍보 배너가 자동으로 표시됩니다. 숨기려면 `promotion="none"`을 추가합니다. 그 밖의 설치에서는 `promotion="ai-nunchi-game"`을 추가할 때만 표시합니다. 데모와 소유자용 `examples/`에는 적용되어 있고, 공개 등록 페이지가 만드는 기본 설치 코드에는 포함하지 않습니다. 이런 설치에서는 속성을 제거하면 홍보 영역도 사라집니다.

```html
<blog-live-ranking
  api-base="https://tistory-live-ranking.tistory-live-ranking.workers.dev"
  promotion="ai-nunchi-game"
></blog-live-ranking>
```

배너는 TOP 5를 펼쳤을 때 목록 아래에 표시되고 [AI 눈치게임](https://ai-nunchi-game.hyunolike.dev/)을 새 창으로 엽니다. 별도의 클릭 수집은 없습니다. 1200×480 WebP 전용 이미지는 위젯 API 주소의 `/assets/ai-nunchi-banner.webp`에서 제공합니다. 그림이 로드되지 않아도 게임 설명과 시작 링크는 사용할 수 있습니다. [모바일에서 펼친 모습](docs/images/promotion-390.png)
</details>

## 로컬 개발

Node.js 22.12 이상과 pnpm 10.17을 사용합니다. Cloudflare 계정 없이 실행할 수 있습니다.

```sh
git clone https://github.com/hyunolike/tistory-live-ranking.git
cd tistory-live-ranking
pnpm install --frozen-lockfile
cp .dev.vars.example .dev.vars
pnpm db:migrate
pnpm catalog:sync
pnpm db:seed
pnpm dev
```

http://localhost:8787 에서 디자인을 확인합니다. `/?live=1`은 **로컬** API의 실제 결과를 보여 주며 이 화면도 조회를 수집하지 않습니다.

카탈로그 동기화는 공개 sitemap과 글 HTML을 읽어 제목과 고유 주소, 공개 본문 유무만 확인합니다. 원문 전체와 티스토리 조회수는 저장하지 않습니다. 초기 카탈로그는 시간이 지나면 만료되므로 새 환경에서는 동기화한 뒤 seed를 실행하세요.

```sh
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm test`는 실제 로컬 D1로 API를 검사합니다. 브라우저 검사는 실패와 빈 결과, 기간 변경, 중복 로더, 숨긴 탭, 모바일 화면과 CSS 격리를 확인합니다. 오류 응답을 재현하는 브라우저 테스트는 네트워크 경계만 대체합니다. `pnpm build`는 dry-run이며 배포하지 않습니다.

## API

| 요청 | 결과 |
| --- | --- |
| `GET /health` | 프로세스 응답 확인 |
| `GET /api/rankings?window=24h` | 최근 24시간 TOP 5 |
| `GET /api/rankings?window=1h` | 최근 1시간 TOP 5 |
| `POST /api/views` | JSON `{ "postId": "81" }`, 성공과 중복 모두 202 |

수집은 허용된 블로그 origin에서만 요청할 수 있습니다. 로컬 개발 모드에서는 같은 로컬 origin도 허용합니다. 같은 IP가 분당 30건을 넘기면 429를 돌려줍니다.

## 자체 Cloudflare 배포

운영 Worker와 D1은 배포를 마쳤고 [배포 기록](docs/features/live-ranking/deployment.md)에 버전과 검증 내용을 남겼습니다. hyunolike 블로그의 실제 스킨에도 적용되어 조회를 집계하고 있습니다. 다른 Cloudflare 계정에 새로 배포할 때만 아래 단계를 따르세요.

![로컬과 GitHub Actions 검증 후 D1과 비밀값, 카탈로그를 준비하고 직접 배포해 공개 응답을 확인하는 과정](docs/images/deploy-process.png)

<details>
<summary><strong>배포 단계 펼치기</strong></summary>

1. `pnpm exec wrangler login`과 `pnpm exec wrangler d1 create tistory-live-ranking`으로 운영 DB를 만듭니다.
2. `wrangler.jsonc`의 `database_id`를 실제 ID로, `ENVIRONMENT`를 `production`으로 바꿉니다.
3. `pnpm exec wrangler secret put DEDUP_SECRET`에 충분히 긴 임의의 비밀값을 등록합니다. `.dev.vars.example`의 값을 운영에 재사용하지 마세요.
4. `pnpm exec wrangler d1 migrations apply DB --remote`를 실행합니다. 공개 등록을 쓰려면 `0003_sites.sql`까지 적용해야 하며, 기존 테이블과 통계는 이동하거나 삭제하지 않습니다.
5. `pnpm catalog:sync` 후 `pnpm exec wrangler d1 execute DB --remote --file data/catalog.sql`로 공개 글 카탈로그를 반영합니다.
6. 검증을 통과한 뒤 `pnpm run deploy`를 실행합니다. 개발 모드나 가짜 DB ID가 남아 있으면 이 스크립트가 중단합니다. pnpm의 예약 명령인 `pnpm deploy`와 다릅니다.
7. 공개 `/health`, 랭킹 JSON, JavaScript MIME과 CORS를 확인한 뒤 설치합니다. 운영에서 비밀키가 빠지면 수집 API는 503을 돌려줍니다.

GitHub Actions는 검증만 하고 배포하지 않습니다. 공개 저장소로 전환한 뒤 [원격 검증도 통과](https://github.com/hyunolike/tistory-live-ranking/actions/runs/45401790601)했습니다. 무료 제공량과 초과 요금은 배포 시점의 Cloudflare 계정에서 확인하세요.
</details>

## 개발 문서

| 문서 | 내용 |
| --- | --- |
| [공개 등록 요구사항](docs/features/self-service/spec.md) | 주소로 설치 코드를 만드는 흐름 |
| [요구사항](docs/features/live-ranking/spec.md), [설계](docs/features/live-ranking/design.md), [작업 목록](docs/features/live-ranking/tasks.md) | 위젯과 집계 API |
| [독립 설계 검토](docs/features/live-ranking/reviews/2026-11-24-design-check.md), [독립 코드 검토와 수정](docs/features/live-ranking/reviews/2026-11-24-code-review.md) | EGM 검토 기록 |
| [검증 기록](docs/features/live-ranking/verification.md) | 실행한 테스트와 결과 |
| [소개 영상 제작 기록](docs/media/README.md) | brag 스킬로 만든 영상과 음원 정보 |
| [시스템 구조도와 배포 그림](docs/images/DIAGRAMS.md) | 코드 근거와 로고 출처, 렌더링 방법 |

<sub>티스토리 공식 서비스가 아닙니다. 블로그 비밀번호를 받지 않습니다.</sub>
