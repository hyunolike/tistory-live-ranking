# 소개 영상 제작 기록

2026-11-28 요청: "리드미 국내외 레퍼런스 참고해서 개선해줘 brag 스킬 이용해 썸네일, 소개영상 바로 재생 가능하게 추가".

## 파일

| 파일 | 설명 |
| --- | --- |
| [`intro.mp4`](intro.mp4) | 1920×1080, 30fps, 630프레임, 21.0초 H.264/AAC, 약 2.7MB. 첫 프레임에 썸네일을 넣었다. |
| [`intro-poster.jpg`](intro-poster.jpg) | 20.0초 엔딩의 정지 장면. 썸네일로 쓴다. |
| [`intro-preview.gif`](intro-preview.gif) | 영상 4.2~12.6초 구간, 720×405px, 12fps, 약 0.7MB. 소리 없이 README에서 자동 재생된다. |

GitHub README는 저장소 안의 MP4를 플레이어로 표시하지 않는다. 그래서 README에는 자동 재생되는 GIF를 두고, GIF를 누르면 MP4가 열리도록 연결했다.

## 제작 방법

- Claude Code(Claude Opus 5.5)에서 `brag-slim` 스킬을 실행했다. 기준 커밋은 `a5fa06f`.
- `pnpm build:widget`으로 만든 실제 `widget.js`와 `demo/`, `portal/` 페이지를 iframe으로 띄웠다. 위젯의 상태(티커 순서, 패널 펼침, 기간 선택)를 시간 함수로 지정해 Playwright Chromium으로 프레임마다 캡처하고 ffmpeg로 인코딩했다. 별도 목업을 그리지 않았다.
- 설치 페이지 장면은 실제 `portal/app.js`를 실행하되 `/api/sites` 응답만 고정값으로 대체했다. 영상 속 집계 ID `5e0c…1a2b`와 `my-blog.tistory.com`은 예시이며 실제 등록이 아니다. 설치 코드의 주소는 로컬 서버 주소를 운영 주소로 바꿔 표시했다.
- 순위와 조회수는 위젯 demo 모드의 예시 데이터다. 화면 오른쪽 위와 위젯 안에 계속 "예시 데이터"를 표시했다. 실제 티스토리 집계나 스킨 설치를 검증한 결과가 아니다.
- 화면 글꼴은 제품과 같은 시스템 글꼴(Apple SD Gothic Neo, SF Mono)이다. 글꼴 파일은 포함하지 않았다.

## 음악과 효과음

외부 음원을 쓰지 않았다. Node 스크립트로 A장조 110BPM의 패드와 플럭, 베이스, 드럼, 클릭과 타이핑 효과음을 직접 합성하고 같은 리버브로 섞었다. ffmpeg `loudnorm`으로 -16 LUFS에 맞췄다. 별도 라이선스 표시가 필요하지 않다.

## 다시 만들기

편집 원본은 Git에서 제외한 `brag-output/`에 있다.

- `brag-plan.md`: 장면 구성과 시간표
- `work/site/compose.html`: 컴포지션. `seek(t)`로 임의 시점을 그린다.
- `work/capture.mjs`: 프레임 캡처. `work/site`를 `127.0.0.1:8765`로 제공한 뒤 실행한다.
- `work/audio.mjs`: 사운드트랙 합성

위젯이나 설치 페이지 디자인이 바뀌면 `pnpm build:widget` 결과를 `work/site/`에 다시 복사한 뒤 캡처한다. 지금의 영상과 GIF는 `a5fa06f` 시점의 화면이다.
