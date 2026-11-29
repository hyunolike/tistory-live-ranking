# README 그림 제작 기록

2026-11-29 현재 워크트리의 문서와 구현을 확인해 만들었다. 운영 통계나 데모 수치를 그린 그림이 아니라 시스템과 배포 절차를 설명하는 그림이다.

## 파일

| 파일 | 용도 | 크기 |
| --- | --- | --- |
| [architecture.svg](architecture.svg) | 편집 가능한 시스템 구조도 | 1040 × 1130 |
| [architecture.png](architecture.png) | README 표시용 시스템 구조도 | 2080 × 2260px, 2배 렌더링 |
| [deploy-process.svg](deploy-process.svg) | 편집 가능한 배포 프로세스 | 1040 × 1160 |
| [deploy-process.png](deploy-process.png) | README 표시용 배포 프로세스 | 2080 × 2320px, 2배 렌더링 |

흰 배경과 둥근 카드 테두리를 사용했다. 모서리 바깥도 흰색이므로 SVG와 PNG 모두 투명 배경을 사용하지 않는다. 강조색은 `#ef402f`, 본문은 `#1a1a1a`, 테두리는 `#e8e8e8`이다. 글꼴은 `-apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`이며 숫자와 경로에는 `"SF Mono", Menlo, monospace`를 사용한다. 기준 스타일은 [위젯 CSS](../../src/widget/ranking.css#L1)와 [설치 페이지 CSS](../../portal/style.css#L2)다.

## 로고 출처와 이용 조건

Simple Icons npm 패키지의 `path`와 `hex` 데이터를 SVG 안에 직접 넣었다. 외부 이미지 주소에 의존하지 않으며 경로 모양이나 가로세로 비율을 바꾸지 않았다. 각 아이콘의 정사각형 `viewBox="0 0 24 24"`를 유지하고 패키지의 브랜드 단색을 그대로 사용했다.

| 로고 | 사용한 벡터 | 원 출처 | 색상과 이용 조건 |
| --- | --- | --- | --- |
| Cloudflare | [simple-icons 16.39.0 / cloudflare.svg](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/cloudflare.svg) | [Cloudflare 로고](https://www.cloudflare.com/logo/) | `#F38020`, CC0 1.0 |
| Cloudflare Workers | [simple-icons 16.39.0 / cloudflareworkers.svg](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/cloudflareworkers.svg) | [Cloudflare 제품](https://www.cloudflare.com/developer-platform/products/) | `#F38020`, CC0 1.0 |
| TypeScript | [simple-icons 16.39.0 / typescript.svg](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/typescript.svg) | [TypeScript 브랜딩](https://www.typescriptlang.org/branding) | `#3178C6`, CC0 1.0 |
| GitHub Actions | [simple-icons 16.39.0 / githubactions.svg](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/githubactions.svg) | [GitHub Actions](https://github.com/features/actions) | `#2088FF`, CC0 1.0 |
| pnpm | [simple-icons 16.39.0 / pnpm.svg](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/pnpm.svg) | [pnpm 로고](https://pnpm.io/logos) | `#F69220`, CC0 1.0 |
| Playwright | [simple-icons 11.15.0 / playwright.svg](https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/playwright.svg) | [Microsoft Playwright 벡터 원본](https://github.com/microsoft/playwright.dev/blob/768c59464e5b3270db26fa6a839d022a7e0dd064/static/img/playwright-logo.svg) | `#2EAD33`, CC0 1.0 |
| 티스토리 | [simple-icons 16.39.0 / tistory.svg](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/tistory.svg) | [티스토리](https://tistory.com) | `#000000`, CC0 1.0 |

라이선스 원문: [Simple Icons 16.39.0](https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/LICENSE.md), [Simple Icons 11.15.0](https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/LICENSE.md), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

Playwright 아이콘은 16.39.0에 없어서 11.15.0의 실제 경로를 사용했다. 별도 D1 아이콘은 사용한 패키지에서 찾지 못해 Cloudflare 로고 옆에 `Cloudflare D1`이라고 표기했다. D1 전용 로고를 새로 만들지 않았다. 나머지는 모두 실제 아이콘을 확보해 텍스트만으로 대체한 로고가 없다.

상표는 각 소유자의 것이며 로고는 구성요소를 가리키는 용도로 사용했다. CC0는 상표권을 부여하지 않는다. Cloudflare의 [상표 안내](https://www.cloudflare.com/trademark/)와 TypeScript의 [브랜딩 안내](https://www.typescriptlang.org/branding)도 참조한다. 티스토리 공식 서비스나 로고 소유자의 보증을 뜻하지 않는다.

## 시스템 구조도 근거

아래 줄 번호는 그림 제작 시점의 소스 기준이다. 설계 문서의 설명과 구현이 다를 때 구현을 따랐다.

| 그림 요소 | 근거 파일과 줄 |
| --- | --- |
| TypeScript, Worker, D1과 독립 웹 컴포넌트 선택 | [live-ranking/design.md:9](../features/live-ranking/design.md#L9), [design.md:13](../features/live-ranking/design.md#L13) |
| `<blog-live-ranking>` 등록과 공개 글의 `POST {postId}` 전송, 중복 로더 방지 | [src/widget/index.ts:10](../../src/widget/index.ts#L10), [index.ts:18](../../src/widget/index.ts#L18), [index.ts:24](../../src/widget/index.ts#L24), [index.ts:27](../../src/widget/index.ts#L27) |
| Shadow DOM과 60초 갱신 | [src/widget/ranking.ts:41](../../src/widget/ranking.ts#L41), [ranking.ts:125](../../src/widget/ranking.ts#L125), [ranking.ts:151](../../src/widget/ranking.ts#L151) |
| Worker의 정적 파일, `/widget.js`, `/start/` 제공 | [wrangler.jsonc:6](../../wrangler.jsonc#L6), [src/worker/index.ts:63](../../src/worker/index.ts#L63), [scripts/build.ts:4](../../scripts/build.ts#L4) |
| `/health`, 조회 API와 랭킹 API | [src/worker/index.ts:34](../../src/worker/index.ts#L34), [index.ts:37](../../src/worker/index.ts#L37), [index.ts:57](../../src/worker/index.ts#L57) |
| 사이트 등록, 상태 조회와 설치 확인 API | [src/worker/sites.ts:87](../../src/worker/sites.ts#L87), [sites.ts:94](../../src/worker/sites.ts#L94), [sites.ts:98](../../src/worker/sites.ts#L98), [sites.ts:105](../../src/worker/sites.ts#L105) |
| 설치 코드 검사와 활성화: 홈 HTML, sitemap, 공개 글 확인 | [src/worker/sites.ts:14](../../src/worker/sites.ts#L14), [sites.ts:41](../../src/worker/sites.ts#L41), [sites.ts:45](../../src/worker/sites.ts#L45), [sites.ts:52](../../src/worker/sites.ts#L52), [self-service/design.md:9](../features/self-service/design.md#L9) |
| 30분 중복 제외와 조회 저장 | [src/worker/storage.ts:6](../../src/worker/storage.ts#L6), [storage.ts:12](../../src/worker/storage.ts#L12), [src/worker/sites.ts:65](../../src/worker/sites.ts#L65), [sites.ts:70](../../src/worker/sites.ts#L70) |
| HMAC-SHA-256, UTC 일자별 지문, 원본 IP 미저장 | [src/worker/http.ts:31](../../src/worker/http.ts#L31), [http.ts:35](../../src/worker/http.ts#L35), [http.ts:36](../../src/worker/http.ts#L36), 저장 필드는 아래 마이그레이션 참고 |
| 1시간과 24시간 TOP 5 JSON | [src/worker/storage.ts:19](../../src/worker/storage.ts#L19), [storage.ts:25](../../src/worker/storage.ts#L25), [src/worker/sites.ts:75](../../src/worker/sites.ts#L75), [sites.ts:80](../../src/worker/sites.ts#L80) |
| 기존 D1 테이블 `posts`, `views`, `dedup`, `rate_limits`, `metadata` | [0001_initial.sql:1](../../migrations/0001_initial.sql#L1), [0001_initial.sql:8](../../migrations/0001_initial.sql#L8), [0001_initial.sql:14](../../migrations/0001_initial.sql#L14), [0001_initial.sql:21](../../migrations/0001_initial.sql#L21), [0001_initial.sql:27](../../migrations/0001_initial.sql#L27), [0002_catalog_attempts.sql:1](../../migrations/0002_catalog_attempts.sql#L1) |
| 등록형 D1 테이블 `sites`, `site_posts`, `site_views`, `site_dedup`, `site_limits` | [0003_sites.sql:1](../../migrations/0003_sites.sql#L1), [0003_sites.sql:12](../../migrations/0003_sites.sql#L12), [0003_sites.sql:23](../../migrations/0003_sites.sql#L23), [0003_sites.sql:31](../../migrations/0003_sites.sql#L31), [0003_sites.sql:40](../../migrations/0003_sites.sql#L40) |
| 매시간 15분 Cron과 카탈로그 갱신 호출 | [wrangler.jsonc:27](../../wrangler.jsonc#L27), [src/worker/index.ts:81](../../src/worker/index.ts#L81) |
| 기존 sitemap 확인과 오래된 확인 시도 순서로 글 10개 재검증 | [src/worker/catalog.ts:5](../../src/worker/catalog.ts#L5), [catalog.ts:14](../../src/worker/catalog.ts#L14), [catalog.ts:18](../../src/worker/catalog.ts#L18) |
| 신규 active 사이트 최대 3곳, 사이트당 글 5개 | [src/worker/sites.ts:147](../../src/worker/sites.ts#L147), [sites.ts:149](../../src/worker/sites.ts#L149), [sites.ts:150](../../src/worker/sites.ts#L150), [self-service/design.md:15](../features/self-service/design.md#L15) |
| 7일 지난 조회와 만료 지문 정리 | [src/worker/storage.ts:35](../../src/worker/storage.ts#L35), [src/worker/sites.ts:141](../../src/worker/sites.ts#L141) |
| 원문 전체와 티스토리 조회수 미저장, 공개 자료로 제목과 URL 검증 | [README.md:172](../../README.md#L172), [src/worker/catalog.ts:20](../../src/worker/catalog.ts#L20), [src/worker/sites.ts:34](../../src/worker/sites.ts#L34) |
| Origin 검사가 인증이 아니라는 한계 | [live-ranking/design.md:26](../features/live-ranking/design.md#L26) |

## 배포 프로세스 근거

| 그림 요소 | 근거 파일과 줄 |
| --- | --- |
| README의 배포 7단계와 명령 순서 | [README.md:204](../../README.md#L204) |
| 로컬 typecheck, test, build, test:e2e | [package.json:13](../../package.json#L13), [package.json:14](../../package.json#L14), [package.json:15](../../package.json#L15), [package.json:16](../../package.json#L16) |
| build는 widget 빌드와 Wrangler dry-run | [package.json:13](../../package.json#L13) |
| GitHub Actions Verify는 같은 검증만 하고 배포하지 않음 | [.github/workflows/ci.yml:1](../../.github/workflows/ci.yml#L1), [ci.yml:19](../../.github/workflows/ci.yml#L19), [ci.yml:24](../../.github/workflows/ci.yml#L24), [ci.yml:25](../../.github/workflows/ci.yml#L25) |
| D1 바인딩과 production 설정 | [wrangler.jsonc:15](../../wrangler.jsonc#L15), [wrangler.jsonc:19](../../wrangler.jsonc#L19), [README.md:205](../../README.md#L205) |
| `DEDUP_SECRET` 등록과 운영 수집 시 길이 확인 | [README.md:206](../../README.md#L206), [src/worker/http.ts:33](../../src/worker/http.ts#L33) |
| `0003_sites.sql`까지 원격 마이그레이션 | [README.md:207](../../README.md#L207), [0003_sites.sql:1](../../migrations/0003_sites.sql#L1) |
| 카탈로그 동기화와 원격 D1 반영 | [README.md:208](../../README.md#L208), [scripts/sync-catalog.ts:6](../../scripts/sync-catalog.ts#L6), [sync-catalog.ts:19](../../scripts/sync-catalog.ts#L19) |
| `pnpm run deploy`와 개발 모드, 잘못된 ID 형식, 0 ID 중단 | [package.json:20](../../package.json#L20), [scripts/deploy.ts:4](../../scripts/deploy.ts#L4), [deploy.ts:5](../../scripts/deploy.ts#L5), [deploy.ts:7](../../scripts/deploy.ts#L7) |
| 통과 후 build와 wrangler deploy 순차 실행 | [scripts/deploy.ts:8](../../scripts/deploy.ts#L8) |
| `/health`, 랭킹 JSON, JS MIME과 CORS 확인 | [README.md:210](../../README.md#L210), [src/worker/index.ts:34](../../src/worker/index.ts#L34), [index.ts:61](../../src/worker/index.ts#L61), [index.ts:65](../../src/worker/index.ts#L65) |

배포 스크립트는 실제 Cloudflare DB의 존재를 조회하지 않는다. 설정이 `production`인지와 DB ID 문자열 형식, 0으로 채운 ID 여부를 확인한다. 그림도 이 범위로 표현했다. 비밀값 등록과 마이그레이션, 카탈로그 반영은 스크립트가 자동 실행하지 않으므로 별도 단계로 그렸다.

## PNG 다시 렌더링하기

저장소에 이미 설치된 `@playwright/test`의 Mac Chromium을 사용했다. 의존성은 추가하지 않았다. 저장소 루트에서 다음 명령으로 SVG 편집 결과를 같은 해상도의 PNG로 바꿀 수 있다.

```sh
node --input-type=module <<'JS'
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1040, height: 1200 },
  deviceScaleFactor: 2
});
for (const name of ['architecture', 'deploy-process']) {
  await page.goto(pathToFileURL(resolve(`docs/images/${name}.svg`)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('svg').first().screenshot({
    path: `docs/images/${name}.png`
  });
}
await browser.close();
JS
```

## 확인 결과

- PNG 두 장을 직접 열어 확인했다. 글자 겹침, 상자 밖 넘침과 한글 두부 현상이 없었다.
- 900px 표시 너비의 별도 Chromium 캡처도 직접 열어 주요 라벨의 가독성을 확인했다.
- Chromium에서 `Apple SD Gothic Neo` 로딩을 확인했고 SVG 텍스트의 전체 캔버스 이탈은 두 장 모두 0건이었다.
- README에는 두 PNG를 삽입하고 기존 Mermaid를 `텍스트 다이어그램` 접기 영역에 보존했다. 개발 문서 표에 이 문서를 연결했다. 그 외 문장은 수정하지 않았다.
- 이 변경은 문서와 이미지에 한정한다. 서비스 테스트나 실제 배포 검증을 실행한 것으로 기록하지 않는다.

README 상대 링크는 저장소 루트에서 다음 명령으로 확인했다. 결과는 `README relative links: 28 checked, 0 missing []`였다.

```sh
python3 - <<'PY'
from pathlib import Path
import re
s = re.sub(r'```.*?```', '', Path('README.md').read_text(), flags=re.S)
links = re.findall(r'\]\(([^)]+)\)|(?:src|href)="([^"]+)"', s)
paths = [a or b for a, b in links
         if not (a or b).startswith(('http:', 'https:', '#'))]
missing = [p for p in paths if not Path(p.split('#')[0]).exists()]
print(f'README relative links: {len(paths)} checked, {len(missing)} missing', missing)
assert not missing
PY
```

기존 README의 작업 시작 시점 사본과 비교해 그림 삽입, Mermaid 접기와 문서 표의 한 행을 제외한 본문이 같은 것을 확인했다. SVG 두 파일의 XML 파싱과 `git diff --check`도 통과했다.
