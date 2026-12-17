// 프로젝트 상세 데이터입니다.
//
// 오락실 파인더의 내용과 수치는 원본 저장소(Desktop/claude/개인 프로젝트)에서 가져왔습니다.
//   - 작업 기록: 저장소 git 로그 85커밋 (2026.08.18 ~ 2026.09.18) + 기획 메모(2026.08.14)
//   - 상태·수치: SSOT.md · PERFORMANCE.md 1~5부 · docs/QA-LAUNCH-READINESS.md · docs/SECURITY.md
//   - 데이터 건수: 개발 DB 직접 조회 (2026.09.18) — 문서마다 수가 달라서 DB 를 정본으로 삼았습니다
//   - 코드 수치: git 추적 파일 기준 집계, 테스트는 vitest 실제 실행 결과 (2026.09.18)
//   - 2026.11.24 대조: main d7b3303 기준으로 (같은 날 저녁 c3dba72 에서 테스트 수만 다시 잼) 결과 수치(채보 · 테스트)와 '남은 것' 네 줄, DOM 노드 기준 표기를 고쳤습니다.
//   - 2026.11.25 대조: main 87eb745(11.25 17:28 — Gemini 모델 정리 · 챗봇 채보 도구 · 글 쓰기 상한 · '정보가 달라요' 제보)까지.
//     테스트 수는 그 커밋 본문 값(1,293 통과 · 4 건너뜀)이고 여기서 다시 돌리지 않았습니다. 이 기능의 작동 화면은 아직 없습니다
//     작업 기록(화면에서 숨김)은 09.18 까지 그대로입니다
//   - 2026.11.27 보강: 트러블슈팅에 '보안 헤더(CSP)가 지도를 막음' 을 더했습니다(원본 de6da6a, 2026.09.15 커밋 본문의 값). 마커 동기화 항목의 DOM 노드에는 '지도 영역' 을 붙였습니다
//
// PetMediSearch 의 내용과 수치는 원본 저장소(Desktop/claude/PetMediSearch-rebuild)에서 가져왔습니다.
//   - 기준 상태: origin/main (8c2de57, 2026.09.18) — 로컬 main 보다 2커밋 앞선 쪽입니다
//   - 작업 기록: git 로그 103커밋 (2026.09.04 ~ 09.18) · 병합 안 된 4커밋은 '남은 것' 으로 적었습니다
//     다만 화면에 적는 날짜는 묶어서 보여 줍니다 — 09.04 · 09.08 은 09.09 로, 09.18 은 09.17 로.
//     커밋 날짜 그대로가 아니므로, 저장소와 대조할 때는 위 실제 범위를 봅니다.
//   - 부하·전송량: docs/LoadTest-2026-09-15.md · CLAUDE.md 1장의 측정 표
//   - '오늘 실측' 으로 적은 값: 2026.09.22 에 origin/main 을 새로 띄워 직접 측정한 것
//     (MySQL 새 컨테이너 · syncData.js 로 시설 재수집 · node --test · API 응답 바이트)
//   - 2026.11.24 대조: origin/main 9adaab0(PR #16, 11.12)까지 반영. QA 수정 9건은 PR #8(09.23)로 병합돼 '남은 것' 에서 뺐고,
//     서버 TypeScript · Prisma 이행(PR #11~#14)을 태그 · 요약에 더했습니다. 시험 수는 PR #16 본문 값(서버 128 중 127 · 화면 74)이고
//     다시 돌리지 않았습니다. 응답 압축은 origin/main 에 여전히 없습니다(git grep). 작동 화면은 09.22 그대로입니다
//   - 작동 화면: 같은 날 그 실행 화면을 390x844 로 찍었습니다
//
// BANDIT 의 내용과 수치는 본인이 쓴 회고록(BANDIT_프로젝트_회고록.pdf, 2026.10.16 작성)에서 가져왔습니다.
//   - 팀 저장소(AX-PJ3/BANDIT)는 여기서 다시 세지 않았습니다. PR · 결정 기록 · 검사 수는 회고록 값입니다
//   - 2026.11.24 대조: 회고 뒤 본인이 병합한 CI(BDT-112, 0a5f373) · 매일 백업(BDT-65)을 남은 것 한 줄에만 반영했습니다.
//     main 브랜치 보호는 gh api 로 '없음'(404)을 확인했습니다
//   - 작동 화면: 2026.10.19 MCP 서버가 내려가 있어 기능은 실행하지 않고, 웹 앱 첫 화면만 찍었습니다
//     (로컬 Chrome 헤드리스 · 새 프로필 · 1600x810, 썸네일은 900x563 로 따로)
//
// 한 줄 데스크의 내용과 수치는 원본 저장소(Desktop/claude/One_line_desk, 공개 mick243/One_line_desk)에서 가져왔습니다.
//   - 기준 상태: main f8521c0 (PR #48, 2026.11.10) · 커밋 163개(병합 제외 106) · 병합한 PR 48개 · 2026.10.25 ~ 11.10
//   - 시험 수: 같은 커밋의 GitHub Actions 실행 결과(공용 179 · 서버 1,150 · 웹 71, 서버는 실제 PostgreSQL 에서도 1,150)
//   - 2026.11.24 대조: 11.20 PR #49(5c869b7) 병합으로 기간 · PR 수 · 시험 수(179 · 1,308 · 86 = 1,573, 같은 CI)만 고쳤습니다.
//   - 2026.11.25 대조: PR #51(11.25 서버·운영 검토 후속) · #55(11.25 자동화 14건과 '오늘 우리 팀')까지 병합 51개.
//     시험 수는 #55 병합 커밋 183857b 의 GitHub Actions 결과(공용 182 · 서버 1,336 · 웹 90 = 1,608, 서버는 실제 PostgreSQL 에서도 1,336).
//     작동 화면 10 · 11 은 #55 작업 세션이 로컬 개발 서버(가상 자료)에서 찍은 800x562 다크 테마 화면을 그대로 실었습니다
//     코드 수치 · ADR · 전후 비교 · 작동 화면 01 ~ 09 는 f8521c0 기준 그대로입니다
//   - 코드 수치: git 추적 파일 집계(시험 제외 TS/TSX 261개 44,147줄, 시험 102개 22,105줄) · ADR 29개(docs/ADR.md)
//   - 전후 비교: 각 줄의 원래 커밋 본문과 회의록에서 하나씩 다시 찾아 맞췄습니다(dc4dc12 · c1af39f · ace523a · ae77844 ·
//     7736ba9 · 배포준비회의 A1 · ADR-21)
//   - 정답률 표의 숫자는 AI 가 아니라 낱말 규칙이 맞힌 수입니다. AI 칸은 11.06 이후 다시 측정하지 않았습니다
//   - 작동 화면: 2026.11.10 로컬 개발 서버(가상 자료)에서 1600x810 로 찍었습니다. 예약 · 게시는 확정하지 않고
//     확인 시트 · 미리보기까지만 열었습니다. 공유 시연 서버는 쓰지 않았습니다
//   - 시연 링크: 가상 자료만 돌아가는 시연이라 2026.11.10 사용자 결정으로 실었습니다(웹 Vercel → API Fly.io)
//   - 싣지 않은 것: 시연의 보안 상태, 개발용 비밀 값, 검토 문서의 세부 약점
//
// group 은 프로젝트 섹션의 묶음입니다 — "personal" 은 개인, "team" 은 팀, "outsourcing" 은 외주.
//
// 상세 페이지 순서: 가장 중요하게 본 것(focus) → STAR → 트러블슈팅 → 데이터 흐름 → 작동 화면 → 배운 것.
//   - star     : PAAR. P 왜 중요했나 · A 어떤 선택지를 견주고 왜 골랐나 · A 어떤 트레이드오프를 관리했나 · R 어떤 자료로 검증했나.
//                en 은 글자 밑의 영문 단어입니다. Result 는 성능 표 대신 points 로 핵심 수치만 적습니다.
//                (성능 표 perf 는 상세에서 주석 처리돼 있고, 딥다이브 페이지가 같은 데이터를 씁니다.)
//   - focus    : 이 프로젝트에서 정말 중요하게 생각한 것 한 가지.
//   - ui       : 화면에 쓴 UI 라이브러리(libs)와 쓴 자리. 쓰지 않았으면 note 한 줄. 원본 저장소의 import 로 확인했습니다(2026.11.13).
//   - troubles : more 가 있으면 카드 아래에 자세한 정리로 가는 링크가 붙습니다.

// 상세 페이지에서 프로젝트와 상관없이 같은 문구입니다.
export const detailCopy = {
  starToc: "문제 · 분석 · 행동 · 결과",
  focusLabel: "이 프로젝트에서 가장 중요하게 본 것",
  uiLabel: "UI 라이브러리",
  troublesTitle: "트러블슈팅",
  troublesLink: () => "트러블슈팅",
  screensDesc: "화면 아래 ‘구현 메모’에 핵심 코드와 개선 전후(− / +)를 붙였습니다.",
};

export const projects = [
  {
    slug: "arcade-finder",
    name: "오락실 파인더",
    group: "personal",
    period: "2026.08 ~ 2026.09 후 지속적으로 보수중",
    updated: "2026.11.25",
    thumbnail: "/projects/arcade-finder/thumb.jpg",
    // 홈 카드에서 반복 재생하는 무음 실행 영상(11-30, 지도 확대 · 이동 · 축소 11초 · 0.9MB). 없으면 thumbnail 만 씁니다.
    video: "/projects/arcade-finder/demo.mp4",
    // 홈 프로젝트 카드에 쓰는 한 줄 설명과 대표 성과입니다.
    cardSummary: "리듬게임 유저를 위한 오락실 지도와 실시간 제보 서비스",
    hero: "/projects/arcade-finder/01-map.jpg",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "k6", "Prometheus", "Grafana", "Vitest"],
    // type(상세 제목 아래 '개인 프로젝트 (1인 개발)' 줄)과 focus(가장 중요하게 본 것)는 2026.11.15 사용자 요청으로 뺐습니다.
    role: "기획, 프론트엔드, 백엔드, 데이터 수집, 성능 측정 전 과정",
    summary:
      "지도에서 오락실을 찾고, 실시간 제보로 대기 상황을 확인하고, 내 위치에서 갈 만한 오락실을 골라 주는 위치 기반 서비스",
    links: [{ label: "GitHub 저장소", href: "https://github.com/mick243/PrivateProject" }],

    ui: {
      libs: [
        { name: "Tiptap", use: "게시글 편집기 (본문은 JSON 문서로 저장)" },
        { name: "Naver Maps JS SDK", use: "지도와 직접 만든 마커 오버레이" },
      ],
    },

    star: [
      {
        key: "P",
        en: "Problem",
        label: "문제",
        title: "오락실에 도착하기 전에는 내가 하는 게임이 있는지, 가서는 대기 인원이 있는지 알 수 없었습니다",
        body: [
          "리듬게임 \"Pump it up\"을 하려고 오락실을 찾을 때, 지도에서 \"오락실\"만 검색하면 위치는 나오지만 내가 하는 게임이 있는지는 알기 어려웠습니다. 게임이 있어도 기체 상태와 대기 인원은 직접 가서 봐야 알 수 있었습니다.",
          "\"Pump it up\"뿐 아니라 다른 리듬게임에서도 같은 문제가 있었습니다.",
          "오락실을 찾는 유저들이 대기 상황, 기체 보유 상황, 기체 상태를 제보로 모아 두고, 방문 전에 확인해 날짜나 시간을 조정하면 헛걸음하지 않게 됩니다. 현재 위치에서 가기 가장 알맞은 오락실을 찾아 주는 서비스를 목표로 했습니다.",
          "유저들이 자발적으로 제보를 이어 가게 할 방법은 아직 고민 중입니다.",
        ],
      },
      {
        key: "A",
        en: "Analyze",
        label: "분석",
        title: "서버 · 목록 · 캐시 · 지도를 하나씩 측정해 병목에서 뺐습니다",
        points: [
          "서버: 느린 쿼리 · 반경 검색 · Node CPU · Postgres 용량을 하나씩 측정해 병목에서 뺐고, 부하 중 DB 연결 수가 상한에 그대로 붙어 있어 연결 풀을 원인으로 좁혔습니다.",
          "목록 총계: 목록과 총계를 한 쿼리(COUNT(*) OVER)로 합쳐 봤지만, 글 5만 건에서 5.9ms → 141.4ms로 24배 느려져 되돌렸습니다. 둘을 나누고 총계만 캐시하는 쪽을 골랐습니다.",
          "캐시: Next의 unstable_cache는 요청 밖에서 돌아가는 테스트 6건을 깨뜨려 쓰지 않았습니다. 응답째 캐시하면 다른 사람의 투표가 섞여 나가므로, 게임 · 레벨 같은 참조 데이터를 읽는 함수에만 걸었습니다.",
          "지도: 지도를 끌어 옮기는 동안 매 프레임 다시 맞추는 방식 대신, 지도가 멈춘 뒤(idle) 한 번만 화면 안 마커를 고르는 방식을 골랐습니다. 마커를 떼는 비용이 개당 1.66ms라 떼지 않고 모아 두었다가 다시 씁니다.",
        ],
      },
      {
        key: "A",
        en: "Action",
        label: "행동",
        title: "풀 상한은 30, 참조 캐시는 5분, 지도는 멈춘 뒤 30~70ms로 정했습니다",
        points: [
          "풀 상한: 30과 50의 평균 처리량은 378 · 376회/초로 같았지만 편차가 3.2% · 20.5%였습니다. 더 빠르지 않다면 덜 흔들리고 DB 연결 여유가 남는 30을 골랐습니다.",
          "캐시: 참조 데이터는 5분 동안 캐시해, 스크립트로 기종을 더하면 화면에 최대 5분 늦게 반영되는 것을 받아들였습니다.",
          "지도: 지도가 멈춘 뒤 30~70ms 동안 마커를 맞추는 비용을 받아들이고, 처음 622ms 동안 화면이 멈추던 것을 없앴습니다.",
          "압축 · 보안: 서버가 멈추지 않게 비동기 압축만 쓰고 brotli는 4단계로, 1,400B 미만은 압축하지 않았습니다. 로그인 제한으로 남의 계정이 10분 잠길 수 있는 것은 감수했고, 세션을 localStorage로 옮기는 것은 보안이 낮아져 하지 않았습니다.",
          "감시: 메모리 1GB 실서버에는 지표 수집기(Prometheus agent)와 exporter만 두고, 그래프와 알림은 Grafana Cloud로 넘겼습니다. 알림 규칙 12개를 걸었고, 디스크 경고가 실제로 울려 메일로 받았습니다.",
        ],
      },
      {
        key: "R",
        en: "Result",
        label: "결과",
        title: "지도 첫 마커 622ms → 156ms, 서버 응답 p95 287 → 39ms",
        body: "브라우저 성능 탭과 직접 만든 지도 계측 화면(/?perf=1), k6 부하 시험, EXPLAIN ANALYZE로 고치기 전과 후를 같은 조건에서 측정했습니다.",
        points: [
          "지도 첫 마커 그리기 622ms → 156ms(−75%), DOM 노드 7,462 → 1,902개",
          "가상 사용자 20명 기준 서버 응답 287ms → 39ms(−86%, 요청 100번 중 95번이 끝나는 시간)",
          "지도 데이터 응답 1.2MB → 90KB(−92.6%), 월 전송량 추정 165GB → 14GB",
          "오락실 926곳 · 채보 29,178개를 실데이터로 채웠고, 자동 테스트 1,297건 중 1,293건이 통과합니다(4건은 건너뜀, 실패 0).",
        ],
      },
    ],

    // 2026.11.24 기준. 데이터 건수는 개발 DB 읽기 전용 조회입니다. 테스트 수는 11.25 main(87eb745) 커밋 본문 값입니다(11.24 c3dba72 실측은 1,252 중 1,248).
    // 나무위키 보유 기종 · 영업시간과 신고 · 차단은 main 에만 있고 운영 DB 에는 아직 반영 전입니다(원본 SSOT 11-21 · R26).
    // dataflow : 목록 보기와 흐름도 보기가 함께 씁니다. node.kind(entity · process · store)가 없으면 칸으로 모양을 정합니다.
    dataflow: {
      desc: "지도 마커를 읽는 길, 제보를 쓰는 길, AI와 데이터 수집 길을 나눠 그렸습니다. 번호는 성능을 고친 자리입니다.",
      lanes: [
        { key: "client", label: "화면 (브라우저)" },
        { key: "server", label: "서버 (Next.js)" },
        { key: "store", label: "저장소 · 외부" },
      ],
      nodes: {
        map: { label: "지도 화면", lane: "client", note: "목록을 받아 마커를 그리고, 제보 · 리뷰를 입력" },
        api: { label: "API 라우트", lane: "server", note: "조회 · 제보 처리, 응답 압축" },
        pool: { label: "Prisma · pg 풀", lane: "server", note: "커넥션 풀, 참조 데이터는 5분 메모리 캐시" },
        collector: { label: "수집 스크립트", lane: "server", note: "사람이 직접 실행하는 적재 배치" },
        db: { label: "PostgreSQL", lane: "store", note: "오락실 · 기종 · 제보" },
        naver: { label: "Naver Maps", lane: "store", kind: "entity", note: "지도 타일과 SDK" },
        gemini: { label: "Gemini API", lane: "store", kind: "entity", note: "챗봇 · 리뷰 요약 · 기종 추정" },
        sources: { label: "외부 원천 API", lane: "store", kind: "entity", note: "네이버 지역검색 · 지오코딩, 공공데이터포털" },
      },
      paths: [
        { name: "마커 읽기", steps: ["map", "좌표 · 반경 · 검색어", "api", "목록 쿼리", "pool", "반경 검색(TypedSQL)", "db"] },
        { name: "응답", steps: ["api", "brotli 압축 JSON", "map"] },
        { name: "지도 그리기", steps: ["naver", "지도 타일 · SDK", "map"] },
        { name: "제보 쓰기", steps: ["map", "제보 JSON", "api", "제보 · 보유 기종 한 트랜잭션", "db"] },
        { name: "AI", steps: ["map", "기종 추정 · 챗 질문", "api", "요청(하루 한도)", "gemini"] },
        { name: "데이터 수집", steps: ["sources", "오락실 목록 · 좌표", "collector", "upsert", "db"] },
      ],
      fixes: [
        {
          node: "map",
          text: "화면 범위(여백 20%) 안 마커만 그리고 빠진 마커는 최대 200개까지 숨겨 두었다 다시 써서 초기 마커 동기화 622ms → 156ms",
        },
        {
          node: "api",
          text: "가입자 1만 규모 시드로 다시 측정해 찾은 실제 병목, 압축 안 된 1.2MB 응답에 brotli 적용 → 90KB",
        },
      ],
      note: "화면 범위는 브라우저에서만 자릅니다. 서버는 좌표 · 반경 기준 목록을 보내고, 지도에 필요한 칸만 보내도록 줄이는 일은 남아 있습니다.",
    },
    perf: [
      {
        title: "클라이언트: 뷰포트 컬링 전후",
        // 제목을 누르면 딥다이브로 갑니다 (app/projects/arcade-finder/viewport-culling).
        // badge 는 제목 옆에 붙어 "눌러 볼 것이 있다" 를 알립니다.
        href: "/projects/arcade-finder/viewport-culling",
        badge: "수정 내용 보기",
        rows: [
          { what: "초기 마커 동기화", sub: "단일 블로킹 작업", was: "622 ms", now: "156 ms", delta: "−75%" },
          { what: "draw() 호출", sub: "로드 시 누적", was: "1,449회, 68 ms", now: "337회, 20 ms", delta: "−77%" },
          { what: "강제 스타일과 레이아웃", sub: "Forced synchronous layout", was: "6,445 ms", now: "2,397 ms", delta: "−63%" },
          { what: "JS 힙", sub: "Heap snapshot", was: "23.68 MB", now: "14.32 MB", delta: "−40%" },
          { what: "DOM 노드", sub: "지도 영역", was: "7,462", now: "1,902", delta: "−75%" },
        ],
        extra: "지도 라벨을 상시 렌더에서 호버 · 클릭 시 렌더로 바꾼 것만으로 Layout −14%, Recalculate Style −20%.",
      },
      {
        title: "서버: k6, 프로덕션 빌드",
        // 제목 옆 배지를 누르면 서버 작업 정리로 갑니다 (app/projects/arcade-finder/server).
        href: "/projects/arcade-finder/server",
        badge: "서버 작업 보기",
        rows: [
          { what: "20 VU p95", sub: "1부, 풀 30 + 캐싱 + 총계 분리", was: "287 ms", now: "39 ms", delta: "−86%" },
          { what: "200 VU p95", sub: "2부, 프로세스 1 → 8", was: "1.34 s", now: "87 ms", delta: "−94%" },
          { what: "/api/arcades 응답 크기", sub: "4부, brotli 압축", was: "1,224,603 B", now: "90,434 B", delta: "−92.6%" },
          { what: "세션당 수신", sub: "목표 부하 ×10", was: "1,286 KB", now: "107 KB", delta: "−91.7%" },
          { what: "월 대역폭", sub: "DAU 3,000, 실측 기반", was: "165 GB", now: "14 GB", delta: "−92%" },
          { what: "만료 제보 정리", sub: "읽기마다 전체 스캔 → 인덱스", was: "3.81 ms", now: "0.46 ms", delta: "−88%" },
          { what: "목표 부하 p95", sub: "1 → 2 프로세스, 풀 10", was: "159 ms", now: "99 ms", delta: "−38%" },
        ],
        extra:
          "기준은 가입자 10,000 · DAU 3,000 → 평시 피크 3.4 req/s · 동시 54명입니다. 1프로세스가 목표의 20배(69.7 req/s)에서 실패 0% · p95 159ms 였고, 천장은 서버가 아니라 부하 생성기의 VU가 먼저 바닥나 찾지 못했습니다.",
      },
    ],

    // 작업 기록 — 저장소 git 로그(85커밋)를 날짜순으로 묶었습니다. 날짜는 커밋 날짜입니다.
    timeline: [
      {
        phase: "발표까지 11일",
        range: "2026.08.14 ~ 08.24",
        summary: "기획 메모 한 장에서 시작해 파인더 · 서열표 · 커뮤니티 · 계정 · 챗봇이 도는 상태로.",
        entries: [
          {
            date: "08.14",
            title: "기획 메모 두 줄과 첫 마이그레이션",
            desc: "‘내 주변 오락실 지도’와 ‘리듬게임 커뮤니티’. 위치 · 보유 기종은 마스터로, 대기 · 컨디션은 제보 로그로 나누는 구조를 여기서 정했습니다.",
          },
          {
            date: "08.18",
            title: "초기 커밋 · 테스트 인프라",
            desc: "오락실 파인더 + 커뮤니티 골격. Vitest + v8 커버리지 기준선(52건). 대기 인원 ‘12명+’ 센티넬로 상한과 초과를 분리. 펌프 현행 수록곡 704곡.",
          },
          {
            date: "08.24",
            title: "실데이터 파이프라인",
            desc: "네이버 지역검색 + 공공데이터 수집 · 교차검증. 유령 데이터 약 700곳을 3차에 걸쳐 삭제, 좌표를 건물 중심으로 재설정.",
          },
          {
            date: "08.24",
            title: "계정 · 챗봇 · 서열표 · 커뮤니티",
            desc: "회원가입과 Google · 카카오 · 네이버 OAuth(PKCE). Gemini + 도구 호출 4종 챗봇. 펌프 서열표 S1~S6 실데이터와 전곡 채보 4,466. Tiptap 편집기와 사진 · 동영상 첨부(JSON 문서 저장).",
          },
          {
            date: "08.24",
            title: "모바일 동작 개편 · 뷰포트 컬링",
            desc: "860px 이하에서 세로 스택, 목록 탭은 지도 이동까지만. 화면 밖 마커는 만들지 않게 해 초기 동기화 622ms → 156ms.",
          },
          {
            date: "08.24",
            title: "PGlite → PostgreSQL 18 이관, 그리고 DB 사고",
            desc: "이관 도구를 만들고 같은 날 개발 DB가 통째로 지워졌습니다(오락실 1,444 → 8). PGlite 백업에서 복구. 이후 작업 전 백업이 규칙이 됐습니다.",
          },
          {
            date: "08.24",
            title: "k6 부하테스트 · 발표",
            desc: "스모크 / 부하 / 한계 시나리오. 기준선 20 VU p95 287ms, 200 VU 천장 244 req/s. 이 상태로 발표.",
          },
        ],
      },
      {
        phase: "성능 1 ~ 3부",
        range: "2026.08.25 ~ 09.09",
        summary: "병목을 측정으로 짚고, 지표가 거짓말한 이유를 풀었습니다.",
        entries: [
          {
            date: "08.25",
            title: "조회 성능 1부: 풀 상한이 병목이었습니다",
            desc: "pg_stat_activity에서 커넥션이 정확히 상한에 붙어 있었습니다. 풀 30 · 참조 데이터 캐싱 · listPosts 목록/총계 분리로 20 VU p95 287 → 39ms(−86%).",
          },
          {
            date: "08.26",
            title: "글 5만 건 대비",
            desc: "COUNT(*) OVER() 한 쿼리(141ms)를 되돌리고 목록 + 별도 COUNT(5.9ms) + 총계 캐시. 인기글 정렬 · 검색 인덱스 추가.",
          },
          {
            date: "09.03",
            title: "검색 · 지우기 버튼, dev 포트 autoPort",
            desc: "작은 UI 정리. 이 브랜치의 검색 기능은 뒤에 main 쪽 구현으로 대체됐습니다.",
          },
          {
            date: "09.09",
            title: "사운드 볼텍스 서열표",
            desc: "8단 등급 체계 · 난이도 축 · Lv17 채보 681개. 서열표 두 번째 기종.",
          },
          {
            date: "09.09",
            title: "계측(Pulse) · /api/health: 지표를 셋으로 쪼갰습니다",
            desc: "‘SELECT 1 하나짜리 라우트가 p95 3초’. 대기 · 실행 · 루프로 나눠 보니 DB는 0.1ms, 범인은 22코어 중 1개만 쓰던 노드였습니다. 게다가 측정하고 있던 서버는 next dev 였습니다.",
          },
          {
            date: "09.09",
            title: "성능 2 · 3부: 프로세스와 왕복",
            desc: "프로세스 1 → 8로 200 VU p95 1.34s → 87ms. 글 상세 3왕복을 CTE + json_agg로 1왕복에. 고정 공지는 UNION ALL로 목록과 한 번에. 풀 상한 30은 재측정 뒤 유지.",
          },
        ],
      },
      {
        phase: "목표를 세우고 다시 측정하다",
        range: "2026.09.10 ~ 09.11",
        summary: "‘좋아 보이는 숫자’를 버리고 사용자 수 기준으로 전부 다시 깔았습니다.",
        entries: [
          {
            date: "09.10",
            title: "프로젝트 SSOT",
            desc: "브랜치 7개 · 개발 DB · 문서 전수를 한 문서로. 병합 안 된 perf 브랜치 12커밋을 main에 올리고, 빈 워크트리와 브랜치를 정리.",
          },
          {
            date: "09.11",
            title: "부하 기준을 목표 사용자 수 위에",
            desc: "가입자 10,000 · DAU 3,000 → 평시 피크 3.4 req/s · 동시 54명. 8프로세스 · 풀 88 권고는 목표의 162배였고, 2프로세스 · 풀 10으로 내렸습니다. p95 SLO도 500 → 200ms로 조였습니다.",
          },
          {
            date: "09.11",
            title: "API 응답이 압축되지 않고 있었습니다",
            desc: "/api/arcades 1.2MB가 헤더 없이 나가고 있었습니다. 비동기 brotli(q4)로 90KB, 월 대역폭 165GB → 14GB. localhost에서 지연만 재느라 한 달 동안 아무도 못 본 병목.",
          },
          {
            date: "09.11",
            title: "빈 DB 기준선 무효 · 쿼리 전수 점검",
            desc: "목표 규모 시드를 별도 DB에 깔고 측정하니 같은 부하에서 p95 22 → 152ms. /api/arcades 한 쿼리가 44,042 버퍼(나머지 합보다 큼). 집계를 오락실마다 하지 않고 한 번만. 만료 제보 정리 3.81 → 0.46ms.",
          },
          {
            date: "09.11",
            title: "보안 2건: 있는 줄 알았던 방어",
            desc: "로그인 시도 제한이 위조 가능한 X-Forwarded-For로 세어져 무력했습니다. 쓰기 경로 18곳의 신원을 본문 playerId에서 세션 쿠키로. 지침서(GUIDELINES.md)에 판단 규칙과 근거를 남겼습니다.",
          },
        ],
      },
      {
        phase: "점검",
        range: "2026.09.13 ~ 09.15",
        summary: "읽기 전용 QA 감사로 Blocker 9개를 찾아 닫고, 홈 · 인증 · PWA를 얹었습니다.",
        entries: [
          {
            date: "09.13",
            title: "QA: Blocker 9",
            desc: "약관 · 처리방침 · 탈퇴, advisory lock 마이그레이션, 폴백 시 /api/health 503, 챗봇 · 제보 사용량 한도, 에러 화면 4종, 지도 SDK 인증 실패 폴백.",
          },
          {
            date: "09.13",
            title: "보안 헤더 · 세션 회수 · PWA",
            desc: "CSP와 보안 헤더 5종, 오픈 리다이렉트 차단, 업로드 구간 요청을 스트림으로, 참조 데이터 ETag. token_epoch로 세션 회수(라우트 19곳 · 호출 31곳 await). 매니페스트 · 서비스 워커 · 오프라인 안내. 전체 점검 API 72건 · 화면 10개 · 500 응답 0건.",
          },
          {
            date: "09.14",
            title: "다크 테마 · EZ2DJ 서열표",
            desc: "커뮤니티 탭 UI와 다크 테마. EZ2DJ 6th · 7th TRAX 서열표: 버전 · 난이도(EZ · NM · HD · SHD) · 미상 레벨 축을 스키마에 추가. 서열표 세 번째 기종.",
          },
          {
            date: "09.15",
            title: "홈 신설 · 이메일 인증 · CSP가 지도를 막고 있었다",
            desc: "/ 를 소식 배너 + 갈림길로, 파인더는 /finder로. 가입 이메일 인증과 로그인 실패 잠금. CSP가 네이버 지도 SDK를 막고 있었습니다. 스킴과 도메인 둘 다 틀렸습니다.",
          },
          {
            date: "09.15",
            title: "AI 기종 추정: 제보의 마중물",
            desc: "926곳 중 기종이 등록된 곳이 3곳. 추정을 별도 테이블에 두고 점선 상자로 ‘확정 아님’을 형태로 표시. responseSchema와 googleSearch를 함께 주면 검색이 조용히 안 돈다는 걸 발견해 2단계로 나눴습니다.",
          },
          {
            date: "09.15",
            title: "운영: 소식 동기화 · 클러스터 · CI",
            desc: "펌프 · 사볼 공식 공지를 매일 갱신하는 스케줄러. 2인스턴스 클러스터 기동 스크립트, systemd 유닛, 백업 타이머, GitHub Actions(typecheck → test → build). 이모티콘 등록.",
          },
        ],
      },
      {
        phase: "그 뒤",
        range: "2026.09.16 ~ 진행 중",
        summary: "공개 저장소로 옮기고, 데이터와 편의 기능을 계속 채우고 있습니다.",
        entries: [
          {
            date: "09.16",
            title: "GitHub 공개 저장소 동기화",
            desc: "첨부 원본(uploads/)을 무시 규칙 최상위에 고정(공개 저장소 사고 방지). 빠져 있던 uploads API 라우트 복구.",
          },
          {
            date: "09.17",
            title: "리뷰 AI 요약 · 채보 영상 링크",
            desc: "후기 5개 이상이면 좋은 점 · 아쉬운 점 · 기체 상태 세 칸으로 요약해 목록 위에. 결과는 저장하고 리뷰가 바뀌면 다음 열람 때 다시 만듭니다. 채보마다 영상 링크.",
          },
          {
            date: "09.18",
            title: "EZ2DJ 7th 1.5 · 2.0 · CV 서열표",
            desc: "버전마다 쌓는 방식이 다릅니다: 1.5는 1.0을 잇고 더한 것만, 2.0은 표를 통째로, CV는 곡이 줄어드는 첫 버전. EZ2DJ 5개 버전 채보 6,063개.",
          },
        ],
      },
    ],

    // tech 는 저장소의 실제 구현(lib/ · db/ · components/)을 확인해서 적었습니다.
    gallery: [
      {
        src: "/projects/arcade-finder/01-map.jpg",
        anim: "/projects/arcade-finder/01-map.webp",
        caption: "전국 900곳이 넘는 오락실을 지도에 올렸습니다. 다만 마커는 지금 화면 안에 들어온 것만 그립니다.",
        tech: [
          { text: "지도 기본 마커를 직접 만든 오버레이로 바꾸고, 그 뒤 점 중심이 실제 위치와 어긋나던 기준점(줌 12에서 약 680m)을 바로잡았습니다.", code: ["new naver.maps.Marker({ position, map, icon: markerIcon(arcade, selected) })","class Impl extends naver.maps.OverlayView { … }","anchor: new naver.maps.Point(0, 0)"] },
          { text: "마커 위치를 transform으로 옮기고, 합성 레이어를 늘리던 will-change는 내 위치 마커에만 남겼습니다.", code: ["style=\"position: absolute; … left: 138px; top: 199px;\"","this.element.style.transform = `translate3d(${x}px, ${y}px, 0)`","if (options.promote) this.element.style.willChange = 'transform';"] },
          { text: "지도가 멈출 때 화면 범위를 읽어 그 안의 마커만 그립니다. 마커 1,449개가 337개로 줄고, 첫 마커 동기화가 622ms에서 156ms가 됐습니다.", code: ["for (const arcade of arcades) { … new naver.maps.Marker({ position, map, … }) }","naver.maps.Event.addListener(map, 'idle', () => setViewport(readViewport(map)))"] },
          { text: "화면 밖으로 나간 마커는 떼어 내지 않고 숨겨 두었다 다시 씁니다. 떼어 내기가 개당 1.66ms라, 142개가 빠질 때 236ms 걸리던 것이 1ms가 됐습니다.", code: ["marker.setMap(null); markers.delete(id);","marker.hide(); pool.push(marker); … const recycled = pool.pop();"] },
        ],
      },
      {
        src: "/projects/arcade-finder/02-gps-filter.jpg",
        anim: "/projects/arcade-finder/02-gps-filter.webp",
        caption: "GPS로 내 위치를 기준점으로 잡고 기종을 여러 개 고르면, 그 기종이 모두 있는 곳만 남습니다. 걸어가는 동안 반경과 거리, 순위도 함께 따라옵니다.",
        tech: [
          { text: "위치를 한 번만 받던 것을 계속 따라가게 바꿨습니다. 15m 미만 이동은 무시하고, 정확도가 300m보다 나쁜 좌표는 버려 순위가 튀지 않습니다.", code: ["navigator.geolocation.getCurrentPosition((pos) => setCenter({ lat: …, lng: … }))","if (prev && distanceKm(prev, next) < MIN_MOVE_KM) return;"] },
          { text: "거리 · 순위 계산을 서버 정렬에서 브라우저로 옮기고, 서버에는 기준점이 300m 이상 움직였을 때만 다시 묻습니다.", code: ["ORDER BY b.distance_km ASC NULLS LAST, b.name ASC","prev && distanceKm(prev, origin) < REFETCH_MOVE_KM ? prev : origin"] },
          { text: "기종 필터는 고른 기종을 전부 가진 오락실만 골라 옵니다. 같은 기종이 두 번 들어오면 결과가 비던 버그를 고쳤습니다.", code: ["HAVING COUNT(DISTINCT am.machine_id) = array_length($4::int[], 1)","HAVING … = (SELECT COUNT(DISTINCT x) FROM unnest($4::int[]) AS x)"] },
        ],
      },
      {
        src: "/projects/arcade-finder/03-search.jpg",
        anim: "/projects/arcade-finder/03-search.webp",
        caption:
          "지점 이름은 늘 띄워 두지 않고 누르거나 마우스를 올렸을 때만 보여 줍니다. ‘서울대 짱’처럼 상호 조각까지 쓰면 맞는 한 곳을 바로 골라 상세를 열고, ‘서울대입구’처럼 지명만 쓰면 그 주변을 찾습니다.",
        tech: [
          { text: "늘 보이던 지점 이름을 점으로 접어 두고, 마우스를 올리거나 골랐을 때만 펼칩니다. 칠할 면적이 97% 줄었습니다.", code: ["<span class=\"mk-label\">${escapeHtml(arcade.name)}</span>",".mk .mk-label { display: none } / .mk:hover .mk-label { display: inline }"] },
          { text: "펼친 이름이 옆 마커에 가려지던 것을, 안쪽 요소가 아니라 오버레이 전체를 맨 위로 올려 고쳤습니다.", code: [".mk:hover { … z-index: 8; }","handleEnter = () => { this.element.style.zIndex = String(HOVER_Z); };"] },
          { text: "검색어를 낱말로 나눠, 낱말마다 이름이나 주소 어느 한쪽에 걸리면 찾습니다(‘홍대 짱’ → ‘짱오락실 홍대점’). 그 뒤 제어 문자가 섞이면 서버 오류가 나던 것도 막았습니다.", code: ["a.name ILIKE '%' || $3::text || '%' OR a.address ILIKE '%' || $3::text || '%'","SELECT bool_and(a.name ILIKE '%' || t || '%' OR …) FROM unnest($3::text[]) AS t","q.replace(/\\p{Cc}/gu, ' ').trim().split(/\\s+/).filter(Boolean).slice(0, 8)"] },
          { text: "상호 조각까지 이름에 모두 든 곳이 딱 한 곳이면, 지명으로 읽혀도 지역 검색으로 넘기지 않고 그곳을 바로 고릅니다(‘서울대 짱’ → 짱오락실 서울대입구점). 지명만 쓰면 그대로 그 주변을 찾습니다.", code: ["}): { action: 'fit' | 'place' | 'none'; fallbackFit: boolean } {", "if (namedPick) return { action: 'pick', fallbackFit: false };"] },
        ],
      },
      {
        src: "/projects/arcade-finder/04-assistant.jpg",
        anim: "/projects/arcade-finder/04-assistant.webp",
        caption: "오락실 도우미는 앱 안의 데이터로만 답합니다. 범위를 벗어난 질문에는 답하지 않습니다.",
        tech: [
          { text: "Gemini에게 앱 DB를 조회하는 함수를 쥐여 줘서 앱 안의 데이터로 답합니다. 결과를 8곳에서 자르던 것을 쪽 나누기로 바꾸고, 기종 별칭도 풀어 줍니다.", code: ["const MAX_ROWS = 8; … m.name.toLowerCase().includes(needle)","PAGE_SIZE = 5 · MAX_PAGE = 20 · pageOf(args.page)","resolveMachines(name, await listMachines())"] },
          { text: "범위 밖 질문은 정해 둔 한 문장으로 거절합니다. 거절할 때는 도구도 검색도 부르지 않도록 규칙을 다시 썼습니다.", code: ["…는 도구를 부르지 말고 \"…리듬게임에 대해서만 답할 수 있어요.\" 한 문장으로만 거절","범위 밖 질문은 **도구도 검색도 부르지 말고** 다음 한 문장으로만 거절합니다"] },
          { text: "처음엔 로그인 없이 무제한으로 불리던 대화 API에 로그인 필수 · 사람당 하루 40회 · 전체 하루 2,000회 한도를 붙였습니다. API 키는 처음부터 서버에만 있습니다.", code: ["export async function POST(request) { … new GoogleGenAI(…) }","consume(`chat:player:${guard.playerId}`, CHAT_DAILY_LIMIT_PER_PLAYER, DAY_MS)"] },
          { text: "기종 추정은 검색과 응답 형식을 한 요청에 묶으면 검색이 아예 돌지 않아, 검색 → 형식 맞추기 두 단계로 나눴습니다.", code: ["config: { tools: [{ googleSearch: {} }], responseSchema: schema, … }","① tools: [{ googleSearch: {} }] → ② responseSchema: schema"] },
          { text: "쓰던 모델이 지원 종료를 앞둬, 모델 이름을 한 곳에 모으고 배포 없이 환경 변수로 바꿀 수 있게 했습니다. 모든 호출에 응답 대기 상한을 걸고, 크레딧 소진(402)은 키 오류와 따로 알립니다. 챗봇에는 서열표 곡 · 채보 레벨을 찾는 도구를 더했습니다.", code: ["return process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;","if (err.status === 402) return 'credit';","search_charts · search_reports(오락실 이름)"] },
        ],
      },
      {
        src: "/projects/arcade-finder/05-report.jpg",
        anim: "/projects/arcade-finder/05-report.webp",
        caption: "기체 한 대가 한 줄입니다. 그래서 1호기, 2호기, 3호기의 상태를 따로따로 제보합니다.",
        tech: [
          { text: "기종마다 대수만 적던 표를 기체 한 대를 한 줄로 두는 표로 바꿔, 1호기 · 2호기 상태를 따로 받습니다.", code: ["arcade_machines (arcade_id, machine_id, cabinet_count, condition)","arcade_cabinets (… cabinet_no …) UNIQUE (arcade_id, machine_id, cabinet_no)"] },
          { text: "상태 점수는 최근 30일 제보와 등록 상태를 함께 평균 내 1 ~ 5 정수로 반올림해 보여 줍니다.", code: "ROUND((COALESCE(rep.total, 0) + COALESCE(c.condition, 0))::numeric / …)::int" },
          { text: "대기 줄은 기체가 아니라 기종 단위로 받습니다. 줄은 게임 앞에 서기 때문입니다.", code: "CHECK (kind = 'condition' OR cabinet_id IS NULL)" },
        ],
      },
      {
        src: "/projects/arcade-finder/06-live-feed.jpg",
        anim: "/projects/arcade-finder/06-live-feed.webp",
        caption: "올라온 제보는 실시간 피드에 모이고, 피드는 30초마다 저절로 새로 고쳐집니다.",
        tech: [
          { text: "제보 피드는 30초마다 새로 불러옵니다. 서버 오류 한 번에 목록이 비던 것을 고쳐, 실패하면 옛 목록을 두고 안내만 띄웁니다.", code: ["await fetch(`/api/reports?${params}`).then((r) => r.json());","if (!res.ok) { setLoadError(…); return; } … catch { … }"] },
          { text: "검색 입력은 300ms 동안 모았다가 보내고, 엔터 · 버튼은 기다리지 않고 바로 찾습니다. 모바일 한글 입력 중 엔터로 마지막 글자가 빠지던 것도 고쳤습니다.", code: ["const submitSearch = () => setDebouncedQ(q);","const submitSearch = (value: string) => { setQ(value); setDebouncedQ(value); };"] },
          { text: "대기 제보는 정해 둔 시간이 지나면 목록에서 빠지고 실제로 지워집니다. 처음 90분에서 6시간으로 늘리며 삭제를 더했고, 그 뒤 4시간으로 줄였습니다.", code: ["r.created_at > now() - make_interval(mins => cfg.queue_ttl_minutes)","SET queue_ttl_minutes = 360 …; DELETE FROM machine_reports … 'queue' …","SET queue_ttl_minutes = 240 WHERE id = 1 AND queue_ttl_minutes = 360;"] },
          { text: "만료 제보를 정리하는 쿼리가 지울 게 없어도 표 전체를 훑던 것을, 부분 인덱스로 바꿨습니다(3.81ms → 0.46ms, 부하 시험 데이터).", code: ["DELETE … WHERE r.kind = 'queue' AND r.created_at <= …","CREATE INDEX … ON machine_reports (created_at) WHERE kind = 'queue';"] },
        ],
      },
      {
        src: "/projects/arcade-finder/07-tier.jpg",
        anim: "/projects/arcade-finder/07-tier.webp",
        caption: "서열표는 그 채보를 클리어한 사람들의 투표 평균으로 같은 레벨 안의 체감 난이도 순서를 매깁니다.",
        tech: [
          { text: "‘클리어한 사람만 투표’를 DB 규칙으로 막아, API를 우회해도 표가 들어가지 않습니다.", code: "FOREIGN KEY (player_id, chart_id) REFERENCES clear_records (player_id, chart_id)" },
          { text: "평균과 등급은 투표가 들어올 때 그 채보만 다시 계산해 두고, 볼 때는 계산하지 않습니다.", code: "UPDATE charts c SET vote_count = sc.n, avg_vote = …, tier_code = CASE … END" },
          { text: "등급은 평균과 가장 가까운 기준점으로 정합니다. 정확히 가운데면 늘 높은 등급이 이기던 것을 안쪽 등급으로 바꿨습니다. 지금은 펌프 · 사운드 볼텍스 · EZ2DJ 세 기종을 지원합니다.", code: ["ORDER BY abs(g.anchor - sc.avg_vote) ASC, g.sort_order ASC","ORDER BY abs(g.anchor - sc.avg_vote) ASC, abs(g.anchor) ASC, g.sort_order ASC"] },
        ],
      },
      {
        src: "/projects/arcade-finder/08-tier-special.jpg",
        anim: "/projects/arcade-finder/08-tier-special.webp",
        caption: "투표가 갈리는 채보는 ‘개인차’ 칸으로, 특수 패턴 표시가 3명 이상 모인 채보는 ‘특수패턴’ 칸으로 옮겨 갑니다.",
        tech: [
          { text: "표가 적으면 ‘미정’, 표가 크게 갈리면 ‘개인차’, 나머지는 가장 가까운 등급에 놓습니다.", code: "WHEN sc.n < sc.min_votes THEN 'undecided' WHEN sc.convergence < … THEN 'unique'" },
          { text: "특수 패턴 표시는 처음엔 한 사람이 켜면 모두에게 보였는데, 누가 표시했는지 기록해 3명 이상일 때만 ‘특수패턴’ 칸으로 옮기게 바꿨습니다.", code: ["ALTER TABLE charts ADD COLUMN IF NOT EXISTS is_special BOOLEAN …","special_marks (player_id, chart_id) PK · special_count >= special_min"] },
          { text: "이 기준(3명)을 투표 수 기준과 따로 둔 이유는 ‘난이도 표본이 충분한가’와 ‘특수 패턴이라는 데 합의했나’가 서로 다른 판단이기 때문입니다.", code: "ALTER TABLE tier_settings ADD COLUMN … special_min INTEGER NOT NULL DEFAULT 3" },
        ],
      },
      {
        src: "/projects/arcade-finder/09-community.jpg",
        anim: "/projects/arcade-finder/09-community.webp",
        caption: "게임마다 탭이 하나씩, 모두 10개에 ‘전체’ 탭이 더 있습니다. 탭을 나누는 건 따로 만든 테이블이 아니라 컬럼 하나입니다.",
        tech: [
          { text: "게임마다 테이블을 나누지 않고 글에 게임 칸 하나를 둬서, 게임이 늘어도 테이블은 늘지 않습니다.", code: "machine_id INTEGER REFERENCES machines(id) ON DELETE CASCADE," },
          { text: "말머리는 별도 표로 둬서, 고정 목록을 코드에 박지 않았습니다.", code: "category TEXT NOT NULL REFERENCES board_categories(code)," },
          { text: "댓글 수 · 추천 수는 볼 때마다 세지 않고 바뀔 때만 다시 적어 둡니다.", code: "UPDATE posts SET comment_count = s.comments, like_count = s.likes" },
          { text: "전체 글 수를 목록 쿼리에 합쳤더니 5만 건에서 141ms가 걸려, 다시 따로 세고(5.9ms) 30초 캐시를 붙였습니다.", code: ["SELECT COUNT(*)::int AS total FROM posts p WHERE …","SELECT x.*, (COUNT(*) OVER ())::int AS total_count FROM (…) x","const countPosts = cacheReference(countPostsUncached, 'post-count', 30_000);"] },
          { text: "게시판 검색은 띄어 쓴 낱말이 모두 든 글을 찾습니다. 전에는 ‘펌프 판정 느림’처럼 여러 낱말로 찾으면 0건이었습니다. 글은 한 시간에 10개, 댓글은 60개까지 쓸 수 있습니다.", code: ["post: { … perHour: limitFromEnv('POST_HOURLY_LIMIT', 10) }","comment: { … perHour: limitFromEnv('COMMENT_HOURLY_LIMIT', 60) }"] },
        ],
      },
      {
        src: "/projects/arcade-finder/10-post-image.jpg",
        anim: "/projects/arcade-finder/10-post-image.webp",
        caption: "사진은 본문 안 원하는 자리에 끼워 넣고, 한 글에 5장까지 넣습니다.",
        tech: [
          { text: "서식 없이 글자만 저장하던 편집기를 Tiptap으로 바꾸고, 저장은 HTML이 아니라 JSON으로 합니다. HTML을 그대로 그리지 않아 스크립트를 끼워 넣을 틈이 없습니다.", code: ["serialize(): out += child.nodeValue … imageMarker(id)","posts.body_doc JSONB ← normalizeDoc(doc) → <RichText>"] },
          { text: "사진과 동영상은 합쳐서 한 글에 5개까지 넣습니다.", code: "if (ids.length > MAX_ATTACHMENTS_PER_POST) … '첨부는 사진·동영상 합쳐 5개까지'" },
          { text: "글자 색 · 크기 · 서체는 정해 둔 목록 밖 값을 저장 전에 버립니다.", code: "if (color && COLOR_VALUES.has(color)) kept.color = color;" },
          { text: "글을 읽기만 하는 사람은 편집기 코드를 받지 않도록, 글쓰기를 열 때만 내려받습니다.", code: ["import PostForm from './PostForm';","const PostForm = dynamic(() => import('./PostForm'), { ssr: false, … });"] },
        ],
      },
      {
        src: "/projects/arcade-finder/11-post-video.jpg",
        anim: "/projects/arcade-finder/11-post-video.webp",
        caption: "[동영상]을 누르면 파일 선택 창이 열리고, MP4 · MOV 파일만 골라 보여 줍니다. 영상을 고르고 [열기]를 누르면 서버로 올라가는 동안 ‘올리는 중…’이 뜨고, 다 올라가면 커서 자리에 플레이어가 들어갑니다. 유튜브는 주소만 붙여도 본문에 영상이 박히고, 올린 글의 영상은 화면에 보일 때만 불러옵니다.",
        tech: [
          { text: "유튜브 링크는 영상 id만 저장하고, 추적 쿠키가 없는 주소는 코드가 만듭니다.", code: "return `https://www.youtube-nocookie.com/embed/${videoId}`;" },
          { text: "유튜브 · 사진 · 동영상은 화면에 보일 때만 불러오고, 16:9 자리를 미리 잡아 화면이 밀리지 않습니다. 측정 글의 첫 화면 첨부 전송이 19.44MB에서 0이 됐습니다.", code: ["<iframe src={youtubeEmbedUrl(videoId)} title=\"유튜브 영상\" … allowFullScreen />","<iframe … loading=\"lazy\" />"] },
          { text: "첨부 동영상 구간 요청 때 파일 전체를 메모리에 올리던 것을, 필요한 구간만 흘려 보내도록 고쳤습니다(QA 때 28MB 파일).", code: ["await read(attachment.storageKey) … data.subarray(range.start, range.end + 1)","createReadStream(resolveKey(storageKey), range)"] },
        ],
      },
    ],

    // 트러블슈팅 — Notion 회고 · 작업 기록에서 옮겼습니다. 문제 · 원인 · 해결 · 결과 순서입니다.
    troubles: [
      {
        title: "지도를 축소할 때마다 화면이 끊김",
        problem: "오락실 900여 곳을 지도에 다 올리자 축소할 때마다 화면이 크게 끊겼습니다.",
        cause: "처음에는 지점 이름표가 너무 많아서라고 보고 이름표를 호버 · 클릭 때만 띄웠습니다. 렉은 줄었지만 모바일에서는 오히려 불편해졌습니다. 실제 원인은 화면 밖 마커까지 전부 DOM으로 만들어 그리던 것이었습니다.",
        fix: "지도가 멈춘 뒤 뷰포트 안의 마커만 그리게 했습니다. 화면에서 빠진 마커는 버리지 않고 풀에 넣어 다시 쓰고, 위치는 transform으로 옮깁니다.",
        result: "초기 마커 동기화 622ms → 156ms(−75%), 지도 영역의 DOM 노드 7,462 → 1,902, JS 힙 23.68MB → 14.32MB.",
        more: { href: "/projects/arcade-finder/viewport-culling", label: "수정 내용 자세히 보기" },
        visual: {
          type: "compare",
          rows: [
            {
              label: "초기 마커 동기화",
              before: 622,
              after: 156,
              beforeText: "622ms",
              afterText: "156ms"
            },
            {
              label: "DOM 노드 (지도 영역)",
              before: 7462,
              after: 1902,
              beforeText: "7,462개",
              afterText: "1,902개"
            },
            {
              label: "JS 힙",
              before: 23.68,
              after: 14.32,
              beforeText: "23.68MB",
              afterText: "14.32MB"
            }
          ]
        },
      },
      {
        title: "아이폰에서 챗봇을 열면 화면이 밀림",
        problem: "아이폰에서 챗봇을 열면 화면이 확대되며 위로 밀렸고, 키보드 위에 검은 띠가 생겼습니다.",
        cause: "원인이 둘이었습니다. 입력칸이 13px이라 iOS가 확대한 뒤 풀지 않았습니다. 또 패널이 화면 아래에 fixed로 붙어 있었는데, iOS 키보드는 레이아웃 높이를 줄이지 않아 입력칸이 키보드 밑으로 들어가고 iOS가 페이지를 밀어 올렸습니다.",
        fix: "터치 화면에서는 입력칸을 16px로 키우고 열 때 자동 포커스를 껐습니다. visualViewport의 위치와 높이를 CSS 변수로 넘겨 패널을 키보드 바로 위에 붙이고, iOS가 민 스크롤은 원래 자리로 되돌립니다.",
        result: "키보드 336px · 밀림 250px을 흉내 낸 모바일 환경에서 패널이 보이는 영역에 정확히 맞는 것을 확인했습니다.",
        visual: {
          type: "flow",
          before: [
            "입력칸 13px · 하단 fixed",
            "iOS가 확대하고 밀어 올림",
            "키보드 위 검은 띠"
          ],
          after: [
            "입력칸 16px · visualViewport",
            "패널을 키보드 바로 위에",
            "화면이 제자리"
          ]
        },
      },
      {
        title: "API 응답이 압축되지 않음",
        problem: "지도 데이터 API 한 번의 응답이 1.2MB였습니다.",
        cause: "Next는 HTML과 정적 파일만 압축하고 API 응답은 그대로 내보냅니다. localhost에서 지연만 측정하다 보니 크기는 한 달 동안 보지 못했고, 목표 사용자 수(DAU 3,000)를 정해 대역폭을 계산하면서 드러났습니다.",
        fix: "API 응답을 비동기 brotli(q4)로 압축하고, 1,400바이트 미만은 그대로 보냅니다.",
        result: "응답 1,224,603B → 90,434B(−92.6%), 월 대역폭 추정 165GB → 14GB.",
        visual: {
          type: "compare",
          rows: [
            {
              label: "지도 데이터 응답 크기",
              before: 1224603,
              after: 90434,
              beforeText: "1.22MB",
              afterText: "90.4KB",
              change: "−92.6%"
            },
            {
              label: "월 대역폭 추정",
              before: 165,
              after: 14,
              beforeText: "165GB",
              afterText: "14GB"
            }
          ]
        },
      },
      {
        title: "부하를 걸면 응답이 줄을 섬",
        problem: "가상 사용자 20명 부하에서 서버 응답 p95가 287ms까지 올라갔습니다.",
        cause: "pg_stat_activity를 보니 커넥션이 기본 상한 10에 그대로 붙어 있었습니다. 요청이 연결을 기다리며 줄을 서고 있었고, 몇 달째 안 바뀌는 기종 목록 같은 참조 데이터도 요청마다 DB에 다시 묻고 있었습니다.",
        fix: "풀을 30으로 늘렸습니다. 50도 측정해 봤지만 평균은 같고 흔들림만 커서 30을 골랐습니다. 참조 데이터는 5분 캐시하고 동시 요청이 와도 DB에는 한 번만 묻게 했으며, 글 목록과 총계 쿼리를 나눴습니다.",
        result: "가상 사용자 20명 기준 서버 응답(p95) 287ms → 39ms(−86%).",
        more: { href: "/projects/arcade-finder/server", label: "서버 작업 자세히 보기" },
        visual: {
          type: "compare",
          rows: [
            {
              label: "서버 응답 p95 · 20 VU",
              before: 287,
              after: 39,
              beforeText: "287ms",
              afterText: "39ms"
            }
          ]
        },
      },
      {
        title: "로그인 시도 제한이 막지 못함",
        problem: "로그인 시도 제한을 넣어 두었는데 실제로는 막히지 않았습니다.",
        cause: "실패 횟수를 X-Forwarded-For 헤더의 첫 값으로 세고 있었는데, 이 헤더는 클라이언트가 마음대로 바꿀 수 있습니다. 횟수도 프로세스 메모리에만 있어서 프로세스가 여러 개면 따로 셌습니다.",
        fix: "실패 기록을 DB 표로 옮겨 계정 단위로 세고, IP는 신뢰할 수 있는 프록시 홉이 있을 때만 씁니다. 같은 주에 쓰기 API 18곳의 신원도 본문의 playerId 대신 서명된 세션 쿠키로 바꿨습니다.",
        result: "헤더를 바꿔 가며 틀린 비밀번호를 넣어도 9번째부터 429가 돌아오는 것을 실서버에서 확인했습니다.",
        visual: {
          type: "flow",
          before: [
            "X-Forwarded-For 첫 값으로 셈",
            "헤더를 바꾸면 새 사람",
            "제한이 걸리지 않음"
          ],
          after: [
            "DB 표에 계정 단위로 셈",
            "헤더를 바꿔도 같은 계정",
            "9번째부터 429"
          ]
        },
      },
      {
        title: "실서버에서만 SNS 로그인 실패",
        problem: "실서버에 올린 뒤 SNS 로그인 마지막 단계에서 연결 실패가 났고, 일부 제공자는 설정 오류 화면을 띄웠습니다.",
        cause: "원인이 두 겹이었습니다. 리다이렉트를 request.url 기준으로 만들었는데 리버스 프록시 뒤에서는 이 값이 공개 도메인이 아니라 내부 주소였습니다. 개발 서버는 안팎 주소가 같아 드러나지 않았습니다. 여기에 제공자 콘솔의 콜백 등록이 빠졌거나 http로 들어가 있었습니다.",
        fix: "리다이렉트를 설정값(APP_URL) 기준으로 만드는 함수 하나로 모아 OAuth 시작 · 콜백 · 인증 메일에 썼습니다. redirect_uri만 바꾼 대조 요청으로 콘솔 등록 여부를 가려낸 뒤 고쳤습니다.",
        result: "수정 전 코드에서 실패하던 3건을 포함해 테스트 4건을 더했고, 인가 단계가 8회 연속 통과했습니다.",
        visual: {
          type: "flow",
          before: [
            "request.url로 리다이렉트",
            "프록시 뒤 내부 주소",
            "브라우저 연결 실패"
          ],
          after: [
            "APP_URL로 리다이렉트",
            "공개 도메인 주소",
            "인가 단계 8회 연속 통과"
          ]
        },
      },
      {
        title: "보안 헤더를 넣자 지도가 빈 화면이 됨",
        problem: "출시 전에 보안 헤더(CSP)를 합친 다음 날, 지도가 통째로 빈 화면이었습니다. 브라우저 콘솔에는 위반이 263건 쌓여 있었고 지도 객체(window.naver.maps)는 만들어지지 않았습니다.",
        cause: "허용 목록이 틀린 곳이 둘이었습니다. 지도 SDK는 내부 주소를 프로토콜 없이 만들어 페이지와 같은 스킴으로 붙는데, 개발 서버는 http 인데 목록에는 https:// 가 박혀 있어 요청이 전부 막혔습니다. 또 최초 SDK만 naver.com이고 타일 · 스타일 · 아이콘은 naver.net 인데 이 도메인이 목록에서 통째로 빠져 있었습니다. 앞선 QA 보고서에도 '지도가 CSP 아래에서 도는지 확인하지 못했다' 고 적혀 있던 자리입니다.",
        fix: "지도 출처에서 스킴을 빼 페이지와 같은 스킴에 맞게 했고, naver.net을 허용 목록에 더했습니다. 운영(https)에서는 https만 맞으므로 느슨해지지 않습니다. 지도와 무관한 제3자 오류 수집 도메인은 일부러 막은 채로 두었습니다.",
        result: "지도가 만들어지고 마커 229개와 타일이 정상으로 뜨는 것을 확인했고, 남은 위반은 막아 두기로 한 오류 수집 하나뿐이었습니다.",
        visual: {
          type: "flow",
          before: [
            "허용 목록에 https:// 를 박음",
            "naver.net이 목록에서 빠짐",
            "위반 263건 · 지도 빈 화면"
          ],
          after: [
            "스킴을 빼 페이지에 맞춤",
            "naver.net 허용",
            "마커 229개 · 타일 정상"
          ]
        },
      },
    ],
    learned: [
      {
        kind: "learned",
        title: "가입자와 DAU를 정하고 나서 권고가 162배 과했다는 걸 알았습니다",
        desc: "‘200 VU에서 p95 90ms’ 같은 숫자를 쌓았지만 그 200 VU가 우리 서비스로 몇 명인지 몰랐습니다. 가입자 · DAU를 정하자 8프로세스 권고는 162배 과했고, 한 달 내내 못 본 병목(무압축 응답)이 그제야 보였습니다.",
      },
      {
        kind: "learned",
        title: "next dev로 잰 값 4개와 빈 DB 기준선을 버렸습니다",
        desc: "next dev를 프로덕션으로 착각해 측정 4개가 틀렸고, 빈 DB 위의 기준선은 7배 낙관적이었고, 부하 생성기가 서버보다 먼저 바닥났습니다. 서버가 프로덕션 빌드인지 · 데이터가 목표 규모인지 · 생성기가 서버보다 빠른지, 이 셋을 확인하지 않고 잰 값은 버렸습니다.",
      },
      {
        kind: "learned",
        title: "위조 가능한 헤더로 세던 로그인 제한, 본문 playerId를 믿던 쓰기 API",
        desc: "로그인 시도 제한은 위조 가능한 헤더로 세어져 무력했고, API는 본문의 playerId를 그대로 믿고 있었습니다. 없는 방어를 더하기 전에, 있다고 믿던 방어가 실제로 도는지부터 확인했습니다.",
      },
      {
        kind: "learned",
        title: "개발 DB를 통째로 지운 뒤로는 파괴적 명령 전에 pg_dump를 뜹니다",
        desc: "개발 DB를 통째로 날린 뒤로는 파괴적 명령 전에 pg_dump로 백업을 먼저 뜹니다. 운영 디렉터리에서는 db:init, db:reset을 쓰지 않고, 마이그레이션 목록이 어긋나면 테스트가 실패하게 했습니다.",
      },
      {
        kind: "learned",
        title: "NCP로 옮겨 간 네이버 검색 API 주소, 조용히 꺼지던 검색 옵션",
        desc: "네이버 검색 API가 NCP로 이전된 것이 모델의 지식 시점 이후라, 있는 줄 알고 붙인 엔드포인트가 전부 죽어 있었습니다. responseSchema와 googleSearch를 함께 주면 검색이 조용히 꺼지는 것도 모델은 알려주지 않았습니다.",
      },
      {
        kind: "open",
        title: "크라우드소싱 계층이 아직 비어 있습니다",
        desc: "오락실 위치는 926곳이 실데이터인데 그 위에 얹히는 제보는 아직 0건입니다. 보유 기종은 나무위키 오락실 문서에서 옮겨 오는 도구를 만들어 개발 DB의 211곳에 775행을 채우고 기종마다 출처 문서와 확인일을 달았지만, 운영 서버에는 아직 올리지 않았습니다. 그래서 지금 서비스에서는 기종 필터가 고장난 것처럼 보입니다. AI 기종 추정으로 마중물을 놓았고 첫 제보를 기다리고 있습니다.",
      },
      {
        kind: "open",
        title: "허위 제보 방어는 아직 검증하지 못했습니다",
        desc: "‘서로 다른 2명 · 익명 제외’ 임계값에 제보 10분 창 제한과 가입 24시간 미만 계정 제외를 더했습니다. 11.20에 신고 · 차단 · 계정 정지와 관리 화면을 붙였지만 아직 운영 서버에 올리지 않았고, 실제 제보가 쌓인 상태에서 시험해 보지 못했습니다.",
      },
      {
        kind: "open",
        title: "모바일에서 지점 이름을 보려면 한 번 눌러야 합니다",
        desc: "라벨 상시 렌더를 걷어내면서 받은 트레이드오프입니다. 세로 스택 개편으로 보완했지만, 호버가 없는 환경의 근본 해법은 아직입니다.",
      },
      {
        kind: "open",
        title: "영업시간은 일부만 채웠습니다",
        desc: "네이버 지역검색 API 응답에 영업시간 필드가 없어 926곳 중 1곳만 채워져 있었습니다. 나무위키 오락실 문서에 적힌 영업시간을 원문 그대로 옮겨 개발 DB에서 111곳까지 채웠지만, 운영 서버에는 아직 올리지 않았습니다. 11.25에 상세 화면의 ‘정보가 달라요’로 이용자가 영업시간 · 문 닫음 · 옮김을 알리고 관리자가 확인해 반영하는 길을 더했습니다. 영업시간은 승인하면 출처를 ‘이용자 제보’로 남기고, 문 닫음 · 옮김은 자동으로 바꾸지 않습니다. 이것도 아직 개발 DB에만 있습니다.",
      },
    ],
  },
  {
    slug: "petmedisearch",
    name: "PetMediSearch",
    group: "personal",
    period: "2026.09.09 ~ 09.16",
    updated: "2026.11.12",
    thumbnail: "/projects/petmedisearch/thumb.jpg",
    // 홈 카드에서 반복 재생하는 무음 실행 영상(11-30, 로컬 앱 모바일 화면에서 약국 · 전체 필터 → 지도 이동 → 장소 검색 13초 · 300KB).
    // 영상은 모바일 화면이라 thumbnail(두 화면 나란히)과 모양이 달라, 영상 첫 화면을 따로 둡니다(videoPoster).
    video: "/projects/petmedisearch/demo.mp4",
    videoPoster: "/projects/petmedisearch/demo-poster.jpg",
    cardSummary: "팀으로 만든 반려동물 병원 · 약국 찾기 앱을 2년 뒤 혼자 다시 만든 프로젝트",
    // 세로로 긴 모바일 화면을 상세 상단에 그대로 쓰면 히어로가 3천 픽셀이 됩니다.
    // 실제 화면 두 장을 16:10 으로 세워 둔 같은 이미지를 씁니다.
    hero: "/projects/petmedisearch/thumb.jpg",
    galleryPortrait: true,
    tags: ["React", "TypeScript", "Vite", "Express", "Prisma", "MySQL", "k6", "Kakao Map"],
    type: "개인 프로젝트 (1인 재작성)",
    role: "기획 재정리 · 프론트엔드 · 백엔드 · 데이터 수집 · 성능 측정",
    summary:
      "2024년 부트캠프에서 4인 팀으로 만든 반려동물 병원·약국 찾기 앱을 2년 뒤 혼자 처음부터 다시 만들었습니다. 같은 기능을 다시 쓰는 것이 목적이 아니라, 당시 시간에 쫓겨 넘어갔던 문제들을 직접 측정하고 끝까지 고쳐 보는 게 목적이었습니다. 이후 서버를 TypeScript로 옮기고 DB 접근을 Prisma로 바꿨는데, API 응답 82단계를 먼저 고정해 두고 응답이 그대로인지 확인하며 옮겼습니다.",
    links: [
      { label: "GitHub 저장소", href: "https://github.com/mick243/PetMediSearch-rebuild" },
      { label: "2024년 팀 프로젝트 원본", href: "https://github.com/mick243/PetMediSearch" },
    ],

    focus: {
      title: "가입자 1만 · 글 2만 규모를 먼저 정하고, 고친 것은 화면에서 다시 확인했습니다",
      body: "2024년에는 느린 화면을 ‘데이터가 적어서 그렇다’며 넘겼습니다. 이번에는 이 기준을 프로젝트 원칙으로 정하고, 실제 규모(가입자 1만 · 글 2만)의 데이터를 깔아 측정해서 나온 것만 고쳤습니다.",
    },
    ui: {
      libs: [
        { name: "styled-components", use: "화면 스타일 (컴포넌트 단위)" },
        { name: "react-kakao-maps-sdk", use: "지도 · 마커 · 클러스터" },
        { name: "React Quill", use: "글 작성 · 수정 편집기" },
        { name: "Redux Toolkit", use: "검색 결과 · 로그인 상태" },
        { name: "react-icons", use: "아이콘" },
      ],
    },

    star: [
      {
        key: "P",
        en: "Problem",
        label: "문제",
        title: "규모를 키우자 지도 응답 13MB, 홈 목록 30.7MB가 드러났습니다",
        body: "2024년 부트캠프 4인 팀 프로젝트에서 제 몫은 248커밋 중 18커밋이었고, 느린 화면은 ‘데이터가 적어서 그렇다’며 넘겼습니다. 실제 규모(가입자 1만 · 글 2만)로 다시 측정해 보니 이런 문제가 있었습니다.",
        points: [
          "지도가 전국 시설을 한 번에 받아 응답 13MB, 마커 2만 개를 그렸습니다.",
          "홈은 글 3건만 보여 주는데 목록 API가 30.7MB를 내려보냈습니다.",
          "업종을 빠르게 바꾸면 지도가 결과 사이를 튀어 다녔습니다.",
          "로컬 환경에서는 네트워크 지연이 거의 없어 티가 나지 않지만, 실제 망에서는 140KB 응답만으로도 LTE에서 1초가 넘습니다.",
        ],
      },
      {
        key: "A",
        en: "Analyze",
        label: "분석",
        title: "가입자 1만 · 글 2만 복사본 DB에서 원인을 찾고 방법을 비교했습니다",
        points: [
          "측정 규모: 시드 100건에서는 느리지 않아 보여, 가입자 1만 · 글 2만 규모의 복사본 DB를 깔고 측정했습니다.",
          "지도: 개수로 잘라 보내면 잘린 지역이 통째로 사라졌습니다. 그래서 화면 범위 안의 시설만 받고, 넓게 볼 때는 서버가 격자로 센 숫자만 보내는 방식을 골랐습니다.",
          "목록: 페이지네이션도 서버 쪽 상한도 없었습니다. 후기 목록은 사진 대신 장수만 싣고, 사진은 펼친 글 것만 따로 받게 했습니다.",
          "시각: MySQL이 UTC로 돌아 모든 시각이 9시간 어긋났습니다. 이름 있는 시간대(Asia/Seoul)는 표를 미리 적재해야 해서, 세션 시간대를 +09:00으로 고정하는 쪽을 골랐습니다.",
        ],
      },
      {
        key: "A",
        en: "Action",
        label: "행동",
        title: "bcrypt 강도 12와 요청 제한은 그대로 두고 응답만 줄였습니다",
        points: [
          "로그인: 부하 중 CPU의 74%를 로그인(전체 요청의 1.7%)이 썼지만, bcrypt 강도 12는 낮추면 무차별 대입이 쉬워져 그대로 두었습니다. 대신 동시 접속이 아니라 로그인 빈도를 용량의 기준으로 삼았습니다.",
          "사진: 후기를 펼칠 때 요청이 한 번 늘어나는 대신, 목록 응답에서 사진을 뺐습니다.",
          "지도 흔들림: 렌더마다 다시 나가던 조회를 끊고, 요청에 순번을 매겨 마지막 응답만 반영했습니다.",
          "부하 시험: 요청 제한을 끄지 않고, 가상 사용자마다 다른 주소를 붙여 실제와 같은 조건에서 측정했습니다.",
        ],
      },
      {
        key: "R",
        en: "Result",
        label: "결과",
        title: "목록 응답 30.7MB → 4.6KB, 업종 전환 시 불필요한 조회 6번 → 0번",
        body: "k6로 가상 사용자를 200명까지 올려 가며 같은 복사본 DB에서 측정하고, 응답 크기와 요청 횟수는 고치기 전과 후를 직접 셌습니다.",
        points: [
          "홈 목록 응답 30.7MB → 4.6KB, 시설 후기 목록 14.4MB → 725B",
          "업종 6번 전환 시 불필요한 조회 6번 → 0번, 지도 다시 그리기 18번 → 0번",
          "가상 사용자 200명 부하에서 실패 0건, 서버 응답 42ms(요청 100번 중 95번이 끝나는 시간)",
          "8일 동안 103커밋, 서버 자동 테스트 78건이 모두 통과합니다.",
        ],
      },
    ],

    dataflow: {
      desc: "지도 검색, 게시판, 소셜 로그인, 시설 데이터 적재 길을 나눠 그렸습니다. 번호는 다시 만들며 고친 자리입니다.",
      lanes: [
        { key: "client", label: "화면 (React)" },
        { key: "server", label: "서버 (Express · Prisma)" },
        { key: "store", label: "저장소 · 외부" },
      ],
      nodes: {
        map: { label: "지도 검색 화면", lane: "client", note: "지도가 멈추면 화면 범위 · 줌을 읽어 조회" },
        board: { label: "게시판 · 홈", lane: "client", note: "page · limit 단위로 글 요청 (홈은 3건)" },
        login: { label: "로그인 화면", lane: "client", note: "OAuth state 발급과 대조" },
        store: { label: "Redux 스토어", lane: "client", kind: "store", note: "검색 결과 · 로그인 토큰" },
        api: { label: "Express API", lane: "server", note: "/facilities · /facilities/clusters · /category · /auth" },
        job: { label: "시설 적재 잡", lane: "server", note: "공공데이터 동기화 · 좌표 변환 · 주소 지오코딩" },
        db: { label: "MySQL 8", lane: "store", note: "시설(lat · lng 인덱스) · 글 · 사용자" },
        kakao: { label: "Kakao Map", lane: "store", kind: "entity", note: "지도 렌더링과 화면 범위 · 줌 레벨" },
        oauth: { label: "소셜 로그인", lane: "store", kind: "entity", note: "카카오 · 네이버 · 구글" },
      },
      paths: [
        { name: "지도 넓게", steps: ["map", "bbox + 정밀도", "api", "범위 조회 + 격자 GROUP BY", "db"] },
        { name: "지도 확대", steps: ["map", "bbox + limit", "api", "범위 안 시설만", "db"] },
        { name: "결과 표시", steps: ["api", "격자 집계 · 시설 목록", "map", "검색 결과 저장", "store"] },
        { name: "지도 그리기", steps: ["kakao", "지도 타일 · 화면 범위", "map"] },
        { name: "게시판", steps: ["board", "category · page · limit", "api", "LIMIT / OFFSET + 총계", "db"] },
        {
          name: "소셜 로그인",
          steps: ["login", "인가 요청 + state", "oauth", "code + state(대조)", "login", "인가 code", "api", "소셜 ID 조회 · 가입", "db"],
        },
        { name: "시설 적재", steps: ["job", "변경분 시설 + 좌표", "db"] },
      ],
      fixes: [
        { node: "map", text: "전국을 한 번에 받던 지도를 화면 범위 조회로 바꾸고, 넓게 볼 때는 서버가 격자로 묶어 보냄" },
        { node: "api", text: "게시글 목록을 페이지 단위로 바꿔 응답 30.7MB → 4.6KB(글 2만 건 시드)" },
        { node: "login", text: "저장된 값이 없어도 통과하던 state 검증을 거부하도록 고치고, 한 번 쓴 값은 지움(CSRF 방지)" },
        { node: "db", text: "DB · 서버 · 연결의 시간대를 +09:00으로 맞춰 시각 9시간 오차를 바로잡음" },
      ],
      note: "state 대조는 화면에서 합니다. 시설 적재 잡은 사람이 실행하거나 cron으로 돌립니다(주기 예시는 README).",
    },
    perf: [
      {
        title: "목록이 싣고 있던 것 (실제 규모 시드에서)",
        rows: [
          { what: "GET /category", sub: "전체를 주고 화면은 3건만 씀", was: "30.7 MB", now: "4.6 KB", delta: "−99.9%" },
          { what: "시설 후기 목록", sub: "페이지네이션 없음 · 사진이 목록에", was: "14.4 MB", now: "725 B", delta: "−99.9%" },
          { what: "전국 시설 검색", sub: "LIMIT 없음", was: "933 KB", now: "47.8 KB", delta: "−95%" },
          { what: "댓글 300건짜리 글", sub: "스레드 전체를 한 번에", was: "68,081 B", now: "1,363 B", delta: "−98%" },
          { what: "/mypage/reviews", sub: "사진 2장짜리 후기 1건 보유 계정", was: "214,370 B", now: "289 B", delta: "−99.9%" },
        ],
        extra:
          "전부 눈으로 보면 멀쩡한 화면이었습니다. 시드가 100건일 때는 어느 쪽도 느리지 않았고, 규모를 목표치로 올린 뒤에야 보였습니다.",
      },
      {
        title: "0 → 200 VU 램프 (10분 36초 · 2026.09.15)",
        rows: [
          { what: "처리량", sub: "50 → 100 → 200 VU", was: "33.1 req/s", now: "129.5 req/s", delta: "선형" },
          { what: "전체 p95", sub: "요청 49,101건", was: "없음", now: "42 ms", delta: "실패 0" },
          { what: "요청당 CPU", sub: "버퍼 풀이 데워지며", was: "6.42 ms", now: "4.79 ms", delta: "−25%" },
          { what: "가장 느린 화면", sub: "login · 예산 2,000ms", was: "없음", now: "340 ms", delta: "예산 안" },
          { what: "429 응답", sub: "X-Forwarded-For 분리 뒤", was: "측정 오염", now: "0 건", delta: "없음" },
        ],
        extra:
          "꺾이는 지점을 찾지 못했습니다. 200 VU는 이 서버의 한계가 아니라 그 한참 앞입니다. 대신 CPU의 74%를 로그인이 쓰고 있었습니다. 전체 요청의 1.7%(834건)가 CPU 318.5초 중 236초를 썼고, 이 기계에서 bcrypt cost 12는 283ms 입니다. 낮추면 무차별 대입이 그만큼 쉬워지므로 고칠 것이 아니라, 용량을 늘릴 때 볼 것이 동시 접속이 아니라 로그인 빈도라는 뜻으로 읽었습니다.",
      },
      {
        title: "오늘 다시 측정한 것 (2026.09.22 · origin/main)",
        rows: [
          { what: "GET /facilities", sub: "limit 300 · 컬럼 10개", was: "16개 컬럼", now: "99,487 B", delta: "332 B/건" },
          { what: "GET /facilities/clusters", sub: "서울 전역 한 화면", was: "없음", now: "1,221 B", delta: "13칸" },
          { what: "GET /mypage/reviews", sub: "images 대신 image_count", was: "없음", now: "612 B", delta: "2건" },
          { what: "GET /mypage/posts", sub: "content 없음", was: "없음", now: "326 B", delta: "3건" },
          { what: "응답 압축", sub: "gzip · br 요청에도", was: "없음", now: "적용 안 됨", delta: "미해결" },
        ],
        extra:
          "문서가 '고쳤다'고 적은 세 건은 실제로 그렇게 되어 있었습니다: /facilities 응답에 뺐다고 한 여섯 컬럼이 없고, 마이페이지 두 칸도 무거운 것을 싣지 않습니다. 대신 측정하면서 새로 하나를 찾았습니다. 압축 미들웨어가 아예 없어서 99,487B가 헤더 없이 그대로 나갑니다. 같은 응답을 gzip으로 묶으면 13,802B(−86%)입니다.",
      },
    ],

    timeline: [
      {
        phase: "다시 세우고, 지도를 화면 범위로",
        range: "2026.09.09 ~ 09.10",
        summary:
          "물려받은 것 가운데 남길 수 없는 것부터 걷어낸 뒤, 전국을 한 번에 받던 구조를 고치고 게시판과 반려동물 기능을 올렸습니다.",
        entries: [
          {
            date: "09.09",
            title: "초기 커밋",
            desc: "React 18 + TypeScript + Vite 화면과 Express + mysql2 서버, MySQL 8 스키마. 원본 저장소를 참고하되 구현은 새로 썼습니다.",
          },
          {
            date: "09.09",
            title: "저작권 확인이 안 된 외부 이미지 제거 · 디자인 토큰",
            desc: "출처를 확인할 수 없는 이미지와 애니메이션을 먼저 지웠습니다. 낡은 스타일을 정리하고 색·간격을 토큰으로 묶었습니다. 서버 포트를 환경변수로 분리.",
          },
          {
            date: "09.09",
            title: "화면 범위 조회와 서버 격자 집계",
            desc: "응답 13MB · 마커 2만 개를 지도의 idle 시점 뷰포트 조회로 바꿨습니다. 줌이 넓을 때는 서버가 격자로 집계한 숫자 풍선을 씁니다. 조회 결과는 지도 중심 근접순으로 정렬.",
          },
          {
            date: "09.09",
            title: "검색 렉 제거 · 지역명 검색어 확장",
            desc: "검색할 때의 렉과 프레임 드랍 원인을 걷어내고, 검색하면 지도를 첫 결과로 옮기게 했습니다. 지역명 검색어를 실제 저장 표기로 확장. 좌표 없는 시설을 주소로 보완하는 geocode 명령 추가.",
          },
          {
            date: "09.10",
            title: "게시판 개편 · 반려동물과 접종 일정 API",
            desc: "카테고리 9개 정리(통합 탭은 조건을 걸지 않은 조회), 대표글·썸네일 목록, 글 작성·수정 에디터 공용화. 반려동물 · 접종 일정 · 단골 시설 API와 반려동물 카드 홈.",
          },
        ],
      },
      {
        phase: "계정과 목록",
        range: "2026.09.11",
        summary: "소셜만 있던 로그인에 일반 가입을 더하고, 목록 전반에 페이지네이션과 인덱스를 넣었습니다.",
        entries: [
          {
            date: "09.11",
            title: "일반 회원가입 · 로그인 · 관리자 계정",
            desc: "JWT 기반 가입과 로그인, 관리자 계정 생성 스크립트. soft delete와 관리자 글 삭제.",
          },
          {
            date: "09.11",
            title: "목록 페이지네이션과 인덱스",
            desc: "글 목록과 댓글 스레드에 페이지네이션. 후기 사진을 목록에서 떼어 여러 장 첨부·수정과 지연 로딩으로. 조회 인덱스를 넣고 신규 설치 스키마와 동기화.",
          },
          {
            date: "09.11",
            title: "개발 지침서",
            desc: "규모 가정(가입자 1만 · DAU 2,000)과 '추측하지 말고 측정한다 · 고쳤다고 말하기 전에 화면에서 본다'를 규약으로 적었습니다. 이후 판단의 근거가 됩니다.",
          },
        ],
      },
      {
        phase: "점검",
        range: "2026.09.13 ~ 09.14",
        summary: "전체를 한 번 훑어 보안·법적 고지·시간대를 닫았습니다. 하루에 26커밋이 여기서 나왔습니다.",
        entries: [
          {
            date: "09.13",
            title: "보안: 있다고 착각하던 자리",
            desc: "소셜 로그인 state 검증이 값이 없으면 통과하고 있었습니다. 로그에 쿼리 전문·개인정보·시크릿이 남던 것, 관리자 계정의 기본 비밀번호, 운영 환경의 Swagger 공개를 함께 닫고 보안 헤더와 요청 제한을 붙였습니다.",
          },
          {
            date: "09.13",
            title: "약관 · 탈퇴 · 토큰 만료",
            desc: "이용약관·개인정보처리방침 화면, 가입 동의 항목과 기록, 회원 탈퇴. 토큰이 만료되면 로그인 화면으로 보냅니다. 쓰기 요청 입력값 검증과 DB 커넥션 풀·상태 확인·정상 종료.",
          },
          {
            date: "09.13",
            title: "ESLint · Vitest · CI · 구성",
            desc: "서버 ESLint를 들이고 그로 잡힌 것들을 고쳤습니다(logError를 쓰면서 require를 빠뜨린 곳 포함). 화면 쪽 Vitest, CI 워크플로, Dockerfile · compose · 환경변수 본보기, 백업 스크립트.",
          },
          {
            date: "09.14",
            title: "모든 시각이 9시간 어긋나던 것 (P0)",
            desc: "MySQL의 time_zone이 SYSTEM이면 컨테이너가 뜬 시점의 UTC로 굳어, CURRENT_TIMESTAMP가 UTC 벽시계로 들어갑니다. 세션 시간대를 +09:00으로 못박았습니다. 이름 있는 시간대는 표를 미리 적재해야 해서 쓰지 않았습니다.",
          },
          {
            date: "09.14",
            title: "접종·검진 알림",
            desc: "일정에 시각을 더하고 수정할 수 있게. node-cron + web-push로 발송(서버)과 알림 켜기(화면). 넘치는 탭 줄을 화살표로 넘기게.",
          },
        ],
      },
      {
        phase: "부하 시험과 최적화, 그 뒤",
        range: "2026.09.15 ~ 09.17",
        summary:
          "200 VU까지 걸어 보고 거기서 나온 전송량 문제 셋을 같은 날 고쳤습니다. 이어서 후기 AI 요약을 붙였고, QA에서 나온 나머지는 아직 병합을 기다리고 있습니다.",
        entries: [
          {
            date: "09.15",
            title: "k6 부하 시험: 200 VU, 실패 0",
            desc: "복사본 DB에 목표 규모 시드를 깔고 인원을 올려 가며 측정했습니다. 129.5 req/s · p95 42ms · 실패 0. 꺾이는 지점은 찾지 못했고, 대신 CPU의 74%를 로그인(전체 요청의 1.7%)이 쓰고 있었습니다.",
          },
          {
            date: "09.15",
            title: "/facilities가 쓰지 않는 컬럼 여섯 개를 보내던 것",
            desc: "SELECT * 로 16개 컬럼이 나갔고 그중 여섯 개는 화면이 쓰지 않았습니다. x·y는 받자마자 위경도로 덮어쓰고 있었습니다. 열 개만 골라 보내면서 클라이언트 타입도 같이 정리했습니다.",
          },
          {
            date: "09.15",
            title: "마이페이지 두 칸이 무거운 것을 싣던 것",
            desc: "/mypage/reviews는 후기 사진을, /mypage/posts는 글 본문을 통째로 싣고 있었습니다. 둘 다 화면이 쓰지 않는 값이라 목록에서 뺐습니다. 정렬에 동점 처리(post_id DESC)도 함께 붙였습니다.",
          },
          {
            date: "09.15",
            title: "댓글 이모티콘 · 로딩 화면 · 세션 회수",
            desc: "관리자가 등록하고 댓글에 넣는 이모티콘(지운 자리는 번호를 당겨 메움). 첫 진입·느린 로딩·연결 끊김에만 뜨는 로딩 화면. 비밀번호를 바꾸거나 탈퇴하면 남아 있던 토큰을 끊습니다.",
          },
          {
            date: "09.17",
            title: "시설 후기 AI 요약",
            desc: "후기가 5건 이상이면 요약을 만들어 목록 위에 올립니다. 제공자는 Gemini · Claude · OpenAI 중에서 고르고, 키가 없으면 기능이 꺼진 채 나머지가 정상 동작합니다.",
          },
          {
            date: "09.17",
            title: "QA 수정 9건: 아직 main밖에 있습니다",
            desc: "실패를 '없음'으로 말하던 것, 무한 로딩, 쓰던 글 유실, 검증 구멍 셋, 글 본문의 외부 이미지, 댓글 이중 등록, 즐겨찾기 거짓 성공, 화면 가운데가 크게 비던 것. 네 커밋이 병합 대기 브랜치에 남아 있어 이 페이지의 화면에는 반영되지 않았습니다.",
          },
        ],
      },
    ],

    gallery: [
      {
        src: "/projects/petmedisearch/01-home.jpg",
        anim: "/projects/petmedisearch/01-home.webp",
        caption: "홈 한 화면에 아이 카드와 다음 접종까지 남은 날, 즐겨찾기 수, 커뮤니티 최신 글을 모았습니다.",
        tech: [
          { text: "접종 D-day는 화면에서 셉니다. 날짜만 있는 값을 보는 사람의 자정 기준으로 읽도록 고쳐, 시간대 때문에 하루 어긋나던 것을 막았습니다.", code: ["const target = new Date(date);","const target = parseServerTime(date);"] },
          { text: "‘오후 2시 반 예약’처럼 시각도 적을 수 있게, 날짜 칸은 그대로 두고 시각 칸을 따로 더했습니다.", code: "ADD COLUMN `due_time` time NULL DEFAULT NULL … AFTER `due_date`" },
          { text: "로그인하지 않아도 검색으로 가는 버튼은 그대로 두고, 반려동물 카드 자리에만 로그인 안내를 띄웁니다. 병원 찾기는 계정 없이도 되는 일이라서입니다.", code: "<SearchBt type=\"button\" onClick={() => navigate('/search')}>" },
        ],
      },
      {
        src: "/projects/petmedisearch/02-map.jpg",
        anim: "/projects/petmedisearch/02-map.webp",
        caption: "지도는 지금 보이는 범위만 조회합니다. 넓게 볼 때는 서버가 미리 세어 둔 숫자 풍선으로 묶어서 보여 줍니다.",
        tech: [
          { text: "처음에는 시설 전체를 한 번에 받았습니다(응답 13MB, 마커 2만 개). 지금은 지도가 멈추면 화면 범위 안의 시설만, 화면 가운데에 가까운 것부터 받습니다.", code: ["SELECT * FROM medical_facilities WHERE 1=1 … LIMIT 10000","AND lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?","ORDER BY (POW(lat - ?, 2) + POW(lng - ?, 2)) ASC"] },
          { text: "줌을 넓히면 마커 대신 서버가 격자로 센 숫자 풍선만 그립니다. 개수로 잘라 보내면 잘린 지역이 통째로 사라지던 문제도 함께 풀렸습니다.", code: ["filteredResults.map((place) => (<MapMarker …","<MarkerClusterer averageCenter={true} minLevel={5}>","ROUND(lat, ${digits}) AS cellLat … GROUP BY cellLat, cellLng"] },
          { text: "응답에서 화면이 쓰지 않는 칸 여섯 개를 뺐습니다(16칸 → 10칸).", code: ["SELECT * FROM medical_facilities WHERE 1=1","SELECT ${FACILITY_COLUMNS} FROM medical_facilities WHERE 1=1"] },
        ],
      },
      {
        src: "/projects/petmedisearch/03-map-filter.jpg",
        anim: "/projects/petmedisearch/03-map-filter.webp",
        caption: "업종 필터로 병원만, 약국만, 또는 둘 다 골라 봅니다.",
        tech: [
          { text: "업종을 바꾸면 고른 업종만 서버에 다시 묻습니다. 처음에는 숫자 풍선(집계)에 업종이 전해지지 않아 필터가 무시되고 있었습니다.", code: ["if (selectedCategory === 'onlyHospital') return place.type === '병원';","...(selectedCategory === 'onlyHospital' ? { type: '병원' } : …)"] },
          { text: "업종을 빠르게 바꾸면 먼저 보낸 응답이 늦게 와 새 결과를 덮어써 지도가 요동쳤습니다. 요청에 순번을 매겨 최신 응답만 반영합니다.", code: ["const cells = await fetchPlaceClusters({…}); setClusters(cells);","const seq = ++requestSeqRef.current; … if (seq !== …current) return;"] },
          { text: "원본 데이터가 인허가 기록이라 폐업한 곳이 섞여 있어, 서버가 처음부터 빼고 보냅니다. 지금은 말소 · 휴업도 뺍니다.", code: ["if (onlyOpened && place.dtlstatenm !== '정상') { return false; }","AND (dtlstatenm IS NULL OR dtlstatenm <> '폐업')","HIDDEN_STATES = ['폐업', '말소', '휴업']"] },
        ],
      },
      {
        src: "/projects/petmedisearch/04-search.jpg",
        anim: "/projects/petmedisearch/04-search.webp",
        caption: "지역 이름이나 지점 이름으로 검색하면 지도가 첫 번째 결과로 옮겨 갑니다.",
        tech: [
          { text: "이름이 바뀐 광역 지역(세종특별자치시 · 강원특별자치도 등)을 옛 이름으로 쳐도 찾도록, 검색어를 실제 저장 표기로 넓혀 줍니다. ‘세종시’는 0건에서 132건이 됐습니다.", code: ["AND (bplcnm LIKE ? OR rdnwhladdr LIKE ? OR sitewhladdr LIKE ?)","REGION_ALIASES = { '세종시': '세종특별자치시', … }"] },
          { text: "검색어를 낱말로 나눠 상호에 그대로 맞을수록 위로 올립니다. 검색 로직은 따로 떼어 테스트를 붙였습니다.", code: ["AND (bplcnm LIKE ? OR rdnwhladdr LIKE ? OR sitewhladdr LIKE ?)","(bplcnm LIKE ?) * 3 + (bplcnm LIKE ?) * 2 + (rdnwhladdr LIKE ?)"] },
        ],
      },
      {
        src: "/projects/petmedisearch/05-facility.jpg",
        anim: "/projects/petmedisearch/05-facility.webp",
        caption: "마커를 누르면 상호와 영업 상태, 지번과 도로명 주소가 뜨고, 그 자리에서 즐겨찾기에 담습니다.",
        tech: [
          { text: "지번 주소와 도로명 주소를 두 줄로 따로 보여 주고, 눌러서 복사할 수 있습니다(2024 팀 원본 기능).", code: "{place.sitewhladdr ? (…)} … {place.rdnwhladdr ? (…)}" },
          { text: "전화번호나 주소가 비어 있으면 빈칸 대신 안내 문구를 적습니다(2024 팀 원본 기능).", code: "<p>준비되지 않은 정보입니다</p>" },
          { text: "후기 버튼은 고른 시설을 들고 이동해서, 후기 화면에서 시설을 다시 고르지 않아도 됩니다.", code: ["<a href=\"/review\">후기 작성하기</a>","dispatch(setSelectPlace(place)); navigate('/review');"] },
        ],
      },
      {
        src: "/projects/petmedisearch/06-review.jpg",
        anim: "/projects/petmedisearch/06-review.webp",
        caption: "후기에는 별점과 사진을 5장까지 붙입니다. 다만 후기 목록에는 사진을 싣지 않습니다.",
        tech: [
          { text: "후기 목록에는 사진 대신 장수만 싣고, 사진은 펼친 글 것만 따로 받습니다.", code: ["SELECT * FROM reviews WHERE facility_id = ? ORDER BY created_at DESC","COALESCE(JSON_LENGTH(images), 0) AS image_count"] },
          { text: "같은 작업에서 페이지도 나눴습니다. 사진을 뺀 것과 함께, 같은 목록이 14.4MB에서 725B가 됐습니다.", code: ["… WHERE facility_id = ? ORDER BY created_at DESC","… ORDER BY created_at DESC, review_id DESC LIMIT ? OFFSET ?"] },
          { text: "후기가 5건 이상 쌓이면 AI 요약이 목록 위에 붙고, 제공자 키가 없으면 요약만 빠진 채 목록은 그대로 나갑니다.", code: "if (total < MIN_REVIEWS) return callback(null);" },
          { text: "헤더 아래가 크게 비던 것은 레이아웃 정렬(space-between) 탓이었고 09-23에 고쳤습니다. 이 화면은 그 전에 찍었습니다.", code: ["justify-content: space-between;","const Main = styled.main` flex: 1; …`"] },
        ],
      },
      {
        src: "/projects/petmedisearch/07-community.jpg",
        anim: "/projects/petmedisearch/07-community.webp",
        caption: "커뮤니티는 카테고리 탭 9개에 '통합' 탭을 더했습니다. 탭을 나누는 건 따로 만든 테이블이 아니라 컬럼 하나입니다.",
        tech: [
          { text: "글에 카테고리 칸 하나를 두는 구조는 원본 그대로이고, 늘 비어 있던 ‘통합’ 탭이 조건 없이 전체 글을 보도록 고쳤습니다.", code: ["WHERE p.category_id = ?","${isAll ? '' : 'WHERE p.category_id = ?'}"] },
          { text: "글을 지워도 행을 없애지 않고 지운 시각만 적어서, 글과 댓글을 함께 되살릴 수 있습니다.", code: ["DELETE FROM posts WHERE post_id = ? and user_id = ?","UPDATE posts SET deleted_at = ? WHERE post_id = ? AND deleted_at IS NULL …"] },
          { text: "글 2만 건에서 요청마다 1만 8천 행을 훑던 목록 조회를, 정렬 순서까지 담은 인덱스로 바꿨습니다.", code: ["KEY `category_id` (`category_id`)","idx_posts_category_recent (category_id, deleted_at, created_at)"] },
        ],
      },
      {
        src: "/projects/petmedisearch/08-post-detail.jpg",
        anim: "/projects/petmedisearch/08-post-detail.webp",
        caption: "글 상세에서 댓글을 달 때는 관리자가 등록해 둔 이모티콘도 함께 넣습니다.",
        tech: [
          { text: "댓글 300건이 달린 글을 한 번에 주지 않고, 원댓글 단위로 나눠 그 아래 답글만 딸려 보냅니다(68,081B → 1,363B).", code: ["… WHERE c.post_id = ? ORDER BY c.created_at ASC","… ORDER BY c.created_at ASC, c.comment_id ASC LIMIT ? OFFSET ?"] },
          { text: "이모티콘을 지우면 뒤 번호가 당겨져 같은 주소가 다른 그림이 되는데, 캐시 때문에 옛 그림이 나왔습니다. 캐시를 줄여 봐도 안 돼서, 그림 지문을 주소에 붙였습니다.", code: ["res.set('Cache-Control', 'public, max-age=86400');","res.set('Cache-Control', 'public, max-age=60');","res.set('Cache-Control', cacheControlFor(req.query.v, …content_hash));"] },
          { text: "이모티콘 목록 캐시는 5분에서 1분으로 줄였다가, 같은 날 매번 바뀌었는지만 확인하는 방식으로 바꿨습니다.", code: ["res.set('Cache-Control', 'public, max-age=300');","res.set('Cache-Control', 'public, max-age=60');","res.set('Cache-Control', 'no-cache');"] },
        ],
      },
      {
        src: "/projects/petmedisearch/09-post-write.jpg",
        anim: "/projects/petmedisearch/09-post-write.webp",
        caption: "글을 쓸 때와 고칠 때 같은 편집기를 씁니다.",
        tech: [
          { text: "작성과 수정 화면이 편집기 설정을 따로 들고 있어 한쪽에만 정렬 기능이 빠져 있었습니다. 설정을 공용 하나로 모으고, 본문 사진은 긴 변 900px로 줄여 넣게 했습니다.", code: ["const formats = ['size', 'color', … 'link', 'image'];","formats={QUILL_FORMATS}","const modules = useQuillModules(quillRef);"] },
          { text: "받은 값을 그대로 넣어 빈 제목도 DB에 가서야 막히던 것을, 작성과 수정이 같은 검증 함수를 거치게 했습니다.", code: ["const { category_id, title, content } = req.body;","const { error, value } = validatePost(req.body);"] },
          { text: "헤더를 화면 위에 고정하고 당겨서 새로고침을 붙였습니다(앱 전체).", code: "position: sticky; top: 0; z-index: 30;" },
        ],
      },
      {
        src: "/projects/petmedisearch/10-vaccinations.jpg",
        anim: "/projects/petmedisearch/10-vaccinations.webp",
        caption: "접종·검진 일정은 남은 날짜와 시각을 함께 보여 주고, 알림은 기기마다 따로 켭니다.",
        tech: [
          { text: "알림은 서버가 3일 · 2일 · 1일 전에 한 번씩 웹 푸시로 보냅니다.", code: "const DEFAULT_DAYS = [3, 2, 1];" },
          { text: "보낸 기록을 키로 막아, 작업이 겹쳐 돌아도 같은 일정 알림이 두 번 나가지 않습니다.", code: "INSERT IGNORE INTO vaccination_reminders (vaccination_id, days_before)" },
          { text: "구독은 기기마다 따로라서 알림 토글에 ‘이 기기로’라고 적었습니다.", code: "'이 기기로 3일·2일·1일 전에 알려드려요.'" },
        ],
      },
      {
        src: "/projects/petmedisearch/11-favorites.jpg",
        anim: "/projects/petmedisearch/11-favorites.webp",
        caption: "지도에서 별을 누른 곳은 즐겨찾기에 모입니다.",
        tech: [
          { text: "같은 시설은 기본키로 한 번만 저장됩니다. 없는 시설에도 ‘추가했습니다’가 뜨던 거짓 성공을, 중복일 때만 성공으로 받도록 고쳤습니다.", code: ["INSERT IGNORE INTO favorite_facilities (user_id, facility_id) …","INSERT INTO favorite_facilities … if (err.code === 'ER_DUP_ENTRY')"] },
          { text: "목록에는 업종 배지와 주소 한 줄을 보여 주고, 도로명이 없으면 지번으로 대신합니다. 긴 주소는 말줄임으로 자릅니다.", code: "{f.rdnwhladdr || f.sitewhladdr || '주소 정보가 없습니다'}" },
        ],
      },
      {
        src: "/projects/petmedisearch/12-mypage.jpg",
        anim: "/projects/petmedisearch/12-mypage.webp",
        caption: "마이페이지에는 내가 쓴 글과 댓글, 후기가 모입니다. 목록에는 제목과 날짜만 싣습니다.",
        tech: [
          { text: "내가 쓴 글 목록은 본문 없이 제목과 날짜만 받습니다(같은 계정 3,087B → 153B).", code: ["SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC","SELECT * FROM posts WHERE user_id = ? AND deleted_at IS NULL … LIMIT 20","SELECT post_id, title, created_at FROM posts WHERE user_id = ? …"] },
          { text: "내가 쓴 후기도 사진 대신 장수만 받습니다(같은 계정 214,370B → 289B).", code: ["SELECT * FROM reviews WHERE user_id = ? ORDER BY created_at DESC","SELECT * FROM reviews WHERE user_id = ? … LIMIT 20","COALESCE(JSON_LENGTH(images), 0) AS image_count"] },
          { text: "비밀번호를 바꾸거나 탈퇴하면, 다른 기기에 남아 있던 로그인 토큰을 끊습니다.", code: ["const decoded = jwt.verify(token, …);","if (Number(rows[0].token_version) !== claimed) { delete …authorization }"] },
        ],
      },
      {
        src: "/projects/petmedisearch/13-last-search.jpg",
        anim: "/projects/petmedisearch/13-last-search.webp",
        caption: "위치 권한이 없으면 지도는 서울시청에서 열립니다. 대신 한 번 검색해 옮긴 화면을 기기에 남겨 두어, 다음에 열 때는 그 화면에서 시작합니다.",
        tech: [
          { text: "검색 버튼으로 옮긴 지도의 중심과 확대 단계를 localStorage에 남깁니다. 앱을 닫았다 열어도 남아야 해서 sessionStorage를 쓰지 않았고, 개인정보처리방침에도 적었습니다.", code: ["const KEY = 'petmedi:lastSearchView';","localStorage.setItem(KEY, JSON.stringify(view));"] },
          { text: "처음 열 때 위치를 못 얻었을 때만 그 화면으로 엽니다. 위치 권한 창에 답하는 사이 사용자가 먼저 지도를 옮겼다면 덮지 않습니다.", code: ["locate(openLastSearchView);","if (movedByUserRef.current) return;"] },
          { text: "저장된 값은 읽을 때마다 다시 검사합니다. 비어 있던 좌표가 (0, 0)으로 바뀐 값은 지도 타일이 아예 안 그려져 버립니다.", code: "if (lat === 0 && lng === 0) return false;" },
        ],
      },
    ],

    // 트러블슈팅 — Notion 회고 · 작업 기록에서 옮겼습니다. 문제 · 원인 · 해결 · 결과 순서입니다.
    troubles: [
      {
        title: "업종을 바꿀 때마다 지도가 요동침",
        problem: "전체 · 병원 · 약국을 짧은 간격으로 바꿔 누르면 지도가 결과 사이를 튀어 다니며 크게 흔들렸습니다. 지도를 움직이지 않아도 조회가 계속 나갔습니다.",
        cause: "원인이 넷이었습니다. 지도 SDK가 onCreate를 useLayoutEffect 의존성으로 부르는데 매 렌더 새 함수를 넘겨 첫 조회가 렌더마다 다시 나갔고, 결과가 바뀔 때마다 지도를 옮겨 다시 조회하는 순환이 생겼습니다. 늦게 온 응답이 마지막에 고른 업종의 화면을 덮었고, 클러스터 스타일 배열도 매 렌더 새로 만들어졌습니다.",
        fix: "첫 조회를 onCreate에서 빼고, 지도 이동은 '검색을 실행했다'는 신호에만 반응하게 했습니다. 요청에 순번을 매겨 최신 응답만 반영하고, 클러스터 스타일은 한 번만 만들게 했습니다.",
        result: "업종 6번 클릭에 나가던 조회 6번 → 0번, 클러스터 다시 그리기 18번 → 0번, 검색어 네 글자를 치는 동안의 조회 4번 → 0번.",
        visual: {
          type: "compare",
          rows: [
            { label: "업종 6번 클릭 · 불필요한 조회", before: 6, after: 0, beforeText: "6번", afterText: "0번" },
            { label: "업종 6번 클릭 · 클러스터 다시 그리기", before: 18, after: 0, beforeText: "18번", afterText: "0번" },
            { label: "검색어 4글자 입력 중 조회", before: 4, after: 0, beforeText: "4번", afterText: "0번" }
          ],
          note: "브라우저에서 지도 API 호출과 네트워크 요청을 가로채 횟수를 셌습니다."
        },
      },
      {
        title: "글 3건을 보여 주려고 30.7MB를 받음",
        problem: "홈은 글 3건만 보여 주는데, 분류별 목록 API가 그 분류의 글을 전부 본문째 내려주고 있었습니다. 시드가 100건일 때는 느리지 않아 보이지 않았습니다.",
        cause: "목록 API에 페이지네이션도 서버 쪽 상한도 없었습니다. 가입자 1만 · 글 2만 규모의 복사본 DB를 깔고 나서야 드러났습니다.",
        fix: "page · limit을 붙이고 상한은 서버가 정하게 했습니다. 작성 시각만으로 정렬하면 초 단위 동점에서 같은 글이 두 번 나오거나 빠져서 동점 처리 키를 함께 넣었습니다.",
        result: "30.7MB → 4.6KB. 같은 점검에서 시설 후기 목록 14.4MB → 725B, 댓글 300건짜리 글 68,081B → 1,363B.",
        visual: {
          type: "compare",
          rows: [
            {
              label: "홈 목록 응답",
              before: 30700000.0,
              after: 4600.0,
              beforeText: "30.7MB",
              afterText: "4.6KB"
            },
            {
              label: "시설 후기 목록",
              before: 14400000.0,
              after: 725,
              beforeText: "14.4MB",
              afterText: "725B"
            },
            {
              label: "댓글 300건짜리 글",
              before: 68081,
              after: 1363,
              beforeText: "68,081B",
              afterText: "1,363B"
            }
          ],
          note: "가입자 1만 · 글 2만 규모 복사본 DB 기준입니다. 막대는 같은 줄 안에서만 비교합니다."
        },
      },
      {
        title: "지운 이모티콘 자리에 옛 그림이 나옴",
        problem: "이모티콘을 지우고 새로 올리면 같은 번호 자리에 예전 그림이 나왔습니다.",
        cause: "지운 번호를 당겨 재사용하면서 같은 주소가 시점에 따라 다른 그림을 가리키게 됐고, 브라우저는 주소만 보고 캐시해 둔 옛 사본을 내놓았습니다.",
        fix: "이미지 주소에 파일 해시를 실었습니다. 해시가 맞으면 1년 immutable, 어긋나면 no-store로 응답하고, 해시를 나르는 목록은 no-cache로 바꿨습니다.",
        result: "같은 주소에서 캐시를 허용하면 옛 PNG(1,524B), 무시하면 새 GIF(4,715B)가 오는 것을 재현해 원인을 확인했고, 고친 뒤에는 주소마다 그림 하나만 가리킵니다.",
        visual: {
          type: "flow",
          before: [
            "지운 번호 재사용",
            "같은 주소 · 다른 그림",
            "브라우저가 옛 사본"
          ],
          after: [
            "주소에 파일 해시",
            "그림마다 다른 주소",
            "1년 캐시도 안전"
          ]
        },
      },
      {
        title: "아무 계정으로나 로그인되는 소셜 로그인",
        problem: "소셜 로그인의 state 검증이 저장된 값이 없으면 그냥 통과했습니다. 전체 점검에서는 본문의 소셜 ID만 믿고 아무 계정의 토큰이나 내주는 경로도 찾았습니다.",
        cause: "검증 코드는 있었지만 '값이 없을 때'를 실패로 다루지 않았습니다. 문제의 경로는 화면에서 쓰지 않는데도 열려 있었고, 소셜 ID는 숫자라 차례로 넣어 볼 수 있었습니다.",
        fix: "빈 state를 실패로 막고, 쓰지 않는 경로는 지웠습니다. 같은 PR에서 DB 오류 한 건에 프로세스가 죽던 분기 누락도 고쳤습니다.",
        result: "가짜 ID로 200과 토큰을 받는 상황을 고치기 전에 재현해 두고, 수정 뒤 막히는 것을 확인했습니다.",
        visual: {
          type: "flow",
          before: [
            "소셜 ID만 보냄",
            "서버가 토큰 발급",
            "아무 계정으로 로그인"
          ],
          after: [
            "state가 없으면 실패",
            "안 쓰는 경로 삭제",
            "가짜 ID 거절"
          ]
        },
      },
      {
        title: "성공 응답을 실패로 읽던 데이터 갱신",
        problem: "공공데이터 API로 시설 데이터를 갱신하는 스크립트가 모든 호출을 실패로 처리했습니다. 로그에는 'API 오류 [0] 정상' 이라는 앞뒤가 맞지 않는 메시지가 찍혔습니다.",
        cause: "문서대로 \"00\"만 성공으로 처리했는데 실제 응답은 \"0\" 이었고, 목 서버로는 통과했습니다. 날짜 형식도 문서와 실제가 달랐고, 증분 기준 시각은 드라이버가 UTC로 해석해 9시간 밀렸습니다.",
        fix: "두 성공 코드를 모두 받고, 기준 시각은 Date로 바꾸지 않고 문자열 그대로 다루게 했습니다. 1건씩 넣던 INSERT는 500건 배치 upsert와 트랜잭션으로 바꿨습니다.",
        result: "시설 데이터를 6,122건에서 7,093건으로 갱신했고(신규 971), 지금은 명령 한 줄로 다시 받습니다.",
        visual: {
          type: "flow",
          before: [
            "\"00\"만 성공으로 처리",
            "실제 응답은 \"0\"",
            "모든 호출이 실패"
          ],
          after: [
            "\"0\" · \"00\" 모두 성공",
            "500건 배치 upsert",
            "시설 6,122 → 7,093건"
          ]
        },
      },
    ],
    learned: [
      {
        kind: "learned",
        title: "가입자 1만 · 글 2만 시드를 깔자 30.7MB 목록이 드러났습니다",
        desc: "2024년에는 느린 화면을 보고도 규모 탓으로 넘겼습니다. 이번에는 가입자 1만 · DAU 2,000을 먼저 못박고 그 규모의 시드를 복사본 DB에 깔았습니다. 그러자 30.7MB를 내려주고 3건만 쓰는 목록, 사진이 실린 후기 목록, LIMIT이 없는 전국 검색이 한꺼번에 드러났습니다. 전부 100건일 때는 빠른 화면이었습니다.",
      },
      {
        kind: "learned",
        title: "/mypage/reviews는 LIMIT 20에 SELECT *였습니다",
        desc: "/mypage/reviews에는 '후기에는 사진이 붙어 있어 더더욱 전부 내려보내면 안 됩니다'라는 주석이 달려 있었습니다. 바로 아래 쿼리는 LIMIT 20으로 건수만 줄이고 SELECT *였습니다. 의도는 적혀 있었고 구현만 따라오지 않았습니다. 화면 쪽 타입도 image_count를 받기로 이미 적어 둔 상태였습니다.",
      },
      {
        kind: "learned",
        title: "200 VU를 한 대에서 돌리자 30초 만에 429만 돌아왔습니다",
        desc: "한 대에서 200 VU를 돌리면 요청 제한이 전부 같은 주소로 묶여 30초 만에 429만 돌아옵니다. 그 상태로 측정한 숫자는 서버 성능이 아니라 요청 제한 미들웨어의 처리 속도입니다. 처음 k6 요약도 '체크 97.5% 통과'라고만 말해 무엇이 깨졌는지 알 수 없었고, 깨진 이름을 찍는 줄을 넣고 나서야 원인이 앱이 아니라 복사본 DB의 뒤처진 스키마인 것을 알았습니다.",
      },
      {
        kind: "learned",
        title: "bcrypt cost 12는 그대로 두고, 용량 기준을 로그인 빈도로 바꿨습니다",
        desc: "CPU의 74%를 로그인이 쓰고 있었습니다. 원인은 bcrypt cost 12의 283ms였고, 낮추면 그만큼 무차별 대입이 쉬워집니다. 그래서 강도는 그대로 두고, 용량을 늘릴 때 보는 기준을 동시 접속에서 로그인 빈도로 바꿨습니다. 읽기는 요청당 1.71ms입니다.",
      },
      {
        kind: "open",
        title: "응답 압축이 아직 없습니다",
        desc: "출시 뒤 origin/main을 다시 띄워 측정하다가 찾았습니다. 압축 미들웨어가 아예 없어서 /facilities 응답 99,487B가 헤더 없이 그대로 나갑니다. gzip으로 묶으면 13,802B(−86%)입니다. 부하 시험이 localhost에서 돌아 지연에 잡히지 않았고, 전송량을 컬럼 단위로 줄이면서도 압축은 아무도 보지 않았습니다.",
      },
      {
        kind: "open",
        title: "AI 요약 경로는 부하 시험에 포함되지 않았습니다",
        desc: "부하 시험은 09.15이고 후기 AI 요약은 09.17에 들어왔습니다. 외부 LLM을 호출하는 경로라 지연 특성이 나머지와 전혀 다른데, 그 경로로는 아직 부하를 걸어 보지 않았습니다.",
      },
      {
        kind: "open",
        title: "화면 쪽 테스트가 거의 없습니다",
        desc: "서버 테스트는 128건 중 127건이 통과합니다(1건은 DB가 있어야 해서 건너뜀). 화면은 Vitest 74건이 있지만 전부 유틸 함수 테스트입니다. 지도·검색처럼 상태가 서로를 덮어쓰기 쉬운 자리가 정작 테스트 없이 남아 있습니다.",
      },
      {
        kind: "open",
        title: "시설 데이터가 서울에 한정돼 있습니다",
        desc: "오늘 공공데이터포털에서 다시 받아 보니 서울 25개 자치구 7,120곳(병원 2,238 · 약국 4,882)이고, 좌표가 붙은 곳은 6,649입니다. README는 전국 31,493건이라고 적고 있는데 지금 저장소의 수집 명령이 도는 범위는 서울입니다. README와 달리 실제 DB 기준으로는 서울 지역만 적재된 상태입니다.",
      },
    ],
  },
  {
    slug: "one-line-desk",
    name: "한 줄 데스크",
    group: "personal",
    period: "2026.10.25 ~ 11.25",
    updated: "2026.11.25",
    thumbnail: "/projects/one-line-desk/thumb.jpg",
    // 홈 카드에서 반복 재생하는 무음 실행 영상(11-30, 시연 사이트 좁은 화면에서 질문 한 줄 → 답 카드 11초 · 140KB). 없으면 thumbnail 만 씁니다.
    // 영상은 좁은 화면이라 넓은 화면 thumbnail 과 모양이 달라, 영상 첫 화면을 따로 둡니다(videoPoster).
    video: "/projects/one-line-desk/demo.mp4",
    videoPoster: "/projects/one-line-desk/demo-poster.jpg",
    // 홈 카드 한 줄 설명과 대표 성과(열린 PR #35 의 칸). 그 PR 이 병합되기 전에는 화면에 쓰이지 않습니다.
    cardSummary: "회의실 · 탕비실 · 문의를 한 줄로 묻고 확인 카드로 받는 사내 안내 데스크",
    hero: "/projects/one-line-desk/01-home.jpg",
    tags: ["TypeScript", "React", "Fastify", "PostgreSQL", "PGlite", "Vitest", "MCP", "Fly.io"],
    type: "개인 프로젝트 (1인 개발 · AI 도구 활용)",
    role: "기획 · 설계 결정(ADR) · 프론트엔드 · 백엔드 · 보안 · 배포 전 과정",
    summary:
      "회의실 잡기, 탕비실 채우기, 누구에게 물을지. 한 줄로 쓰면 확인 카드로 돌려주는 사내 안내 데스크입니다. AI는 문장을 해석만 하고, 쓰기는 사람이 확인한 카드로 일어나게 만들었습니다. 회의실 채팅만 AI와 규칙이 같은 일로 볼 때 바로 예약합니다.",
    links: [
      { label: "시연 사이트", href: "https://one-line-desk.vercel.app/" },
      { label: "GitHub 저장소", href: "https://github.com/mick243/One_line_desk" },
    ],

    focus: {
      title: "쓰기는 확인 카드를 거쳐야 하고, 회의실 채팅 예약만 바로 실행합니다",
      body: "AI는 문장을 해석만 하고, 예약 · 요청 같은 쓰기는 사람이 확인한 카드로 일어나게 했습니다. 회의실 채팅에서 직접 시킨 예약만 AI와 규칙이 같은 일로 볼 때 바로 실행합니다. 화면에 보이는 내용도 AI가 지어낸 문장이 아니라 분장표 · 공지의 원문입니다.",
    },
    ui: {
      note: "UI 라이브러리 없이 React 컴포넌트와 CSS를 직접 만들고, 자체 UI·레이아웃 점검 기준을 세워 48건의 화면 오류를 0건으로 잡았습니다.",
    },

    star: [
      {
        key: "P",
        en: "Problem",
        label: "문제",
        title: "어느 메뉴, 어느 부서 일인지부터 찾아야 했습니다",
        body: [
          "회사에서는 일이 생길 때 어느 메뉴, 어느 부서 일인지부터 찾아야 하는 번거로움이 있고, 직원이 물어볼 곳을 빠르게 찾아 주면 해당 담당자가 문의를 받습니다.",
          "바쁘게 돌아가는 업무 속에서 단계를 하나라도 줄이기 위해, 한 줄로 물으면 근거와 함께 담당과 다음 행동을 알려 주는 안내 데스크를 기획했습니다.",
        ],
        points: [
          "직원: 출입카드 분실, 명함, 탕비실 물품 신청, 비품 고장 신고처럼 자주 하는 업무가 아니거나 다른 부서를 거쳐야 하는 일은 번거롭습니다. 회의실은 그룹웨어 화면에서 조건을 하나씩 골라 잡아야 합니다.",
          "탕비실: 같은 상품을 사람마다 \"제로콜라\", \"코카콜라 제로 355\"처럼 다르게 말해 요청이 흩어집니다.",
          "총무: 회의실, 비품, \"누구한테 물어봐요\" 같은 문의를 일일이 받는 번거로움이 생길 때가 있습니다. 탕비실 요청은 일일이 조사해서 합쳐야 하는 번거로움이 있습니다.",
          "담당 부서: 업무 분장표가 낡아도 고칠 신호가 없고, 엉뚱한 부서로 온 문의를 다시 돌려보냅니다.",
        ],
      },
      {
        key: "A",
        en: "Analyze",
        label: "분석",
        title: "규칙이 먼저 읽고 AI를 한 번만 부르는 순서를 골랐습니다",
        points: [
          "문장 해석: 규칙만 쓰면 다른 말과 줄임말(\"법카 잃어버림\")을 놓치고, AI만 쓰면 같은 문장에 다른 답이 나와도 알아챌 길이 없습니다. 규칙이 먼저 읽고 AI를 한 번 부르는 순서를 골랐습니다.",
          "근거: AI가 카드 문장을 쓰고 나중에 검사하면 지어낸 말을 다 잡는다는 보장이 없고, 인용 기능만 믿기엔 인용문 사이의 설명을 AI가 임의로 지어낼 위험이 있습니다. 그래서 AI는 분장표 행 번호만 고르고, 화면은 원문을 그대로 그리게 했습니다.",
          "AI 호출: 기능마다 AI를 따로 부르면 데이터 등급 검사와 모델 고정이 흩어지고, 대화를 기억하는 비서는 질문이 다른 기능으로 섞입니다. 호출은 한 곳에서, 요청 하나에 한 번만 하게 했습니다.",
          "규칙 먼저: AI를 붙이기 전 낱말 규칙이 검증 문장 40개 중 5개에서 틀린 팀을 골라, AI보다 규칙의 오답을 먼저 고치기로 했습니다.",
        ],
      },
      {
        key: "A",
        en: "Action",
        label: "행동",
        title: "질문 원문은 저장하지 않고, 예약은 확인 카드와 DB 제약으로 막았습니다",
        points: [
          "질문 원문을 저장하지 않는 대신 여러 턴 대화와 오류 재현을 포기했고, 그 빈자리는 정답을 단 가상 문장으로 정답률을 측정해 채웠습니다.",
          "회의실 채팅 바로 예약은 AI와 낱말 규칙이 같은 일로 볼 때만 실행하고, 바로 취소 버튼과 하루 상한을 함께 두었습니다. 다르게 보면 확인 카드로만 보여 줍니다.",
          "확인 카드를 누르는 순간 서버가 빈 회의실인지 다시 확인해, 왕복이 한 번 늘더라도 같은 예약이 두 번 실행되지 않게 했습니다.",
          "남은 연차는 AI가 아니라 서버 규칙이 계산하고 AI는 질문만 해석합니다. 회사마다 다른 규정은 코드로 더해야 하지만, 숫자가 늘 같고 시험으로 지킬 수 있습니다.",
        ],
      },
      {
        key: "R",
        en: "Result",
        label: "결과",
        title: "담당 팀 오답 5 → 0, 자동 테스트 1,608건 통과",
        body: "정답을 단 문장으로 낱말 규칙과 AI의 정답률을 따로 세고, 화면과 서버 시험이 CI에서 함께 확인합니다.",
        points: [
          "담당 팀 안내 오답 5건 → 0건 (AI 없이 규칙 보강만으로)",
          "정답을 단 문장 52개로 측정한 정답률: 낱말 규칙 39/52, AI 51/52",
          "‘잡지 마’ 같은 금지 문장 40개 · 허용 문장 20개를 화면과 서버 시험이 함께 확인합니다.",
          "PR 51개를 병합했고(마지막 11.25), 자동 테스트 1,608건이 CI에서 모두 통과합니다.",
        ],
      },
    ],

    // 2026.11.10 main f8521c0 기준. 시험 수는 CI, 코드 수치는 git 추적 파일 집계입니다.
    // 11.25 PR #55 병합(183857b) 뒤 CI 시험 수 : 공용 182 · 서버 1,336 · 웹 90 = 1,608
    // (11.20 #49 뒤 179 · 1,308 · 86 = 1,573, 그전 179 · 1,150 · 71 = 1,400).
    dataflow: {
      desc: "AI는 문장을 해석만 하고, 쓰기는 확인 카드를 거치되 회의실 채팅 예약만 AI와 규칙이 같은 일로 볼 때 바로 실행하도록 길을 나눴습니다. 번호는 설계에서 지킨 자리입니다.",
      lanes: [
        { key: "client", label: "화면" },
        { key: "server", label: "서버 (Fastify)" },
        { key: "store", label: "저장소 · 외부" },
      ],
      nodes: {
        web: { label: "웹 화면", lane: "client", note: "한 줄 입력 · 후보 카드 · 확인 시트 (React)" },
        aiapp: { label: "바깥 AI 앱", lane: "client", note: "Claude 등이 OAuth로 붙어 읽기 도구만 호출" },
        api: { label: "API", lane: "server", note: "/api/ask는 읽기만, 쓰기는 /api/plans로만" },
        rules: { label: "규칙 엔진", lane: "server", note: "낱말 규칙과 날짜 · 인원 슬롯 해석" },
        gateway: { label: "AI 게이트웨이", lane: "server", note: "자료 등급 · 하루 상한 · 응답 구조 검증, 쓰기 도구 없음" },
        plan: { label: "확인 카드", lane: "server", note: "사람이 확인하면 한 번만 실행" },
        mcp: { label: "읽기 전용 MCP", lane: "server", note: "도구 전부 읽기, 예약자 · 본문 칸은 내보내지 않음" },
        llm: { label: "LLM", lane: "store", kind: "entity", note: "분류와 슬롯 추출만 (시연은 Gemini Flash)" },
        db: { label: "PostgreSQL · PGlite", lane: "store", note: "예약 · 확인 카드 · 감사 로그 · AI 사용량(본문 없이)" },
      },
      paths: [
        { name: "묻기", steps: ["web", "한 줄 문장", "api", "빈 방 · 행 읽기", "db"] },
        { name: "AI 해석", steps: ["api", "문장 + 오늘 날짜", "gateway", "분류 요청", "llm"] },
        { name: "AI 없을 때", steps: ["api", "낱말 · 슬롯", "rules", "후보 카드 + 제안 토큰", "web"] },
        { name: "확인 후 쓰기", steps: ["web", "확인 누름", "plan", "예약 · 요청 한 번 쓰기", "db"] },
        { name: "바깥 읽기", steps: ["aiapp", "읽기 요청(OAuth)", "mcp", "빈 방 · 공지 조회", "db"] },
      ],
      fixes: [
        { node: "rules", text: "AI를 붙이기 전에 규칙부터 고쳐 담당 팀 안내 오답 5건 → 0건(검증 문장 40개)" },
        {
          node: "gateway",
          text: "모델 응답은 정해진 JSON 구조로 검증하고, 상한 · 실패 · 꺼짐이면 규칙 결과로 돌아가 카드를 그대로 보여 줍니다.",
        },
        {
          node: "plan",
          text: "쓰기는 확인한 카드로만 일어납니다. 예외는 회의실 채팅에서 직접 시킨 예약 · 장비 대여뿐이고, 운영 스위치와 하루 상한 안에서 규칙과 모델 해석이 같을 때만 서버가 계산한 값으로 실행합니다.",
        },
      ],
      note: "시연 배포 기준: 웹은 Vercel, API는 Fly.io 한 대, DB는 PGlite입니다. MCP는 운영자 스위치로 열며 시연에서는 꺼 두었습니다.",
    },
    perf: [
      {
        title: "고치기 전과 후 (원래 커밋 · 회의록에서 다시 찾은 값)",
        rows: [
          { what: "담당 카드가 틀린 팀을 고름", sub: "정답을 단 문장 40개 · 분장표 밖 15개, 규칙 보강", was: "5건 · 9건", now: "0건 · 2건", delta: "AI 없이" },
          { what: "서버 시험 전체 시간", sub: "마이그레이션 끝낸 PGlite 스냅숏", was: "약 10분", now: "약 3분 20초", delta: "−67%" },
          { what: "웹 첫 JS", sub: "역할 화면 나눠 불러오기", was: "372.23 KB", now: "334.34 KB", delta: "−10%" },
          { what: "운영 설치 크기", sub: "웹 전용 패키지를 개발 의존성으로", was: "174 MB", now: "97 MB", delta: "−44%" },
          { what: "마이그레이션 파일", sub: "모듈마다 하나 · pg_dump 비교 차이 0", was: "23개", now: "7개", delta: "−70%" },
          { what: "자체 UI 점검", sub: "기준 위반 · 습관", was: "48 · 141", now: "0 · 0", delta: "리디자인" },
          { what: "기록 보관", sub: "보낸 문의 · 앱 안 알림", was: "90일 · 30일", now: "7일 · 7일", delta: "최소 보관" },
        ],
        extra:
          "담당 카드 줄은 AI를 붙이기 전에 규칙부터 고친 결과입니다. 마이그레이션은 실제 PostgreSQL 17에 옛 23개와 새 7개를 각각 적용해 표 46 · 칸 399 · 제약 185 · 인덱스 112가 같은지 비교한 뒤 합쳤습니다.",
      },
    ],

    // 작업 기록 — 저장소 git 로그와 PR 을 날짜순으로 묶었습니다. 날짜는 커밋 날짜입니다.
    timeline: [
      {
        phase: "기획과 네 기능",
        range: "2026.10.25 ~ 10.26",
        summary: "기획 문서(PRD · ADR)에서 시작해 모듈 에이전트 다섯을 병렬로 돌려 네 기능을 올렸습니다.",
        entries: [
          {
            date: "10.25",
            title: "기획과 초반틀",
            desc: "기존 제품 판정에서 회의실 · 공지는 그룹웨어가 하니 얇게, 탕비실 합치기와 공정 주문안은 없는 것이라 좁게 만들기로. 공통 바닥(DB · AI 게이트웨이 · 감사 로그 · plan)부터 깔았습니다.",
          },
          {
            date: "10.26",
            title: "네 기능 구현과 화면 개편",
            desc: "담당 찾기 · 공지, 회의실, 같이 채워요, 읽기 전용 MCP. 리드가 바닥과 통합을, 모듈 에이전트가 자기 폴더와 마이그레이션 번호 구간만 맡았습니다. 기능마다 페이지를 나누고 문의 · 앱 안 알림 · 회의 초대(임시 IdP)를 더했습니다.",
          },
        ],
      },
      {
        phase: "출시 준비와 QA",
        range: "2026.10.27 ~ 10.31",
        summary: "출시 준비 회의에서 나온 P0를 닫고, 외부 QA를 가정한 실행 시험으로 결함을 고쳤습니다.",
        entries: [
          {
            date: "10.27",
            title: "출시 1주 차 P0 · 남은 연차",
            desc: "PM · 백엔드 · 프론트 · 보안 · DevOps · QA 6역할 회의의 P0를 고치고, 연차는 '서버 규칙 계산 + AI는 질문 해석만 + 본인 것만'으로 정했습니다.",
          },
          {
            date: "10.28",
            title: "규칙 버그 · 회의실 채팅 · 접속기록",
            desc: "AI를 붙이기 전에 규칙의 오답부터(담당 카드 틀린 카드 5 → 0). 회의실 입력 칸 하나로 찾기와 예약, 장비 대여. 법정 접속기록 표(고칠 수 없음 · 1년)와 쉬는 시간 끊기. 64케이스 실행 시험의 높음 · 보통 결함을 같은 날 고쳤습니다.",
          },
          {
            date: "10.29",
            title: "웹 배포 준비 회의 · 운영 이미지 · CI",
            desc: "8역할 회의의 P0 바닥부터. 다단계 · 비루트 이미지 하나가 화면과 보안 머리까지 주고, 상태 확인을 live · ready로 나눴습니다. CI를 처음 붙였습니다(지금은 서식 · 타입 · 시험, 실제 PostgreSQL, 이미지 연기 시험 세 잡).",
          },
          {
            date: "10.30",
            title: "시연 배포",
            desc: "웹은 Vercel, API는 Fly.io 도쿄 한 대(안 쓸 때 재움)로 올렸습니다. 이후 배포는 두 곳에 같은 전체 커밋 SHA로 올렸습니다.",
          },
        ],
      },
      {
        phase: "AI와 기능 넓히기",
        range: "2026.11.01 ~ 11.05",
        summary: "홈 AI 채팅과 MCP 도구를 넓히고, AI를 어디에 쓸지는 정답률 표로 측정해서 정했습니다.",
        entries: [
          {
            date: "11.02",
            title: "MCP 연결 방식 개정",
            desc: "동적 등록이 없으면 Claude Code가 붙지 못했습니다. 우리 서버가 인가 서버가 되어 PKCE S256 · resource · aud를 검사하고, CLI 용 공개 클라이언트는 루프백 포트를 허용했습니다.",
          },
          {
            date: "11.03",
            title: "하루 PR 여섯 개",
            desc: "병가, 읽기 전용 MCP 도구 9개, 홈 AI 채팅, AI 공급자 Anthropic · Gemini 중 하나, 같은 팀 일정, 반차. 마이그레이션 14 → 7과 시험 DB 스냅숏으로 서버 시험이 약 10분에서 약 3분 20초로.",
          },
          {
            date: "11.05",
            title: "AI 정답률 표 · 홈 개선 · 문의함",
            desc: "정답을 단 가상 문장으로 규칙과 AI를 따로 세는 표와 운영자 화면. 첫 측정 뒤 '빔프로젝터' 해석 실패를 고쳤습니다. 처음 쓰는 직원 점검으로 홈에서 바로 답하기 · 반복 예약 · PC 두 칸 화면.",
          },
        ],
      },
      {
        phase: "정확도 · 디자인 · 마무리",
        range: "2026.11.06 ~ 11.10",
        summary: "휴가는 그룹웨어 옆에 붙는 쪽으로 정하고, 정확도를 다듬은 뒤 화면을 새로 입혔습니다.",
        entries: [
          {
            date: "11.06",
            title: "휴가 A안 · 마이그레이션 23 → 7",
            desc: "결재는 그룹웨어가, 앱은 신청 전 카드와 승인 뒤 반영만. 법 · 보안 · 아키텍처 · 시장 네 관점의 검토가 모두 '옆에 붙기'를 권했습니다. 마이그레이션은 모듈마다 하나로 합치고 구조 차이 0을 확인했습니다.",
          },
          {
            date: "11.07",
            title: "휴가 정확도 · 공지 대상 알림",
            desc: "공휴일 · 회사 휴일, 시간 단위 연차, 5인 미만 사업장 · 주말 근무자. 새 공지는 AI가 받을 사람 조건을 제안하고 총무가 확인한 뒤에만 알림을 보냅니다.",
          },
          {
            date: "11.08",
            title: "UI 점검 기준 세우고 다시 손봄",
            desc: "점검 기준 위반 48 → 0 · 습관 141 → 0, 웹 시험 71개. 이어서 색을 차갑고 밝은 푸른 회색으로 다시 맞췄습니다.",
          },
          {
            date: "11.10",
            title: "결재 차례 알림",
            desc: "가상 그룹웨어에서 휴가 기안이 올라가면 팀장에게, 팀장이 승인하면 인사팀에게 '결재할 휴가 신청서가 왔어요'만 알립니다.",
          },
        ],
      },
    ],

    gallery: [
      {
        src: "/projects/one-line-desk/01-home.jpg",
        anim: "/projects/one-line-desk/01-home.webp",
        caption: "홈에서 한 줄로 물으면 담당 카드가 곧바로 나옵니다. 질문 원문은 저장하지 않습니다.",
        tech: [
          { text: "AI는 담당 후보 가운데 번호 하나(또는 ‘없음’)만 고르고, 카드에 보이는 글은 서버가 분장표 원문 그대로 그립니다. 그래서 모델이 틀려도 없는 내용을 지어내지 못합니다.", code: "z.enum(['none', ...candidates.map((_, i) => String(i + 1))])" },
          { text: "휴가 질문은 규칙이 먼저 읽고, 규칙이 못 읽을 때만 모델을 부릅니다.", code: ["if (!LEAVE_WORDS.test(text)) return { ...rule, viaAi: false };","if (… || ruleRead || !USE_VERB.test(text)) return { ...rule, viaAi: false };","ruleRead = … || rule.planHours > 0 || rule.holidaysSkipped.length > 0 || …"] },
          { text: "질문 원문은 DB · 로그 · 브라우저 저장소 어디에도 남기지 않습니다. 감사 로그는 정해 둔 칸만 받고, 11.24부터는 값도 코드 모양(120자 이내)인지 검사해 문장이 섞여 들어오지 못하게 했습니다.", code: "if (!ALLOWED_KEYS.has(key)) throw new Error(`감사 로그에 없는 칸이에요: ${key}`);" },
        ],
      },
      {
        src: "/projects/one-line-desk/02-rooms-preview.jpg",
        anim: "/projects/one-line-desk/02-rooms-preview.webp",
        caption: "보내기 전에 이 문장이 '찾기만 해요'인지 '바로 예약돼요'인지 먼저 알려 줍니다.",
        tech: [
          { text: "서버는 브라우저가 보여 준 미리 알림과 판단이 같을 때만 실행합니다.", code: ["const command = isCommand(text);","const command = (intent === 'reserve' && preview === 'may-run-reserve') || …"] },
          { text: "‘잡아 줘 · 빌려 줘’처럼 쓰기 동사가 있어야 시키는 말로 보고 [예약하기]로 바뀝니다. 예전에는 ‘알려 줘’ 같은 말끝만 보고도 명령으로 읽었습니다.", code: ["return COMMAND_END.test(plain);","if (!RESERVE_VERB.test(plain) && !RENT_VERB.test(plain)) return false;"] },
          { text: "자동 실행은 모델이 고른 일 · 장비가 규칙과 같을 때만 하고, 같은 요청은 한 번만, 사람마다 하루 5번까지입니다.", code: ["command: out.command && ruled.command","command: out.command && ruled.command && agrees"] },
        ],
      },
      {
        src: "/projects/one-line-desk/03-rooms-candidates.jpg",
        anim: "/projects/one-line-desk/03-rooms-candidates.webp",
        caption: "후보 회의실마다 맞은 조건을 보여 주고, 카드에는 '아직 예약되지 않았어요'라고 적어 둡니다.",
        tech: [
          { text: "길이를 말하지 않으면 1시간으로 잡고, 이제는 그렇게 했다고 답에 적습니다.", code: ["minutes: slots.minutes ?? defaultMinutes,","const lengthNote = slots.minutes ? '' : ` · 길이를 말하지 않아 …으로 봤어요…`;"] },
          { text: "읽은 조건을 칩으로 보여 주고, 칩을 고치면 새 창을 띄우지 않고 그 자리에서 다시 찾습니다.", code: ["actions.show({ title: '회의실 후보', cards: res.cards });","if (onResults) onResults(res.cards);"] },
          { text: "‘3시 90분’의 90분은 길이로 읽고, 오전 · 오후가 없는 ‘7시’는 되묻도록 규칙을 고쳤습니다.", code: ["text.match(/(오전|오후)?\\s*(\\d{1,2})\\s*시\\s*(반|(\\d{1,2})\\s*분)?/)","const rest = text.replace(/\\d{1,2}\\s*시(?!간)\\s*(?:반|[0-5]?\\d\\s*분)?/g, ' ');"] },
        ],
      },
      {
        src: "/projects/one-line-desk/04-rooms-confirm.jpg",
        anim: "/projects/one-line-desk/04-rooms-confirm.webp",
        caption: "확인 시트에서 [예약하기]를 누르면, 그 순간 회의실이 아직 비어 있는지 한 번 더 확인하고 예약합니다.",
        tech: [
          { text: "예약은 ‘제안 → 확인 시트 → 실행’ 순서로만 일어나고, 확인 시트를 건너뛰는 실행은 막혀 있습니다.", code: "return { status: 'sheet', planId, sheet: await handler.sheet(…), … };" },
          { text: "확인이 두 번 와도 ‘제안’ 상태일 때만 ‘실행 중’으로 바뀌어 한 번만 실행됩니다.", code: "update plans set state = 'executing' where id = $1 … and state = 'proposed'" },
          { text: "시간이 겹치는 예약은 코드가 아니라 DB 제약이 막습니다.", code: "exclude using gist (room_id with =, slot with &&)" },
          { text: "다른 사람에게는 예약자 이름 대신 ‘예약됨’만 보입니다.", code: "(source = 'app' and pseudonym_id = $4) as mine" },
        ],
      },
      {
        src: "/projects/one-line-desk/05-rooms-now.jpg",
        anim: "/projects/one-line-desk/05-rooms-now.webp",
        caption: "지금 비어 있는 회의실을 내 층부터 보여 주고, 점검 중인 설비도 함께 알려 줍니다.",
        tech: [
          { text: "읽기만 하는 질문이라 확인 없이 바로 답합니다.", code: "case 'overview': return { ...base, ...(await this.overview(…)) };" },
          { text: "장비 · 대여 · 설비 점검을 따로 관리해서, 총무가 점검 중으로 바꾸면 카드에 바로 나옵니다.", code: "create table room_facility_status (… primary key (room_id, facility))" },
          { text: "줄을 누르면 하루 일정이 30분 단위로 열립니다. 날짜를 빠르게 바꿔도 늦게 온 응답이 새 날짜 일정을 덮지 않습니다.", code: ["setDay(await apiRequest<RoomDayResponse>('GET', `…/day?date=${date}`));",".then((d) => { if (!alive) return; setDay(d); … })"] },
        ],
      },
      {
        src: "/projects/one-line-desk/06-notices.jpg",
        anim: "/projects/one-line-desk/06-notices.webp",
        caption: "공지는 제목과 게시일, 원문 한 줄만 보여 줍니다. 본문은 원문에서 읽습니다.",
        tech: [
          { text: "공지 본문은 우리 DB에 두지 않고, 물을 때 게시판 사본에서 그 공지만 읽습니다.", code: "const body = bodies.get(hit.id);" },
          { text: "질문에 맞는 문장 하나를 고치지 않고 그대로 보여 줍니다. AI는 문장 번호만 고르고, 요약이나 새 문장은 만들지 않습니다.", code: "const PickSchema = z.object({ pick: z.number().int().min(1) });" },
          { text: "모델이 실패하면 낱말 규칙으로 고른 문장을 씁니다.", code: "return { sentence: sentences[ruled]!, byModel: false };" },
        ],
      },
      {
        src: "/projects/one-line-desk/07-pantry-preview.jpg",
        anim: "/projects/one-line-desk/07-pantry-preview.webp",
        caption: "탕비실에 올리기 전에 우리 층 모두에게 보일 이름을 미리 보여 줍니다. 올린 사람인 내 이름은 드러나지 않습니다.",
        tech: [
          { text: "미리보기 카드가 곧 확인 단계이고, [올리기]는 제안 토큰을 키로 한 번만 게시됩니다.", code: "const receiptKey = `plan:${payload.jti}`;" },
          { text: "게시 직전에 이름을 다시 검사해 사람 이름 · 연락처 같은 글자를 막습니다. 직원 명부의 이름까지 걸러 내도록 넓혔습니다.", code: ["const check = checkItemName(name);","return checkItemName(name, { personNames });"] },
          { text: "방금 같은 품목이 올라왔으면 새 글 대신 +1로 합치고, 1인 1표에 누가 표를 줬는지는 보이지 않습니다.", code: "sameItemCard({ target: { bundleId: top.bundleId, … }, justPosted: true })" },
        ],
      },
      {
        src: "/projects/one-line-desk/08-leave.jpg",
        anim: "/projects/one-line-desk/08-leave.webp",
        caption: "휴가를 신청하기 전에 남은 연차와 소멸일, 규정 한 줄을 카드로 보여 줍니다. 신청은 그룹웨어로 넘깁니다.",
        tech: [
          { text: "앱 안의 휴가 승인을 끄고 그룹웨어 신청으로 넘깁니다. 결재 원본을 맡으면 3년 보존 의무가 7일 보관 원칙과 부딪히기 때문입니다.", code: ["await inquiries.decide(req.deskUser!, req.params.id, req.body);","if (!ctx.config.leaveInApp) throw leaveInAppOff();"] },
          { text: "남은 연차는 앱이 늘 계산하던 것을, 근태 기록의 숫자를 먼저 쓰고 없을 때만 계산해 그 사실을 카드에 적게 바꿨습니다. 5인 미만 사업장은 계산하지 않습니다.", code: ["const balance = computeLeave(record, today);","if (hr && hr.periodStart <= today && today <= hr.periodEnd) … source: 'hr'","if (policy.smallWorkplace) return null;"] },
          { text: "AI에는 질문 문장만 보내고, 연차 숫자는 보내지 않습니다.", code: "z.object({ aboutAnnualLeave: z.boolean(), planFullDays: …, planHalfDays: … })" },
        ],
      },
      {
        src: "/projects/one-line-desk/09-ai-eval.jpg",
        anim: "/projects/one-line-desk/09-ai-eval.webp",
        caption: "운영자 화면의 정답률 표입니다. 직원이 쓴 글은 쓰지 않고, 정답을 단 가상 문장으로만 셉니다.",
        tech: [
          { text: "정답을 달아 둔 가상 문장으로 낱말 규칙과 AI의 정답률을 따로 셉니다. 직원이 쓴 글은 쓰지 않습니다.", code: "const out: CaseResult[] = cases.map((c) => ({ ...c, rule: byRules(c) }));" },
          { text: "이 화면은 AI를 붙이지 않은 로컬이라 규칙 칸만 찼습니다(44/56, 79%). 모델을 붙이면 [AI로 다시 재기]로 AI 칸도 채워집니다.", code: "ai: ran ? rows.filter((r) => r.ai === r.expect).length : null," },
          { text: "‘빔프로젝터’ 문장이 매번 틀리던 원인도 이 표로 찾았습니다. 장비 이름을 정해 둔 목록 대신 글자로 받아 서버 사전으로 다시 맞추고, 실패 종류를 기록합니다.", code: ["kinds: z.array(z.enum(LOAN_KINDS)).max(LOAN_KINDS.length),","const kinds = loanKindsIn(out.kinds.join(' ')).slice(0, MAX_KINDS);"] },
        ],
      },
      {
        src: "/projects/one-line-desk/10-team-today.jpg",
        caption: "홈의 '오늘 우리 팀' 줄에는 휴가와 자리비움 인원수만 보이고, 펼쳐야 이름이 나옵니다.",
        tech: [
          { text: "홈에는 같은 부서에서 오늘 빠지는 사람 수만 보여 주고, [누구인지 보기]를 눌러야 이름과 시간을 보여 줍니다. 이름을 볼 때마다 접속기록이 남고, 휴가 종류 · 사유와 회의는 읽지 않습니다.", code: ["return { enabled: true, team: user.department, leave: leave.length, away: away.length, … };","await ctx.access.record({ … action: 'team.headcount', subjectRefs: refs, … });"] },
          { text: "나를 포함해 3명 이하인 팀은 수만으로도 누구인지 드러나서, 수도 이름도 보여 주지 않습니다.", code: "if (d.members.length <= TEAM_TODAY_SMALL) return { ...off(user), small: true };" },
          { text: "회사마다 켜는 같은 팀 일정 스위치 아래에 두어, 꺼져 있으면 아무것도 읽지 않습니다. 홈을 열 때마다 근태 시스템을 부르지 않도록 부서마다 5분만 기억합니다.", code: ["if (!ctx.ops.get().teamSchedule || !user.department) return off(user);","const CACHE_MS = 5 * 60_000;"] },
        ],
      },
      {
        src: "/projects/one-line-desk/11-repeat-missed-week.jpg",
        caption: "매주 반복 예약에서 이미 차 있어 빠진 주가 생기면, 같은 시간에 비어 있는 다른 회의실을 버튼 하나로 붙입니다.",
        tech: [
          { text: "반복 예약에서 뺀 주마다, 처음 찾을 때와 같은 조건(인원 · 장비 · 층)으로 같은 시간에 빈 다른 회의실 1순위를 찾아 [그날 ○○ 잡기] 버튼으로 붙입니다. 빈 곳이 없는 주는 버튼이 없고, 버튼은 4개까지입니다.", code: ["const MISSED_WEEK_ACTIONS = 4;","searchSlots({ rooms, busy, query: weekQuery, start: w.start, end: w.end, now, home: user.floor }).candidates[0]"] },
          { text: "버튼을 눌러도 바로 잡지 않고, 다른 예약처럼 확인 시트를 한 번 거칩니다.", code: "out.push(this.primaryFor(user, best, weekQuery, `${dayLabel(date)} ${best.room.name} 잡기`));" },
          { text: "같은 날 초대에 답하지 않은 사람에게 다시 알리는 버튼과 회의 10분 전 알림도 더했습니다. 둘 다 한 사람에게 한 번만 갑니다.", code: "note: '앱 알림만 한 번 더 가요. 한 사람에게 한 번만 보낼 수 있어요'" },
        ],
      },
      {
        src: "/projects/one-line-desk/12-cafe-reorder.jpg",
        anim: "/projects/one-line-desk/12-cafe-reorder.webp",
        caption: "홈에서 메뉴 이름 없이 ‘늘 먹던 걸로’라고만 써도 마지막 주문으로 카페 주문 카드가 채워집니다. 주문은 확인 시트에서 한 번 더 눌러야 들어갑니다.",
        tech: [
          { text: "AI는 ‘지난 주문을 다시 하려는 말인지’만 판단합니다. 지난 주문 내용과 금액은 AI에 보내지 않고, 서버가 내 마지막 주문으로 줄을 채웁니다.", code: ["reorder: z.boolean().default(false),","const last = await this.repeatable(user, menu);"] },
          { text: "마지막 주문은 취소한 것을 빼고 읽습니다. 그사이 없어졌거나 품절된 메뉴 · 옵션은 빼고 카드의 ‘알아 둘 것’에 알립니다.", code: "const kept = items.filter((i) => byId.has(i.menuId) && !byId.get(i.menuId)!.soldOut);" },
          { text: "AI가 실패하거나 계약 전일 때는 낱말 규칙이 대신 판단합니다. ‘지난번처럼 회의실 잡아 줘’처럼 다른 기능 낱말이 함께 있으면 카페 주문으로 보지 않습니다.", code: "export const isCafeReorder = (text: string): boolean => CAFE_REORDER.test(text) && !CAFE_REORDER_NOT.test(text);" },
        ],
      },
    ],

    // 트러블슈팅 — Notion 회고 · 작업 기록에서 옮겼습니다. 문제 · 원인 · 해결 · 결과 순서입니다.
    troubles: [
      {
        title: "묻기만 했는데 예약이 실행될 수 있음",
        problem: "회의실 채팅이 문장 끝 모양만 보고 실행 여부를 정해서, '찾아 줘' 같은 조회나 '잡지 마', '3시 말고' 같은 말도 실행 대상이 될 수 있었습니다.",
        cause: "명령 판별 함수가 끝말만 봤고 쓰기 동사 · 부정 · 고쳐 말하기를 따지지 않았습니다. 모델 해석이 규칙과 달라도 실행될 수 있었습니다.",
        fix: "쓰기 동사가 있고 조회 부탁 · 부정 · 고쳐 말하기가 없을 때만 명령으로 봅니다. 서버는 화면의 미리 보기와 같은 결과일 때만 실행하고, 모델은 실행을 낮출 수만 있습니다. 값이 둘이면 카드만 보여 줍니다.",
        result: "금지 40 · 허용 20 문장 표를 화면과 서버 시험이 함께 쓰고, 전체 시험(공유 149 · 서버 654 · 웹 19)을 통과했습니다.",
        visual: {
          type: "flow",
          before: [
            "문장 끝 모양만 봄",
            "'잡지 마'도 명령",
            "잘못된 예약 위험"
          ],
          after: [
            "쓰기 동사 · 부정 · 고쳐 말하기 확인",
            "서버가 미리 보기와 대조",
            "금지 40 · 허용 20 통과"
          ]
        },
      },
      {
        title: "AI가 '빔프로젝터'를 줄여 보냄",
        problem: "정답률 표로 처음 측정했을 때 '빔프로젝터' 장비를 묻는 문장이 매번 실패했습니다.",
        cause: "모델이 목록 값 '빔프로젝터'를 '프로젝터'로 줄여 보냈습니다. 구조화 출력의 목록 제약이 API에서 강제되지 않아 그대로 들어왔습니다.",
        fix: "모델 출력을 그대로 믿지 않고 서버의 낱말 사전으로 다시 맞추고, 실패 종류를 기록하게 했습니다.",
        result: "같은 52문장으로 다시 측정하니 낱말 규칙 39/52, AI 51/52였습니다.",
        visual: {
          type: "flow",
          before: [
            "모델이 '프로젝터'로 줄임",
            "목록 제약이 강제되지 않음",
            "장비 문장 매번 실패"
          ],
          after: [
            "서버 낱말 사전으로 다시 맞춤",
            "실패 종류 기록",
            "AI 51/52 정답"
          ]
        },
      },
      {
        title: "CI가 돌기 전에 머지되어 main 실패",
        problem: "PR을 머지한 뒤 main의 CI가 시험 하나에서 실패했습니다. 같은 날 Vercel 배포도 실패했습니다.",
        cause: "gh pr checks --watch는 검사가 아직 등록되지 않았으면 바로 끝납니다. 이를 통과로 보고 CI 전에 머지했습니다. Vercel은 커밋 짧은 번호로 올려서 실패했습니다.",
        fix: "다음 PR로 시험을 고치고, 순서를 '검사 3개 등록 확인 → 통과 → 머지 → main CI 통과 → 배포'로 정했습니다. 서버와 웹 모두 40자 전체 커밋 번호로 배포합니다.",
        result: "이후 PR과 main이 세 잡 모두 통과했고, 웹과 서버가 같은 커밋으로 배포됩니다.",
        visual: {
          type: "flow",
          before: [
            "검사 등록 전 --watch 종료",
            "통과로 보고 머지",
            "main CI 실패"
          ],
          after: [
            "검사 3개 등록 확인",
            "통과 뒤 머지",
            "main CI 통과 뒤 배포"
          ]
        },
      },
      {
        title: "시험끼리 마이그레이션 잠금을 기다림",
        problem: "서버 시험을 실제 PostgreSQL에서 돌리자 시험이 10초 제한에 걸려 실패했습니다.",
        cause: "시험 파일마다 스키마를 따로 만들었는데, 마이그레이션 잠금 키가 스키마와 상관없이 하나라서 서로 다른 스키마끼리 줄을 섰습니다.",
        fix: "잠금 키에 스키마 이름을 더하고, CI에 실제 PostgreSQL로 도는 잡을 추가했습니다.",
        result: "실제 PostgreSQL에서 서버 시험 654개가 통과했고, CI 세 잡(check · postgres · image)이 모두 성공했습니다.",
        visual: {
          type: "flow",
          before: [
            "잠금 키가 하나",
            "다른 스키마끼리 줄 섬",
            "10초 제한 실패"
          ],
          after: [
            "잠금 키 + 스키마 이름",
            "스키마마다 따로 잠금",
            "서버 시험 654개 통과"
          ]
        },
      },
    ],
    learned: [
      {
        kind: "learned",
        title: "AI는 행 ID와 문장 번호만 고르고, 화면은 원문을 그립니다",
        desc: "담당 카드는 분장표 행 ID, 공지는 문장 번호만 AI가 고르고 화면은 원문을 그립니다. 모델이 틀리면 엉뚱한 행이 나올 뿐 없는 내용을 지어내지 못해서, 사람이 바로 알아보고 '틀렸어요'로 남길 수 있습니다.",
      },
      {
        kind: "learned",
        title: "규칙 보강만으로 담당 팀 오답 5건을 0건으로 줄였습니다",
        desc: "담당 카드가 틀린 팀을 고르던 것(정답을 단 문장 40개 중 5, 분장표 밖 15개 중 9)을 규칙 보강만으로 0 · 2로 줄였습니다. 구조화 출력도 그대로 믿지 않고 서버 낱말 사전으로 다시 맞춰야 했습니다. 모델이 '빔프로젝터'를 '프로젝터'로 줄여 보냈기 때문입니다.",
      },
      {
        kind: "learned",
        title: "탕비실 모듈에 박아 둔 AI 등급 0이 계약 전 잠금을 뚫고 있었습니다",
        desc: "탕비실 모듈이 AI 호출 등급을 0으로 박아 두는 바람에 계약 전 잠금이 뚫린 것을 검토에서 잡았습니다. 지금은 사람이 쓴 글이 섞이면 등급 1로 계산해, 무보관 계약 전에는 모델로 가지 않습니다.",
      },
      {
        kind: "learned",
        title: "PGlite에서는 통과하던 시험이 실제 PostgreSQL에서 멈췄습니다",
        desc: "PGlite는 빠르지만 연결이 하나라 동시 실행 경쟁을 재현하지 못합니다. 같은 서버 시험을 실제 PostgreSQL에서도 돌리는 CI 잡을 따로 두었고, 지금 1,336개가 두 DB에서 모두 통과합니다.",
      },
      {
        kind: "learned",
        title: "동적 등록이 없어 Claude Code가 MCP 서버에 붙지 못했습니다",
        desc: "도구는 매끄러웠는데, 동적 등록이 없으면 Claude Code가 아예 붙지 못했습니다. 우리 서버를 인가 서버로 두고 CLI 용 공개 클라이언트에 루프백 포트를 허용해 풀었습니다.",
      },
      {
        kind: "learned",
        title: "휴가 결재는 그룹웨어에 두고, 앱은 신청 전 카드와 승인 뒤 반영만 맡았습니다",
        desc: "휴가 결재까지 맡으면 3년 보존 · 고칠 수 없는 원본 같은 의무가 7일 보관 원칙과 부딪혔습니다. 법 · 보안 · 아키텍처 · 시장 네 관점의 검토가 모두 같은 결론이었고, 앱은 신청 전 카드와 승인 뒤 반영만 맡았습니다.",
      },
      {
        kind: "open",
        title: "실제 그룹웨어 · IdP 연결과 현장 측정이 아직입니다",
        desc: "네 기능은 가상 자료와 모의 어댑터로 돌아갑니다. 실제 사내 도입을 위해서는 기획 확정과 보안 검토, 실사용 추적 지표 수집이 추가로 필요합니다.",
      },
      {
        kind: "open",
        title: "정답률 표의 AI 칸이 비어 있습니다",
        desc: "11.06 이후 모델로 다시 측정하지 않아, 지금 보이는 숫자는 낱말 규칙의 값입니다. 공지 자동 보내기를 운영에서 켤 기준(놓친 사람 0, 40/40)도 아직 채우지 못했습니다.",
      },
      {
        kind: "open",
        title: "두 연결이 겹치는 경쟁 시험이 없습니다",
        desc: "실제 PostgreSQL에서 시험을 돌리긴 하지만, 두 연결로 같은 회의실을 동시에 잡는 식의 경쟁 시험은 아직 하지 못했습니다. 지금은 DB 제약이 겹침을 막는다는 데 기대고 있습니다.",
      },
      {
        kind: "open",
        title: "무보관 계약과 법률 확인이 남았습니다",
        desc: "AI 공급자의 무보관(ZDR) 계약을 확인하기 전에는 등급 0만 모델로 가게 막아 두었습니다. 접속기록 · 쉬는 시간 끊기 같은 법정 조치는 문서상 '법률 자문 아님'이라, 실제 도입 전 확인이 필요합니다.",
      },
    ],
  },
  {
    slug: "bandit",
    name: "BANDIT",
    group: "team",
    period: "2026.10.08 ~ 10.15",
    updated: "2026.10.16",
    thumbnail: "/projects/bandit/thumb.jpg",
    cardSummary: "팀 결정 사항이 바뀌면 관련 담당자에게만 알리는, Claude Code에서 쓰는 팀 위키",
    cardHighlight: "6인 팀 통합환경 담당 · 배포 파이프라인 구성",
    hero: "/projects/bandit/01-main.jpg",
    tags: ["TypeScript", "Node.js", "MCP", "Supabase", "PostgreSQL", "Cloud Run", "Vite", "PWA"],
    type: "팀 프로젝트 (통합환경 담당)",
    role: "저장소 구조 · 공통 타입 · DB 구조와 규칙 · MCP 서버 · 웹 앱(PWA) 뼈대 · 배포 파이프라인",
    summary:
      "팀이 정한 결정 사항이 바뀌면, 그 결정과 연결된 사람에게만 ‘확인할 변경’을 보내는 도구입니다. 팀원은 Claude Code 안에서 MCP 도구로 결정 사항을 다루고 웹 앱(PWA)에서 답하며, 저는 그 바탕인 공통 타입 · DB · MCP 서버 · 웹 앱(PWA) 뼈대 · 배포를 맡았습니다.",
    links: [{ label: "서비스 바로가기", href: "https://bandit-lovat.vercel.app/" }],

    focus: {
      title: "쓰기 규칙은 DB 함수와 트리거에 두고, 실제 환경에서 다시 확인했습니다",
      body: "MCP 서버 · CLI · 웹 앱이 같은 DB에 붙는 구조라, 규칙을 서버 코드에만 두면 다른 길로 우회됩니다. 그래서 규칙을 DB 쪽에 두고, 로컬이 아니라 실제 Supabase에서 다시 확인했습니다.",
    },
    ui: {
      note: "UI 라이브러리 없이 React와 Vite로 웹 앱(PWA) 뼈대를 직접 만들었습니다.",
    },

    star: [
      {
        key: "P",
        en: "Problem",
        label: "문제",
        title: "결정이 바뀌어도 대화에만 남아, 디자이너와 프론트엔드 개발자는 알 수 없었습니다",
        body: "결정은 코드와 AI 대화 속에서 바뀌지만, 그 사실은 대화에만 남아 디자이너와 프론트엔드 개발자는 알 수 없었습니다. 다른 사람의 AI도 예전 결정대로 작업해 나중에 다시 만드는 일이 생기고, 누가 영향을 받는지 찾아 알려 줄 수단도 없었습니다. 통합환경을 맡아 바탕을 만들면서는 이런 문제를 만났습니다.",
        points: [
          "빌드는 성공하는데 Cloud Run 배포가 2초 만에 실패했습니다.",
          "‘그대로 보여 달라’고 해도 AI가 확인 카드를 요약해 버렸습니다.",
          "로컬에서 통과하던 SQL 검사가 실제 Supabase에서는 멈췄습니다.",
        ],
      },
      {
        key: "A",
        en: "Analyze",
        label: "분석",
        title: "쓰기는 DB 함수로만 하게 했습니다",
        points: [
          "규칙 위치: MCP 서버 · CLI · 웹 앱이 같은 DB에 붙어, 규칙을 서버 코드에만 두면 다른 길로 우회됩니다. 쓰기는 DB 함수로만 하게 했습니다.",
          "MCP 서버: 팀원마다 자기 PC에 등록하는 방식 대신, 팀이 함께 쓰는 HTTP 서버 하나를 골랐습니다. DB 키가 서버에만 있고, 주소 한 줄로 붙으며, 고치면 모두에게 바로 반영됩니다.",
          "앱: 이슈 조건이 바뀌어 Electron을 빼고 웹 + PWA로 바꿨습니다. 읽기와 저장 함수만 되는 공용 키라 화면이 중간 서버 없이 DB에 바로 붙습니다.",
          "확인 카드: 모델에게 주는 지시는 따를 가능성을 높일 뿐 보장하지 않아, 꼭 보여야 하는 카드는 모델을 거치지 않고 Claude Code 훅이 직접 그리게 했습니다.",
        ],
      },
      {
        key: "A",
        en: "Action",
        label: "행동",
        title: "결정은 지울 수 없게 막고, 팀 피드백은 두 가지만 반영했습니다",
        points: [
          "결정 사항은 지울 수 없고 지난 버전도 고칠 수 없게 트리거로 막았습니다. 실수도 지울 수 없는 대신, 안 쓰는 결정은 폐기 표시로만 남깁니다.",
          "두 사람이 동시에 고치면 늦게 저장한 쪽을 거절하고 최신을 다시 보게 했습니다. 한 번 더 저장하는 번거로움으로 덮어쓰기를 막았습니다.",
          "SQL 검사는 Docker 없이 전부 ROLLBACK으로 끝나게 했습니다. 결정을 지울 수 없어서, 검사 데이터가 팀 DB에 남으면 영원히 남기 때문입니다.",
          "10/12 팀 피드백 중 답과 확인할 변경 두 가지만 반영하고 나머지는 미뤘습니다. 팀원과 따로 만든 같은 규칙은 팀원이 만든 테스트 12가지 상황을 SQL 검사로 옮겨 맞췄습니다.",
        ],
      },
      {
        key: "R",
        en: "Result",
        label: "결과",
        title: "SQL 검사 211개 통과, main 병합 시 자동 배포 구성",
        body: "가짜 DB 시험에서 멈추지 않고, 실제 Supabase와 Cloud Run, 실제 대화형 Claude Code 화면을 읽는 자동 시험으로 다시 확인했습니다.",
        points: [
          "main에 병합되면 Cloud Run에 자동으로 배포되도록 구성했습니다.",
          "SQL 검사 211개가 통과하고, 모두 ROLLBACK으로 끝나 팀 DB에 흔적을 남기지 않습니다.",
          "확인 카드가 3번 중 3번 원문 그대로 표시됩니다.",
          "PR 12개(10개 병합) · 결정 기록 61건 · 공통 타입 41개를 남겼습니다.",
        ],
      },
    ],

    dataflow: {
      desc: "팀 결정을 AI 도구가 MCP로 읽고, 결정이 바뀌면 담당자에게만 확인할 변경이 생기는 흐름입니다. 번호는 제가 맡은 자리입니다.",
      lanes: [
        { key: "client", label: "팀원 PC · 브라우저" },
        { key: "server", label: "서버 · 배포" },
        { key: "store", label: "DB (Supabase)" },
      ],
      nodes: {
        cc: { label: "Claude Code", lane: "client", note: "AI가 MCP 도구로 결정을 읽고 저장" },
        hooks: { label: "Claude Code hooks", lane: "client", note: "세션 이벤트를 서버로 보내고 알림 글을 띄움" },
        pwa: { label: "PWA 웹 앱", lane: "client", note: "공용 키로 DB에 바로 연결, 창이 열려 있으면 OS 알림" },
        cli: { label: "CLI", lane: "client", note: "team-wiki 결정을 미리 보고 DB에 넣음" },
        mcp: { label: "MCP 서버", lane: "server", note: "Cloud Run, /mcp · /hooks, 팀 토큰 확인" },
        core: { label: "공통 DB 계층", lane: "server", note: "모든 앱이 SQL 대신 부르는 함수 (@sil/core)" },
        deploy: { label: "Cloud Build", lane: "server", note: "main 머지마다 빌드해 Cloud Run에 올림" },
        fn: { label: "쓰기 함수 8개", lane: "store", kind: "process", note: "공용 키로 쓸 수 있는 유일한 통로, 트리거로 지우기 · 고치기 막음" },
        checks: { label: "확인할 변경", lane: "store", note: "결정이 바뀐 트랜잭션 안에서 담당자에게만 생성" },
      },
      paths: [
        { name: "결정 읽기", steps: ["cc", "결정 조회(MCP 도구)", "mcp", "읽기 함수", "core"] },
        { name: "결정 바꾸기", steps: ["cc", "변경 저장(허락 뒤)", "mcp", "save_standard", "fn", "같은 트랜잭션", "checks"] },
        { name: "터미널 알림", steps: ["checks", "내 확인할 변경", "mcp", "알림 글", "hooks"] },
        { name: "웹 알림", steps: ["checks", "Realtime 구독", "pwa", "답 저장(SQL 함수)", "fn"] },
        { name: "위키 가져오기", steps: ["cli", "--apply 일 때만", "core", "save_standard", "fn"] },
        { name: "배포", steps: ["deploy", "main 머지마다", "mcp"] },
      ],
      fixes: [
        { node: "core", text: "공통 타입과 DB 읽기 · 쓰기 함수를 만들어 팀원 앱이 모두 같은 함수를 쓰게 함" },
        { node: "fn", text: "쓰기 규칙을 SQL 함수와 트리거로 강제해 앱이 규칙을 건너뛸 수 없게 함" },
        { node: "mcp", text: "MCP 서버와 위키 도구(조회 · 검색 · 저장 · 되돌리기)" },
        { node: "pwa", text: "오프라인으로 처음 열면 빈 화면이 뜨던 서비스 워커를, 빌드 파일 목록을 설치 때 모두 저장하도록 고침" },
        { node: "deploy", text: "Cloud Run 배포 실패를 한글 파일 이름 깨짐(5개 → 0개)까지 추적해 풀고 자동 배포 구성" },
      ],
      note: "알림 대상은 DB 함수가 정합니다(바꾼 본인과 담당자 없는 결정은 제외). 웹 알림은 창이 열려 있을 때만 오고 웹 푸시는 아직 없습니다. 배포 트리거는 저장소가 아니라 GCP에 설정했습니다.",
    },
    perf: [
      {
        title: "고치기 전과 후 (실제 환경에서 다시 확인한 것)",
        rows: [
          { what: "확인할 변경 카드", sub: "대화형 세션 자동 시험 · 대기 1건 / 2건", was: "요약되거나 오해", now: "카드만 3/3 · 2/2", delta: "hooks로 그림" },
          { what: "확인할 변경 생성 규칙", sub: "팀원 PR의 테스트 12가지 상황을 SQL로", was: "10번째 상황 실패", now: "12가지 일치", delta: "두 구현 동기화" },
          { what: "Container import failed", sub: "이미지 안에서 깨진 한글 파일 이름", was: "5개", now: "0개 (업로드 157개)", delta: "배포 성공" },
          { what: "배포 방식", sub: "리비전 1 ~ 7은 PC에서 손으로", was: "손 배포", now: "main 머지 → 자동", delta: "머지마다 배포" },
          { what: "비밀 값 위치", sub: "팀 토큰 · DB 주소 · 키", was: "환경 변수 평문", now: "Secret Manager", delta: "실행 계정만 읽기" },
          { what: "등록 확인 출력", sub: "Authorization 헤더", was: "토큰 그대로", now: "(가림, N자)", delta: "테스트 6개" },
        ],
        extra:
          "임시 PostgreSQL에서는 전부 통과하던 것들입니다. Supabase가 권한 오류에 붙이는 HINT, 빌드 중 깨지는 한글 파일 이름, 모델이 요약해 버리는 카드처럼 로컬에서 보이지 않던 차이는 실제 환경에서만 드러났습니다.",
      },
    ],

    // 작업 기록 — 저장소 커밋 로그가 아니라 회고록 2장 ‘진행 흐름’ 표와 3장 PR 목록을 날짜순으로 묶었습니다.
    timeline: [
      {
        phase: "설계와 첫 구현",
        range: "2026.10.08 ~ 10.09",
        summary: "직접 만들지부터 판정하고, DB를 고르고, 확인 대기 흐름이 실제 CLI에서 되는지 먼저 봤습니다.",
        entries: [
          {
            date: "10.08",
            title: "만들지, 기존 도구를 쓸지 · DB 선택",
            desc: "문제를 정의하고 직접 만들지 판정했습니다. DB 후보를 실시간 변경 받기 · 무료 범위 · 권한 관리로 비교해 PostgreSQL(Supabase)을 골랐고, 동시 수정은 버전 비교로 정했습니다. pnpm 모노레포 틀, 위키 표 마이그레이션, HTTP MCP 서버 첫 구현.",
          },
          {
            date: "10.09",
            title: "착수 안내 v2로 범위 조정",
            desc: "표 7개와 저장 함수, sil import, 팀 위키 용어에 맞춘 이름. Figma 목업의 확인 대기 흐름을 실제 Claude Code CLI에서 재현하는 동작 시험.",
          },
        ],
      },
      {
        phase: "팀 저장소에 합치기",
        range: "2026.10.10 ~ 10.12",
        summary: "실행 방식과 앱 형태를 정하고, 혼자 키운 코드를 팀 저장소에 올렸습니다.",
        entries: [
          {
            date: "10.10",
            title: ".ts를 바로 실행 · Electron에서 웹 + PWA로",
            desc: "팀 PR의 tsconfig를 검토하고 Node가 .ts를 바로 실행하는 방식으로 정했습니다(D48). apps/ · packages/ 구조로 이동(D49), Electron을 걷어내고 웹 + PWA로 전환(D50). 실행 화면 · 기능 테스트 · CLI 동작 시험 문서를 PR #4로 먼저 보여 줬습니다.",
          },
          {
            date: "10.11",
            title: "공통 타입과 타입명세서",
            desc: "세 기능이 함께 쓰는 타입 41개와, 착수 안내 · 코드 · DB 이름을 잇는 연결표(PR #6). MCP 입력 검사 문구를 한국어로, Supabase 연결 준비. PR #4 머지.",
          },
          {
            date: "10.12",
            title: "서버 코드 전체 업로드",
            desc: "157개 파일을 패키지별 7커밋으로(PR #12): 마이그레이션 8개와 SQL 검사 205개, MCP 서버, sil 명령 7개, PWA 뼈대, 결정 기록. 팀 피드백 반영(D51), PWA 오프라인 버그 수정(D52), 실제 Supabase 연결, 팀원 PR과 DB 함수 규칙 일치(D53), ‘기준’을 ‘결정 사항’으로(D57).",
          },
        ],
      },
      {
        phase: "배포와 운영",
        range: "2026.10.13 ~ 10.15",
        summary: "Cloud Run에 올리고, main 머지를 배포에 잇고, 비밀 값과 시연 DB를 정리했습니다.",
        entries: [
          {
            date: "10.13",
            title: "Cloud Run 배포 실패를 풀다",
            desc: "빌드는 성공하는데 2초 만에 Container import failed. 이미지 레이어에서 깨진 한글 파일 이름을 찾아 .gcloudignore로 뺐습니다. 팀 서버를 Claude Code 사용자 범위로 등록, 일반 세션에서도 질문 창으로 묻기(D60). PR #13 · #20 · #21.",
          },
          {
            date: "10.14",
            title: "main 머지 = 자동 배포",
            desc: "저장소 웹훅 + Cloud Build 트리거. 서버에만 있던 수정 복구, AI가 찾은 변경의 저장 규칙(D61), 토큰 가리기, 배포 때 위키 자동 import. 실행 문서 따라 하기 시험과 hooks · 서버 안내문 비교 시험. PR #28 · #29 · #30 · #32 · #33 · #34.",
          },
          {
            date: "10.15",
            title: "비밀 값 이전 · 부하 점검 · 시연 DB",
            desc: "팀 토큰과 DB 키를 Secret Manager로 옮겼습니다. 48시간 요청 기록에서 5분씩 열려 있는 연결을 찾았고, 발표용 시연 DB를 팀 DB와 분리해 원격 초기화 스크립트를 붙였습니다.",
          },
        ],
      },
    ],

    gallery: [
      {
        src: "/projects/bandit/01-main.jpg",
        caption:
          "웹 앱 첫 화면입니다. 내 이름을 고르기 전에는 누구에게 온 변경인지 알 수 없다고 안내하고, 오른쪽 위에는 DB 연결 상태와 결정 사항 수를 띄웁니다.",
        tech: [
          { text: "처음 설계한 Electron 데스크톱 앱을 걷어 내고, Vite + React로 만든 PWA로 바꿨습니다.", code: ["defineConfig({ main: …, preload: …, renderer: { plugins: [react()] } })","base: './', plugins: [react(), serviceWorkerPrecache()],"] },
          { text: "Node 전용이던 DB 연결 코드를 떼어 내, 브라우저와 Node가 함께 씁니다.", code: ["client = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, …)","export function connectDb(url: string, publishableKey: string): DbClient {"] },
          { text: "쓰기 규칙은 처음부터 DB 함수 · 트리거 · RLS에 두어서, 웹 앱이 MCP 서버를 거치지 않고 DB에 바로 붙어도 같은 규칙이 지켜집니다. 그래서 MCP 서버가 꺼져 있어도 이 화면은 열립니다.", code: "revoke all on table public.standards, … from anon, authenticated;" },
          { text: "오프라인으로 열면 빈 화면이 뜨던 문제는, 빌드할 때 서비스 워커가 JS · CSS까지 미리 저장하고 캐시 이름도 내용 해시로 바꿔 고쳤습니다.", code: ["cache.addAll([SHELL, new URL('manifest.webmanifest', SHELL).href])","const urls = [SHELL, ...PRECACHE.map((path) => new URL(path, SHELL).href)];"] },
        ],
      },
    ],

    // 트러블슈팅 — Notion 회고 · 작업 기록에서 옮겼습니다. 문제 · 원인 · 해결 · 결과 순서입니다.
    troubles: [
      {
        title: "오프라인에서 빈 화면이 뜨는 PWA",
        problem: "웹 앱을 한 번 방문한 뒤 오프라인으로 열면 빈 화면이 나왔습니다.",
        cause: "서비스 워커가 HTML만 저장하고 JS · CSS 번들은 저장하지 않았습니다. 여기에 vite preview가 붙이는 Vary: Origin 때문에 모듈 스크립트 요청이 저장된 응답과 맞지 않았습니다.",
        fix: "빌드 뒤 단계에서 sw.js의 저장 목록과 내용 해시로 만든 캐시 이름을 채우고, 캐시 조회에 ignoreVary를 켰습니다.",
        result: "오프라인에서도 화면이 열리고, 사람이 캐시 버전 숫자를 올리는 규칙이 필요 없어졌습니다.",
        visual: {
          type: "flow",
          before: [
            "HTML만 캐시",
            "Vary: Origin 불일치",
            "오프라인 빈 화면"
          ],
          after: [
            "번들 목록 · 해시 캐시 이름",
            "ignoreVary",
            "오프라인에서도 열림"
          ]
        },
      },
      {
        title: "모델이 요약해 버리는 확인 카드",
        problem: "서버 안내문에 '그대로 보여 달라' 고 적어도 Claude가 카드를 요약했습니다. 두 번째 카드부터는 한두 문장으로 줄었고, 이슈 번호나 이전 값이 틀리게 나온 적도 있습니다.",
        cause: "모델에게 주는 지시는 따를 가능성을 높일 뿐 보장하지 않습니다. 카드가 모델을 거쳐 출력되는 한 원문이 유지되지 않았습니다.",
        fix: "카드를 PostToolUse 훅의 systemMessage로 보내 모델을 거치지 않고 Claude Code가 직접 그리게 했습니다. 훅이 있을 때와 없을 때를 실제 세션으로 비교했습니다.",
        result: "훅이 있으면 3번 중 3번 카드가 글자 그대로 나왔고, 없으면 한 문단으로 줄거나 이슈 제목을 할 일로 오해했습니다.",
        visual: {
          type: "flow",
          before: [
            "카드를 모델이 출력",
            "지시는 보장이 아님",
            "요약 · 틀린 번호"
          ],
          after: [
            "PostToolUse 훅으로 전달",
            "모델을 거치지 않음",
            "3번 중 3번 원문 그대로"
          ]
        },
      },
      {
        title: "한글 파일 이름이 막은 Cloud Run 배포",
        problem: "빌드는 성공했는데 새 리비전이 2초 만에 'Container import failed'로 켜지지 않았습니다.",
        cause: "이미지 레이어를 열어 보니 docs/ 아래 한글 이름 파일 5개의 이름이 UTF-8이 아닌 바이트로 깨져 있었습니다. 올린 소스 zip은 정상이라, 빌드 쪽에서 압축을 풀 때 깨진 것으로 판단했습니다.",
        fix: "서버는 위키를 DB에서 읽으므로 docs/ · team-wiki/ · samples/ 를 .gcloudignore로 업로드에서 뺐습니다. 루트에 start 스크립트가 없어 실행 명령도 빌드 환경 변수로 정했습니다.",
        result: "업로드 목록에서 ASCII가 아닌 이름이 0개가 됐고 배포에 성공했습니다.",
        visual: {
          type: "flow",
          before: [
            "한글 이름 파일 업로드",
            "빌드에서 이름 깨짐",
            "리비전 2초 만에 실패"
          ],
          after: [
            "docs 등 업로드 제외",
            "ASCII 아닌 이름 0개",
            "배포 성공"
          ]
        },
      },
      {
        title: "Supabase에서만 멈춘 SQL 검사",
        problem: "임시 PostgreSQL에서 통과하던 SQL 검사 두 파일이 실제 Supabase에서는 중간에 멈췄습니다.",
        cause: "Supabase는 권한 오류(42501)에 안내 문장 HINT를 붙입니다. 검사 도우미가 HINT가 있으면 HINT를 돌려주게 되어 있어, 오류 코드 대신 안내 문장을 비교하고 있었습니다.",
        fix: "직접 낸 오류(P0001)일 때만 HINT를 쓰게 고쳤습니다. 한 요청을 한 트랜잭션으로 실행하는 점을 이용해 팀 DB에서도 흔적 없이 검사했습니다.",
        result: "전부 통과했습니다. SQL 검사는 최종 211개이고 모두 ROLLBACK으로 끝납니다.",
        visual: {
          type: "flow",
          before: [
            "42501에 HINT가 붙음",
            "도우미가 HINT를 돌려줌",
            "코드 대신 문장 비교"
          ],
          after: [
            "P0001 일 때만 HINT",
            "오류 코드로 비교",
            "SQL 검사 211개 통과"
          ]
        },
      },
      {
        title: "두 곳에서 따로 만든 같은 규칙",
        problem: "'확인할 변경'을 만드는 로직이 제 DB 함수와 팀원의 TypeScript 함수 두 곳에 생겼고, 마지막으로 본 버전을 고르는 규칙이 서로 조금씩 달랐습니다.",
        cause: "담당 범위가 겹쳤는데 이슈 단계에서 조율하지 않아, 같은 규칙을 두 언어로 따로 구현했습니다.",
        fix: "위키의 결정 사항을 기준으로 DB 함수를 팀원 구현과 같은 순서로 다시 썼고, 팀원 테스트 12가지 상황을 SQL 검사로 옮겼습니다.",
        result: "바꾸기 전 함수는 10번째 상황에서 실패했고, 바꾼 뒤에는 12가지가 모두 일치합니다.",
        visual: {
          type: "flow",
          before: [
            "DB 함수 · TS 함수 따로",
            "버전 고르는 순서가 다름",
            "10번째 상황 실패"
          ],
          after: [
            "위키 결정으로 한 순서",
            "TS 테스트를 SQL 검사로",
            "12가지 모두 일치"
          ]
        },
      },
      {
        title: "등록 확인 명령이 팀 토큰을 출력함",
        problem: "문서가 MCP 등록 확인 방법으로 안내하던 명령이 팀 토큰을 그대로 출력했습니다. 화면 공유나 AI 대화 기록으로 토큰이 샐 수 있었습니다.",
        cause: "그 명령은 Authorization 헤더 값을 가리지 않고, Claude Code도 같은 명령을 부를 수 있었습니다.",
        fix: "같은 명령을 대신 실행하면서 인증 헤더와 주소 속 비밀 값을 '(가림, N자)'로 바꿔 보여 주는 pnpm mcp:status를 만들고, 팀 저장소의 작업 지침(CLAUDE.md)에도 이 명령을 쓰도록 적었습니다.",
        result: "실제 등록 정보로 실행했을 때 출력에 토큰 글자가 0개였고, 테스트 6개를 더했습니다.",
        visual: {
          type: "flow",
          before: [
            "claude mcp get",
            "토큰을 그대로 출력",
            "공유 · 기록으로 샐 위험"
          ],
          after: [
            "pnpm mcp:status",
            "비밀 값을 '(가림, N자)'",
            "출력 속 토큰 글자 0개"
          ]
        },
      },
    ],
    learned: [
      {
        kind: "learned",
        title: "쓰기 규칙을 DB 함수와 트리거로 두고 SQL 검사 211개로 확인했습니다",
        desc: "MCP 서버 · CLI · 웹 앱이 같은 DB에 붙는 구조에서 규칙을 서버 코드에만 두면 다른 경로로 우회됩니다. DB 함수와 트리거로 강제하자 어느 경로로 들어와도 같은 규칙이 적용됐고, SQL 검사 211개가 그 근거가 됐습니다.",
      },
      {
        kind: "learned",
        title: "tsc와 vitest를 통과한 .js import가 Node에서만 깨졌습니다",
        desc: ".js 확장자 import는 tsc와 vitest를 모두 통과하고, Node가 소스를 직접 실행할 때만 깨졌습니다. 실행 경로를 직접 돌려 보는 검사가 따로 필요했습니다.",
      },
      {
        kind: "learned",
        title: "카드를 PostToolUse 훅에서 그리게 했더니 3번 중 3번 원문 그대로였습니다",
        desc: "‘그대로 보여 달라’고 해도 Claude는 카드를 요약했고, 이슈 번호나 이전 값이 틀리게 나온 적도 있었습니다. 사용자에게 반드시 보여야 하는 내용은 클라이언트가 직접 그리는 훅 경로로 보내야 했습니다.",
      },
      {
        kind: "learned",
        title: "손으로 배포한 리비전에만 있던 수정이 자동 배포 다음 날 사라졌습니다",
        desc: "지금은 main에 병합되면 자동으로 배포되고, 비밀 값은 Secret Manager에 둡니다.",
      },
      {
        kind: "learned",
        title: "확인할 변경 로직이 DB 함수와 TypeScript 함수에 따로 생겼습니다",
        desc: "확인할 변경을 만드는 로직이 제 DB 함수와 팀원의 TypeScript 함수로 두 번 생겼습니다. 공통 시나리오를 양쪽 테스트로 옮겨 맞췄지만, 이슈 단계에서 먼저 조율했다면 규칙을 맞추는 일을 두 번 하지 않았을 것입니다.",
      },
      {
        kind: "learned",
        title: "157개 파일을 10.12에 한 번에 올려 충돌이 커졌습니다",
        desc: "10.08부터 만든 코드가 10.12에야 PR 하나(157개 파일)로 올라갔고, 그사이 팀 저장소에는 다른 tsconfig · Prettier 폭 · 폴더 구조가 쌓였습니다.",
      },
      {
        kind: "open",
        title: "CI는 붙였지만 병합을 막지는 못합니다",
        desc: "프로젝트 기간에는 커밋별 검사를 제 스크립트로만 돌렸습니다. 11.20에 PR마다 pnpm check와 MCP 서버 켜기 검사를 돌리는 CI를 붙였고, 같은 날 팀 DB를 매일 백업해 빈 Postgres에 되살려 보는 작업도 병합했습니다. 다만 main에 브랜치 보호가 걸려 있지 않아, 검사가 실패해도 병합을 막지는 못합니다.",
      },
      {
        kind: "open",
        title: "5분씩 열려 있던 MCP 연결은 아직 손대지 못했습니다",
        desc: "48시간 동안의 POST /mcp 2,251건 중 744건이 301초 동안 열려 있었습니다. Claude Code가 연결할 때 보내는 subscriptions/listen만 닫히지 않고 Cloud Run 제한 시간까지 붙잡혀, 인스턴스가 계속 깨어 있었습니다. listen에 바로 응답하거나 닫기, hooks 세션 상태를 DB로 옮기기 같은 개선안은 정리만 해 두었습니다.",
      },
      {
        kind: "open",
        title: "비밀 값 정리가 끝나지 않았습니다",
        desc: "Secret Manager로 옮긴 뒤에도 팀 토큰 교체와 옛 리비전 정리, 빌드와 서버 전용 서비스 계정으로 권한을 줄이는 일이 남았습니다.",
      },
      {
        kind: "open",
        title: "main에 없는 마이그레이션이 팀 DB에 남아 있습니다",
        desc: "로컬에서만 쓰던 마이그레이션 하나가 팀 DB에 먼저 올라가, main 기준으로 db push를 하면 멈췄습니다. 그때는 별도 작업 폴더로 우회했고 정리는 남았습니다. 공유 DB에 올리는 마이그레이션은 반드시 main에도 있어야 한다는 규칙이 처음부터 필요했습니다.",
      },
    ],
  },
  {
    slug: "outsourcing",
    name: "외주 프로젝트",
    group: "outsourcing",
    period: "2025.09 ~ 2026.03",
    // RANGE(range8.kr) 데스크톱 메인 화면을 1600x1000 으로 찍어 900x563 으로 줄인 것입니다.
    thumbnail: "/projects/outsourcing/thumb.jpg",
    cardSummary: "카페24 기반 쇼핑몰 두 곳의 UI/UX 구현과 퍼블리싱",
    tags: ["UI/UX", "카페24", "Figma", "퍼블리싱"],
    type: "외주 프로젝트",
    role: "UI/UX · 퍼블리싱",
    summary:
      "카페24 기반 쇼핑몰 두 곳을 구축했습니다. 페이지당 1~2일 기준을 세우고, 진행 상황을 클라이언트와 디자이너에게 미리 알리며 일했습니다.",
    focus: {
      title: "페이지당 1~2일을 기준으로 잡고, 진행 상황을 미리 알렸습니다",
      body: "Deeto에서 낙관적으로 잡은 일정 때문에 프로젝트가 무산될 뻔했습니다. 그 뒤 RANGE에서는 페이지당 1~2일이라는 기준을 먼저 세우고, 진행 상황을 클라이언트와 디자이너에게 미리 알렸습니다.",
    },
    items: [
      {
        name: "RANGE 쇼핑몰 구축",
        period: "2026.02 ~ 2026.03",
        desc: "페이지당 1~2일이라는 현실적인 일정 기준을 세우고, 클라이언트·디자이너에게 진행 상황을 미리 알려 기한 안에 차질 없이 오픈했습니다.",
        tags: ["UI/UX", "카페24", "Figma"],
        link: { label: "range8.kr", href: "https://range8.kr/" },
      },
      {
        name: "Deeto 쇼핑몰 구축",
        period: "2025.09",
        desc: "낙관적인 일정 산정으로 프로젝트가 무산될 위기를 겪었지만, 상황과 위험을 먼저 공유해 추가 인력 투입을 이끌어 내고 마감 기한 안에 출시했습니다.",
        tags: ["카페24", "퍼블리싱"],
        link: { label: "deeto.co.kr", href: "http://deeto.co.kr/" },
      },
    ],
  },
];
