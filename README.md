# 강정민 포트폴리오 (Next.js)

이력서(v2.2) 내용을 기반으로 실제 경력·프로젝트 정보를 채운 개인 포트폴리오입니다.

## 페이지 구조

### `/` — 홈 (`app/page.js`)

첫 화면 하나뿐인 페이지입니다(12-03). 위쪽 헤더 · 푸터 · 아래 탭 없이 창을 꽉 채우고,
배경에 강조색 #39c5bb 를 10% 안팎으로 옅게 깝니다.

- `Hero.js` — 큰 직무명(`profile.role`)과 이름(`profile.tagline`), 그 아래 오른쪽에 폴더 셋.
  폴더는 기술 스택과 교육 · 프로젝트 · 이력서와 연락처 페이지로 가는 링크입니다(목록은 `portfolioData.js` 의 `navItems`).
  왼쪽 작은 글은 `heroFoldersLabel`. `heroChecklist` 에 문장을 넣으면 이름 아래 체크 목록으로 뜹니다(지금은 비어 있음).
  모바일(760px 이하)에서는 폴더 셋이 한 줄에 놓입니다.

예전에는 한 페이지에 히어로(+`profile.json` 터미널 패널) → 기술 스택 → 프로젝트 → 교육 → 이력서와 연락처를
쌓았습니다. 그 구성은 `claude/portfolio-homepage-pdf-audit-82a280` 가지에 있습니다.

### `/skills` · `/projects` · `/about` — 폴더가 여는 페이지

홈의 폴더 하나가 페이지 하나입니다(12-03 — 12-21 에 기술 스택 · 교육을 한 페이지로 묶어 넷 → 셋). 셋 다 `app/components/SubPage.js` 틀(섹션 · 푸터 · 아래 탭)을
쓰고, 탭 제목은 `navItems` 의 이름으로 만듭니다(예: ‘기술 스택과 교육 | 강정민’). 섹션은 `app/components/` 의 같은 이름 컴포넌트입니다.

- `/skills` → `Skills.js` + `Education.js` — 기술 스택과 교육. 위는 기술 스택, 카드 한 장 안에 분류마다 한 줄 — 왼쪽은 분류 아이콘과 이름, 오른쪽은 기술별 색 배지
  (색은 `portfolioData.js` 의 `skillColors`, 없는 기술은 회색). 배지 앞 로고는 `app/data/skillIcons.js`(Simple Icons, CC0 —
  Git 로고만 CC BY 3.0 이라 푸터에 출처를 적습니다)
  그 아래 교육 타임라인(`#education`). 예전 주소 `/education` 은 `next.config.mjs` 에서 `/skills#education` 으로 넘깁니다
- `/projects` → `Projects.js` — 왼쪽 프로젝트 목록 + 오른쪽 카드 무대 (썸네일 · 이름 · 한 줄 설명 · 기술 스택).
  카드는 한 장씩 보입니다: 목록을 누르거나, 무대 위에서 휠 한 번에 한 장 넘어갑니다(첫 · 끝 장에서는 페이지가 이어서 스크롤).
  860px 이하에서는 목록이 위쪽 칩 줄이 되고 카드는 가로로 넘깁니다
- `/about` → `About.js` — 이력서와 연락처. ‘이력서 전문 보기’(`/resume`)와 GitHub 두 카드를 같은 크기로 나란히(1:1) 둡니다.
  카드 문구와 주소는 `portfolioData.js` 의 `aboutCards`. 그 아래 연락처 줄(이메일 · 위치 · 메일 보내기, `aboutContact`)이
  있고 `#contact` 가 이 줄을 가리킵니다 — 따로 있던 연락처 섹션(`Contact.js`)은 11-30 에 여기로 합쳤습니다
- `Process.js` — 진행 방식 3단계. 어느 페이지에도 넣지 않아 지금은 안 보입니다

### `/resume` — 이력서 전문 (`app/resume/page.js`)

이력서 PDF(v6)를 그대로 옮긴 한 장짜리 페이지입니다. 첫머리(걸어온 길 · 나아갈 길) ·
핵심역량 표 · 성장 과정 · 스킬 · 프로젝트 4건(Task · Action · Result · Stack) · 기타 경험 ·
교육 이수 순으로 싣고, 하단에서 `public/resume.pdf` 를 열 수 있습니다. 공개
페이지라 연락처 줄과 PDF 양쪽에서 전화번호를 빼고, PDF 에서는 증명사진도 뺐습니다.

### 없는 주소 — `app/not-found.js`

Next.js 기본 영어 404 대신, 같은 바닥글 · 아래 탭에 한국어 안내와 [홈으로] [프로젝트 보기](`/projects`)
버튼을 보여 줍니다. 문구는 `portfolioData.js` 의 `notFound` 에 있습니다.

### `/projects/<slug>` — 프로젝트 상세 (`app/projects/[slug]/page.js`)

`app/data/projects.js` 의 항목마다 정적 생성합니다 (현재 `arcade-finder`,
`petmedisearch`, `one-line-desk`, `bandit`, `outsourcing`). 순서는 가장 중요하게 본 것 ·
PAAR(목차 이름 ‘문제 · 분석 · 행동 · 결과’) · 트러블슈팅 · 데이터 흐름 · 진행한 작업 · 작동 화면 · 배운 것이고,
데이터가 있는 블록만 그리고 목차도 그에 맞춰 만듭니다. 맨 위 ‘프로젝트 목록’ 링크는 `/projects` 로 돌아갑니다. PAAR 는 문제(왜 중요했나) · 분석(어떤 선택지를 견주고 왜 골랐나) ·
행동(어떤 트레이드오프를 관리했나) · 결과(어떤 자료로 검증했나) 네 단계이고, 글자 밑에 영문 단어(`en`)를 작게 적습니다. 결과는 핵심 수치를 목록으로 적은 뒤 바로 아래 트러블슈팅으로 이어 줍니다.
결과의 성능 표(`perf`)와 작업 기록(`timeline`)은 데이터는 남기고 페이지에서 주석 처리해
두었습니다. 결과 수치판(`metrics`)은 지웠습니다.

### `/projects/arcade-finder/viewport-culling` · `/projects/arcade-finder/server` — 딥다이브

오락실 파인더 상세의 트러블슈팅 카드 아래 ‘자세히 보기’ 링크(`troubles[].more`)로 들어오는 페이지입니다.
클라이언트(뷰포트 컬링)와 서버(부하 시험 · 보안 · 출시 감사 · Prisma 이관 · 실서버)
두 편이고, 둘 다 `app/components/DeepDive.js` 가 그립니다. 맨 위에는 상세 페이지에서
그 페이지로 링크한 성능 표(`perf[].href` 가 데이터의 `path` 와 같은 표)를 다시 싣습니다.

### 페이지 밖

- `app/layout.js` — 루트 레이아웃, 메타데이터
- `app/globals.css` — 컬러 토큰 · 타이포 · 전 섹션 스타일
- `app/components/TabBar.js` — 아래 탭. 위쪽 헤더 대신 홈을 뺀 모든 페이지에 붙습니다(12-03).
  맨 앞 ‘홈’(`homeItem`) + 홈 폴더와 같은 칸 셋(`navItems`)이고, 지금 보고 있는 페이지 칸에 표시가 붙습니다(상세 · 딥다이브는 ‘프로젝트’).
  PC 에서는 화면 아래 가운데에 뜬 막대, 760px 이하에서는 아래에 꽉 찬 줄(긴 이름은 `short` 로 줄임)입니다
- `app/components/Folder.js` — 폴더 그림(직접 그린 SVG). 홈 폴더와 아래 탭이 함께 씁니다.
  `HomeIcon.js` 는 홈 칸 그림이고 지금은 폴더 그림을 그대로 씁니다 — 홈 전용 그림이 생기면 이 파일만 바꿉니다
- `app/components/Footer.js` — 홈을 뺀 모든 페이지 공통. 아이콘 출처(`footerCredit`) · 맨 위로
- `app/components/Reveal.js` — 스크롤 시 등장하는 공용 애니메이션 래퍼
- `public/projects/<slug>/` — 카드 썸네일 · 작동 화면 스크린샷

## 내용을 고치는 곳

- **프로필 · 기술 스택 · 교육 · 페이지 목록**: `app/data/portfolioData.js`
  - `navItems` 하나가 홈 폴더 · 아래 탭 · 각 페이지 탭 제목을 정합니다. 칸을 더하면 `app/<경로>/page.js` 도 함께 만드세요.
  - 이력서 페이지의 기술 목록(`resume.js`)은 기술 스택과 같은 `skillGroups` 에서 만들어집니다. 한 곳만 고치면 둘 다 바뀝니다
    (공개 PDF 는 저장소 밖 원본 HTML 에서 따로 인쇄하므로 함께 맞추세요).
- **이력서 페이지**: `app/data/resume.js`
  - 내려받기용 PDF 는 `public/resume.pdf` 입니다. 이력서를 새로 쓰면 두 곳을
    같이 맞추세요.
- **프로젝트**: `app/data/projects.js`
  - `group` 이 프로젝트 섹션의 묶음을 정합니다: `personal`(개인) · `team`(팀) ·
    `outsourcing`(외주). 빠뜨리거나 모르는 값이면 개인 프로젝트로 들어갑니다.
  - `star` 는 S 문제 상황 · T 목표 · A 해결 과정 · R 결과 네 단계입니다. 단계마다 `title` 과
    `body` · `points` 를 씁니다. 해결 과정과 결과는 `points` 로 한 줄씩 적습니다.
  - `focus` 는 그 프로젝트에서 가장 중요하게 본 것 한 가지(`title` · `body`)로, 제목 아래 상자에 나옵니다.
  - `ui` 는 화면에 쓴 UI 라이브러리입니다. `libs[]`(name · use)는 이름 태그와 쓴 자리로,
    쓰지 않았으면 `note` 한 줄로 적습니다. 원본 저장소의 import 를 보고 적습니다.
  - 상세 페이지에서 프로젝트와 상관없이 같은 문구(목차 이름 · 트러블슈팅 머리 등)는 `detailCopy` 에 있습니다.
  - `gallery[].tech` 는 작동 화면마다 붙는 기술 설명이고, 상세 페이지에서
    펼쳐 둔 ‘구현 메모’ 로 렌더합니다. 가로 화면은 캡션 → 화면(패널 폭 전체) → 구현 메모 순서로 쌓고,
    세로 화면(`galleryPortrait`)은 화면 옆에 캡션과 구현 메모를 두며 좌우를 번갈아 놓습니다. 한 줄이 `{ text, code }` 인 배열로, `text` 는 쉬운 말 설명입니다.
    `code` 는 원본 저장소 기록(git · 세션 기록)에서 **한 번 이상 개선한 코드면 배열**
    `[개선 전, 개선 후, …]`(화면에 `>` 로 단계마다 한 줄씩)이고, 그 밖에는 기능을 움직이는 코드 한 줄(문자열)입니다.
    (`tech` 를 문자열로 두면 문장마다 한 줄로 나눠 그리고 코드 줄은 없습니다.)
  - 이미지는 `public/projects/<slug>/` 에 두고 경로만 적습니다.
  - `troubles` 는 트러블슈팅입니다. 한 건이 `title` · `problem` · `cause` · `fix` · `result`
    이고, 상세 페이지에서 문제 · 원인 · 해결 · 결과 순서로 렌더합니다(빈 칸은 건너뜁니다).
    내용은 Notion 의 회고 · 작업 기록에서 옮겼습니다.
    `visual` 은 그 아래 시각 자료입니다(`app/components/TroubleVisual.js`). `type: "compare"` 는
    `rows[]`(label · before · after · beforeText · afterText) 를 전 · 후 막대로, `type: "flow"` 는
    `before[]` · `after[]` 단계를 화살표 흐름으로 그립니다. 변화율은 자동 계산하고, 본문 숫자와
    반올림이 어긋나면 행에 `change` 를 적어 덮어씁니다. `more`(href · label)가 있으면 카드 아래에
    자세한 정리(딥다이브)로 가는 링크가 붙습니다.
- **딥다이브**: `app/data/viewportCulling.js` · `app/data/arcadeServer.js`
  - 절(`sections`)마다 블록을 쌓습니다. 블록 종류는 text · list · code · table · note 입니다.
  - 오락실 파인더 수치는 원본 저장소(`Desktop/claude/개인 프로젝트`)의 문서에서 옮긴
    값입니다. 여기서 다시 재지 말고, 파일 머리 주석의 출처를 확인하세요.

## 남은 작업

1. ~~**`app/components/Contact.js`**: 데모 문의 폼을 실제 전송과 연결하기~~ ✅ 2026-11-30 — 폼은 화면에 없었고, 연락처 섹션을 소개에 합치며 파일을 지움
2. **오락실 파인더 저장소 공개**: 현재 GitHub 링크는 프로필 페이지로 연결됩니다.
   저장소를 공개하면 `projects.js` 의 `links` 를 실제 저장소 URL로 바꾸세요.
3. ~~**프로젝트 썸네일**: 외주 프로젝트 카드는 아직 SVG 플레이스홀더입니다.~~ ✅ 2026-11-12
   RANGE(range8.kr) 메인 화면 스크린샷 `public/projects/outsourcing/thumb.jpg` 로 교체했습니다.
4. **컬러/폰트**: `app/globals.css` 최상단 `:root` 변수만 바꾸면 전체 톤이
   바뀝니다 (`--bg-base`, `--accent-blue`, `--accent-cyan` 등).

## 디자인 컨셉

- **타이포**: 제목 · 본문 Pretendard(한글 · 라틴) / 코드 · 태그 · 날짜 Geist Mono (한글은 Pretendard 로 대체)
- **시그니처 요소**: 폴더. 홈 첫 화면의 폴더 셋이 곧 사이트 목차이고, 다른 페이지에서는 아래 탭의
  작은 폴더로 이어집니다(12-03 — 그전에는 히어로의 `profile.json` 터미널 패널).
- **강조색**: #39c5bb 하나. 홈 배경은 이 색을 10% 안팎으로 옅게 깐 그라데이션입니다.
