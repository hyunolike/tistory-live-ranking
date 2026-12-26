# AI 눈치게임 배너 생성과 검토

## 하단 설명 문구 정리

사용자가 제안 문구로 진행을 승인해 `AI 6팀과 겨루는 2분 눈치 싸움`을 `AI가 고른 답을 맞혀보세요`로 변경했다. 게임 이름, 홍보 표시, 2분 게임 표기와 시작 링크는 유지한다. 본문 텍스트와 기존 오류 대체 표시 테스트의 문구 단언을 함께 갱신했다. 동작 변경이 없는 문구 수정으로 새 설계/독립 검토는 추가하지 않고 기존 기능 검토를 재사용한다. 타입 검사, API31/31, 빌드 dry-run, Chromium29/29 통과. 390px 적용 화면에서 새 문구가 잘리지 않고 표시되는 것을 직접 확인했고 320/390/1440px 화면 기록을 갱신했다. 운영 배포는 수행하지 않았다.

## 승인과 변경

2026-12-26 사용자 요청에 따라 추천한 순위 하단 이미지형 배너를 구현한다. baseline `a5fa06f249bfaa02a5fa69e96f73927ed9f2bdb8`, 브랜치 `feat/ai-nunchi-promotion`. 원본 main과 다른 영상 작업 worktree는 변경하지 않았다. 새 문맥 독립 검토는 아래에 실제 결과를 기록한다.

## 최초 이미지 제작 — 아래 재작업으로 대체

내장 image_gen으로 새로 생성했다. 게임 저장소의 `public/og.jpg`는 화풍과 고양이/로봇 캐릭터 참고로만 사용했다. 새 장면을 5:2로 구성하고 문구와 버튼은 HTML에 둔다. 생성 PNG를 cwebp로 1200×480, 품질 86 WebP로 리샘플링했다. 최종 `assets/ai-nunchi-banner.webp` 55,566 bytes. 프로젝트에 동봉하고 빌드가 정적 자산으로 복사한다.

최초 프롬프트:

> Use case: ads-marketing. Asset type: a NEW production illustration for AI 눈치게임's small ranking-widget promotion, wide horizontal exact 5:2 aspect ratio, ideally 1200x480. Reference image is STYLE AND CHARACTER reference only; create a fresh simpler composition, not a crop. Pixel art with crisp large pixel clusters: warm chocolate-brown cozy arcade tabletop, a small group of six colorful friendly toy AI robots on the left sharing a blank blue tile, and one expressive orange tabby cat on the right proudly holding one blank golden tile. Readable joyful competitive scene at only 240px width. Keep characters large, heads and ears fully inside canvas with 8% safe margins. Restrained warm cream, gold, orange, teal palette; subtle warm lighting, simple quiet background with minimal arcade detail. All six small robots should fit as a tight friendly group; cat is the hero with raised paw. NO writing anywhere, NO letters, NO numbers, NO speech bubble, NO logos, NO watermark, NO UI buttons. Brand name and button will be placed separately in HTML below image. Generate only the finished wide illustration, edge-to-edge, no mockup or surrounding interface.

## 최초 구현 독립 변경 검토

네이티브 `collaboration.spawn_agent`로 `promotion_review`를 `fork_turns="none"`으로 실행하고 완료 응답을 받았다. 부모 대화는 전달하지 않았다. AGENTS/호스트 지침까지 제외되었는지는 검증하지 않았으며 그 격리를 주장하지 않는다.

검토자는 AGENTS, EGM Codex 통합 지침과 codebase_details persona, baseline 대비 전체 텍스트 diff, 신규 테스트와 검토 문서, 전체 위젯과 로더 및 빌드/Worker/Playwright 설정을 읽었다. WebP와 3개 promotion 스크린샷, 테스트가 다시 만든 기존 스크린샷도 직접 확인했다. 최종 변경에서는 관계없는 onboarding 및 접힌 preview 재생성 파일은 제외하고 확장 패널 3개와 신규 promotion 3개만 보존했다.

실제 반환: `[✅ LGTM]`, material defects 없음. 선택 설치, 순위 5개와 광고 분리, API origin 자산 로드, 고정 게임 URL, 이미지 실패 대체, 상태 변경과 모바일 배치가 R12와 일치한다고 확인했다. 검토자는 테스트를 다시 실행하지 않았으며 테스트 결과는 작성자가 완료한 명령 실행 증거를 따른다. Safari/iOS 및 운영 배포는 검토 범위 밖이다. 전체 EGM 반복 검토 완료가 아닌 단일 독립 변경 검토 결과다.

## 최초 구현 검증

타입 검사, API 테스트 31/31, 빌드 dry-run, Chromium 브라우저 테스트 29/29 통과. 320/390/1440px 스크린샷 직접 확인 및 300px 컨테이너 넘침 검사 통과. 배포 및 티스토리 실제 스킨 수정은 수행하지 않는다.

## 그림 완성도 재작업 — 2026-12-26

사용자가 그림 완성도를 재질문했고, 빈 파랑/노랑 간판 때문에 문구가 빠진 시안처럼 보이는 문제를 확인했다. 기존 기능 검사는 이미지의 미술적 완성도를 증명하지 못했다. 사용자의 “진행” 승인 후 첫 이미지를 편집 대상으로 내장 image_gen에 전달했다. 두 간판을 모두 제거하고 여섯 로봇과 고양이를 확대했다. 게임 이름과 시작 버튼은 HTML로 유지한다.

최종 `assets/ai-nunchi-banner.webp`: 1200×480, 74,628 bytes. 내장 image_gen의 결과를 cwebp `-q 86 -resize 1200 480`으로 변환했다. 이전 그림은 Git 이력에 보존된다.

최종 편집 프롬프트:

> Use case: precise-object-edit. Edit the provided image into a FINISHED small game advertisement illustration. The current blue and yellow EMPTY SIGNBOARDS are a defect: REMOVE BOTH SIGNBOARDS COMPLETELY, including their borders, rectangular shapes and shadows. Do not replace them with cards, banners, speech bubbles or any new empty panel. Recompose the scene so the orange tabby cat and the six colorful toy robots are the main content, their cheerful faces large and clearly readable at a rendered width of 240px. Keep exactly six robots (red, blue, yellow, green, pink, teal) tightly grouped on the left and one orange cat with red collar and gold bell on the right, raising its paw playfully towards them. Show robot bodies and the cat's white chest where the signs used to be; a narrow natural wooden tabletop only along the very bottom. Make characters occupy about 80 percent of image height, with ears/antennae/hands fully in frame. Preserve the cute crisp pixel-art game identity, warm chocolate arcade lighting and restrained gold accents. Background should be simple, finished and low-detail, no large empty region and no central divider. Output a wide EXACT 5:2 horizontal 1200x480 composition. No text, no numbers, no lettering, no logos, no watermark, no UI buttons, absolutely NO signs/placards/empty rectangles anywhere. Game name and start button are already separate HTML below this image.

재검증: 타입 검사, API 31/31, 빌드 dry-run, Chromium 29/29 모두 통과. 320/390/1440px 실제 화면에서 여섯 로봇과 고양이 얼굴, 귀와 안테나가 이미지 안에 들어오는 것과 빈 간판이 없는 것을 직접 확인했다. 300px 컨테이너의 넘침 검사도 통과했다. 소스 WebP와 정적 빌드 WebP의 SHA-256이 동일한 것을 확인했다.

독립 시각 검토: 네이티브 `collaboration.spawn_agent`의 `banner_art_review`를 `fork_turns="none"`으로 실행하고 실제 완료 응답 `[✅ LGTM]`을 받았다. 검토자는 수정 체크리스트, 설계/작업/검증 문서, 전체 텍스트 diff, 이전/새 WebP와 여섯 스크린샷을 읽고 직접 비교했다. 빈 간판과 대체 빈 패널이 없고 정확히 여섯 로봇과 한 고양이가 있으며 얼굴/귀/안테나/손이 잘리지 않음을 확인했다. 320px에서도 캐릭터와 표정이 구분되고 홍보 표시, 설명과 CTA가 읽힌다고 평가했다. 중요 지적 없음. 검토자는 테스트를 재실행하지 않았고 Safari/iOS, 운영 배포 및 별도 원본 게임 OG를 검사하지 않았다. 대화 문맥을 제외한 호스트 지침의 격리는 검증하지 않았다.
