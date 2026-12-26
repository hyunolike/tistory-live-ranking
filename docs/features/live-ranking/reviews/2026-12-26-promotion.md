# AI 눈치게임 배너 생성과 검토

## 승인과 변경

2026-12-26 사용자 요청에 따라 추천한 순위 하단 이미지형 배너를 구현한다. baseline `a5fa06f249bfaa02a5fa69e96f73927ed9f2bdb8`, 브랜치 `feat/ai-nunchi-promotion`. 원본 main과 다른 영상 작업 worktree는 변경하지 않았다. 새 문맥 독립 검토는 아래에 실제 결과를 기록한다.

## 이미지 제작

내장 image_gen으로 새로 생성했다. 게임 저장소의 `public/og.jpg`는 화풍과 고양이/로봇 캐릭터 참고로만 사용했다. 새 장면을 5:2로 구성하고 문구와 버튼은 HTML에 둔다. 생성 PNG를 cwebp로 1200×480, 품질 86 WebP로 리샘플링했다. 최종 `assets/ai-nunchi-banner.webp` 55,566 bytes. 프로젝트에 동봉하고 빌드가 정적 자산으로 복사한다.

최종 프롬프트:

> Use case: ads-marketing. Asset type: a NEW production illustration for AI 눈치게임's small ranking-widget promotion, wide horizontal exact 5:2 aspect ratio, ideally 1200x480. Reference image is STYLE AND CHARACTER reference only; create a fresh simpler composition, not a crop. Pixel art with crisp large pixel clusters: warm chocolate-brown cozy arcade tabletop, a small group of six colorful friendly toy AI robots on the left sharing a blank blue tile, and one expressive orange tabby cat on the right proudly holding one blank golden tile. Readable joyful competitive scene at only 240px width. Keep characters large, heads and ears fully inside canvas with 8% safe margins. Restrained warm cream, gold, orange, teal palette; subtle warm lighting, simple quiet background with minimal arcade detail. All six small robots should fit as a tight friendly group; cat is the hero with raised paw. NO writing anywhere, NO letters, NO numbers, NO speech bubble, NO logos, NO watermark, NO UI buttons. Brand name and button will be placed separately in HTML below image. Generate only the finished wide illustration, edge-to-edge, no mockup or surrounding interface.

## 독립 변경 검토

네이티브 `collaboration.spawn_agent`로 `promotion_review`를 `fork_turns="none"`으로 실행하고 완료 응답을 받았다. 부모 대화는 전달하지 않았다. AGENTS/호스트 지침까지 제외되었는지는 검증하지 않았으며 그 격리를 주장하지 않는다.

검토자는 AGENTS, EGM Codex 통합 지침과 codebase_details persona, baseline 대비 전체 텍스트 diff, 신규 테스트와 검토 문서, 전체 위젯과 로더 및 빌드/Worker/Playwright 설정을 읽었다. WebP와 3개 promotion 스크린샷, 테스트가 다시 만든 기존 스크린샷도 직접 확인했다. 최종 변경에서는 관계없는 onboarding 및 접힌 preview 재생성 파일은 제외하고 확장 패널 3개와 신규 promotion 3개만 보존했다.

실제 반환: `[✅ LGTM]`, material defects 없음. 선택 설치, 순위 5개와 광고 분리, API origin 자산 로드, 고정 게임 URL, 이미지 실패 대체, 상태 변경과 모바일 배치가 R12와 일치한다고 확인했다. 검토자는 테스트를 다시 실행하지 않았으며 테스트 결과는 작성자가 완료한 명령 실행 증거를 따른다. Safari/iOS 및 운영 배포는 검토 범위 밖이다. 전체 EGM 반복 검토 완료가 아닌 단일 독립 변경 검토 결과다.

## 검증

타입 검사, API 테스트 31/31, 빌드 dry-run, Chromium 브라우저 테스트 29/29 통과. 320/390/1440px 스크린샷 직접 확인 및 300px 컨테이너 넘침 검사 통과. 배포 및 티스토리 실제 스킨 수정은 수행하지 않는다.
