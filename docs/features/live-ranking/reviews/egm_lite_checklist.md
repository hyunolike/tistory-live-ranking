# 순위 하단 게임 배너 구현 체크리스트

사용자 승인: 2026-12-26 “추천으로 진행해주는 이미지 크기에 맞춰서 새롭게 만들어서 추가해줘”. 기존 비교안 중 순위 하단 이미지형을 승인하고 이미지 생성과 구현을 명시적으로 요청했다. 같은 범위의 승인 재요청 없이 진행한다. EGM Lite의 단계별 명령 대기는 이 명시적인 구현 요청에 맞춰 축소하며 독립 검토와 검증 증거는 유지한다.

Baseline: a5fa06f (main), 작업 시작 시 변경 없음. 작업 브랜치 feat/ai-nunchi-promotion. 기존 README 영상 작업 브랜치는 제외.

- [x] `assets/ai-nunchi-banner.webp`: 게임 원본 OG의 캐릭터와 픽셀아트를 참고해 5:2 전용 이미지 신규 생성. 프롬프트와 변환 크기, 출처 기록.
- [x] `src/widget/ranking.ts`: `promotion="ai-nunchi-game"` 선택 설치. 순위 목록 밖 하단 카드, 홍보 표시, 고정 게임 URL, 이미지 실패 대체, 초기/빈/오류 상태에서는 숨김. 속성 변경은 통계 요청과 독립.
- [x] `src/widget/ranking.css`: 작은 화면과 300px 사이드바에서 선명한 이미지, 읽을 수 있는 HTML 문구와 CTA. 접힌 HOT 높이와 Escape/외부 클릭 유지.
- [x] `scripts/build.ts`: 이미지를 Worker 정적 파일에 포함. 삽입한 티스토리 주소 대신 api-base origin에서 로드.
- [x] `demo/index.html`, `examples/{install,top-band,sidebar}.html`, `README.md`: 데모와 소유자 설치 예시에 선택 기능 추가, 공개 등록 기본값에는 추가하지 않음.
- [x] `tests/promotion.spec.ts`, `tests/widget.spec.ts`: 목록 5개와 순위 분리, URL/정적 이미지, 선택 설치, 동적 속성, 빈/오류/재시도/이전 결과, 이미지 실패, 반응형과 키보드 검증. XSS 검증은 순위 목록 내부 이미지 주입을 검사.
- [x] `docs/features/live-ranking/{spec,design,tasks,verification}.md`, `reviews/2026-12-26-promotion.md`: R12, 구현 결정, 출처, 독립 검토와 실제 검사 결과 기록.
- [x] `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e` 실행. 320/390/1440px 및 300px 컨테이너 화면 확인. `docs/images/promotion-*.png`와 기존 `expanded-*.png`에 결과 보존. 기존 onboarding/접힌 preview 파일의 재생성 변경은 제외.
- [x] 신규/기존 변경 전부를 baseline 대비 독립 새 문맥 검토. promotion_review 완료 응답 LGTM, material defects 없음. 실제 읽은 파일과 제한은 검토 기록 참조.

제외: 운영 배포, 티스토리 관리자 수정, 광고 클릭 추적, API/DB 변경, 다른 등록자 기본 설치에 홍보 삽입. 외부 참조의 유료 상품 가격/성과는 구현 근거로 사용하지 않는다. 게임 링크는 https://ai-nunchi-game.hyunolike.dev/ 이며 사전 HTTP 200 확인. Safari 실기기 검증은 수행하지 않으며 Chromium 반응형과 구분한다.

---
### Assumption Lifecycle Legend
- UNVERIFIED: 외부 계약이 확인되지 않았으면 증거로 확인할 때까지 남김.
- ACK: 사용자가 수용한 가정이며 별도 검증 일정 필요. 현재 해당 항목 없음.
