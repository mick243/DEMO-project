// 실제 이력서(v2.2) 기반 데이터입니다.

export const profile = {
  handle: "강정민",
  role: "Frontend Developer",
  // 히어로 한 줄입니다. 배열 한 칸이 화면의 한 줄입니다.
  tagline: ["강정민"],
  location: "서울특별시 관악구",
  email: "kjm3746@gmail.com",
};

// 히어로 이름 아래 체크리스트입니다. 한 칸이 화면의 한 줄이고, 비어 있으면 목록을 그리지 않습니다.
// 주제는 차례로 기억에 남는 것 · 어필할 것 · 성취감 느낀 것입니다.
// 지어낸 말 대신 프로젝트에서 실제로 한 일을 근거로 씁니다.
export const heroChecklist = [
  "완성되어 가는 화면에서 보람을 느끼고, 그 화면이 빠르고 편한지 테스트해보며 고치는 개발자 강정민입니다", // 12-07 사용자가 정한 문장
  // 보류한 초안 — 정해지면 주석을 풀어 씁니다.
  // "2년 전 팀 프로젝트를 혼자 다시 만들어, 그때 넘긴 문제를 고쳤어요", // 기억 — PetMediSearch 1인 재작성
  // "느린 화면은 짐작하지 않고, 직접 측정해서 원인을 찾아 고쳐요", // 어필 — 오락실 파인더 · PetMediSearch 성능 개선
  // "AI를 안전하게 붙인 사내 안내 데스크를 17일 만에 완성했어요", // 성취 — 한 줄 데스크 17일 개발 · 배포
];

// 홈 폴더 · 아래 탭이 함께 쓰는 목록입니다. 한 칸이 페이지 하나입니다(12-03 A' — 이전 히어로는 claude/portfolio-homepage-pdf-audit-82a280 에 있음).
// 12-21 에 기술 스택 · 교육 두 칸을 한 페이지(/skills)로 묶어, 홈 폴더 셋 · 아래 탭 넷(홈 + 셋)이 됐습니다.
// 아래 탭의 맨 앞 칸입니다(12-03 — 위쪽 헤더를 없애며 홈 가는 길을 여기로).
export const homeItem = { href: "/", label: "홈" };

export const navItems = [
  { href: "/skills", label: "기술 스택과 교육", short: "기술, 교육" },
  { href: "/projects", label: "프로젝트" },
  // { href: "/process", label: "진행 방식" },
  { href: "/about", label: "이력서와 연락처", short: "이력서, 연락처" },
];

// 히어로 폴더 줄 왼쪽의 작은 글입니다.
export const heroFoldersLabel = "포트폴리오";

// 맨 아래 섹션 제목입니다. 자기소개 글 없이 이력서 · GitHub · 연락처만 있어 이름을 맞췄고, 맨 아래로 옮겼습니다(12-01).
export const aboutIntro = {
  title: "이력서와 연락처",
};

// 소개 섹션 아래 연락처 줄. 연락처 섹션을 따로 두지 않고 소개에 합쳤습니다(11-30).
// 이력서 · GitHub 는 바로 위 카드가 맡으므로, 여기는 이메일 · 위치와 메일 보내기 하나만 둡니다.
export const aboutContact = {
  emailLabel: "이메일",
  locationLabel: "위치",
  action: "메일 보내기",
};

// 딥다이브 페이지 목차 앞쪽에 붙는 두 버튼. 성능 표와 용어 풀이로 바로 갑니다(12-01).
export const ddTocLabels = {
  perf: "측정 항목",
  glossary: "용어 풀이",
};

// 없는 주소로 들어왔을 때 보이는 화면(app/not-found.js)의 문구입니다.
export const notFound = {
  title: "찾는 페이지가 없습니다",
  desc: "주소가 바뀌었을 수 있습니다. 홈이나 프로젝트 목록에서 다시 찾을 수 있습니다.",
};

// 소개 섹션 카드. 이력서와 GitHub 두 장을 같은 크기로 나란히 둡니다(1:1).
// external 이 true 면 새 탭으로 엽니다.
export const aboutCards = [
  {
    href: "/resume",
    icon: "resume",
    eyebrow: "Resume",
    title: "이력서 전문 보기",
    desc: "핵심역량, 성장 과정, 프로젝트 4건의 과정과 결과를 한 페이지에 모았습니다.",
  },
  {
    href: "https://github.com/mick243",
    external: true,
    icon: "github",
    eyebrow: "GitHub",
    title: "코드 저장소 보기",
    desc: "github.com/mick243에서 프로젝트 코드와 커밋 기록을 볼 수 있습니다.",
  },
];

// 기술 스택 섹션. 진행한 프로젝트에서 실제로 쓴 기술을 모았고, 버전은 적지 않습니다.
// 주력은 프론트엔드이고(primary), 나머지는 원인을 따라 서버 · 배포까지 내려가며 함께 다룬 기술입니다.
// 이력서(resume.js)의 스킬 칸도 이 목록에서 만듭니다 — 주력 = primary 묶음, 함께 쓴 기술 = 나머지를 차례대로.
// 이력서 PDF(저장소 밖 원본 HTML)의 스킬 칸도 같은 순서로 맞춰 두었습니다(12-03). 여기를 고치면 PDF 도 다시 인쇄합니다.

export const skillGroups = [
  {
    key: "frontend",
    icon: "code",
    title: "Frontend",
    sub: "주력",
    primary: true,
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML, CSS", "Vite", "Vitest"],
  },
  {
    key: "backend",
    icon: "server",
    title: "Backend, DB",
    sub: "함께 다룬 기술",
    items: ["Node.js", "Express", "Fastify", "RESTful API", "PostgreSQL", "Prisma", "MySQL", "Supabase", "PGlite"],
  },
  {
    key: "lib_infra_tools",
    icon: "cloud",
    title: "Library, Infra, Tool",
    sub: "도구, 인프라",
    items: [
      "Styled-components",
      "Redux",
      "MCP",
      "Docker",
      "Cloud Run",
      "Fly.io",
      "k6",
      "Prometheus",
      "Grafana",
      "Git",
      "Figma",
      "Swagger",
    ],
  },
];

// 기술 스택 배지 색. [바탕, 글자] 순서이고, 흰 글자는 바탕과 대비 4.5:1 이상이 되게 각 브랜드 색을 조금 짙게 잡았습니다.
// 여기에 없는 기술은 기본 회색 배지로 나옵니다.
export const skillColors = {
  React: ["#087EA4", "#ffffff"],
  "Next.js": ["#000000", "#ffffff"],
  TypeScript: ["#3178C6", "#ffffff"],
  JavaScript: ["#F0DB4F", "#323330"],
  "HTML, CSS": ["#C9481F", "#ffffff"],
  "Styled-components": ["#C2507A", "#ffffff"],
  Redux: ["#764ABC", "#ffffff"],
  Prisma: ["#2D3748", "#ffffff"],
  Vite: ["#5A61E6", "#ffffff"],
  Vitest: ["#4F7A12", "#ffffff"],
  "Node.js": ["#3C873A", "#ffffff"],
  Express: ["#353535", "#ffffff"],
  Fastify: ["#1F1F1F", "#ffffff"],
  "RESTful API": ["#526078", "#ffffff"],
  PostgreSQL: ["#336791", "#ffffff"],
  MySQL: ["#00758F", "#ffffff"],
  Supabase: ["#3ECF8E", "#0B3D27"],
  PGlite: ["#24486F", "#ffffff"],
  MCP: ["#191919", "#ffffff"],
  Docker: ["#1D63ED", "#ffffff"],
  "Cloud Run": ["#1A5FD0", "#ffffff"],
  "Fly.io": ["#7B3BE2", "#ffffff"],
  Git: ["#C93D1F", "#ffffff"],
  Figma: ["#8B3DF0", "#ffffff"],
  Swagger: ["#85EA2D", "#173647"],
  k6: ["#6A4FF0", "#ffffff"],
  Prometheus: ["#B8401F", "#ffffff"],
  Grafana: ["#B84E00", "#ffffff"],
  // 아래는 기술 스택에는 없고 프로젝트 카드 태그에만 나옵니다(12-09).
  // PWA · Kakao Map 은 공식 색(#5A0FC8 · #FFCD00)이고, 나머지는 공식 색이 아니라 카드에서 서로 구분되게 고른 색입니다.
  PWA: ["#5A0FC8", "#ffffff"],
  "Kakao Map": ["#FFCD00", "#191919"],
  "카페24": ["#1E4FD8", "#ffffff"],
  "UI/UX": ["#C92A6B", "#ffffff"],
  "퍼블리싱": ["#0F766E", "#ffffff"],
  // 상세 페이지 "UI 라이브러리" 줄(12-09). styled-components · Redux Toolkit · react-kakao-maps-sdk 는 같은 계열 색을 그대로 쓰고,
  // Naver Maps 는 네이버 공식 초록(#03C75A, 흰 글자는 잘 안 읽혀 진한 글자), 나머지는 공식 색이 아니라 구분되게 고른 색입니다.
  "styled-components": ["#C2507A", "#ffffff"],
  "Redux Toolkit": ["#764ABC", "#ffffff"],
  "react-kakao-maps-sdk": ["#FFCD00", "#191919"],
  "Naver Maps JS SDK": ["#03C75A", "#05301A"],
  Tiptap: ["#262626", "#ffffff"],
  "React Quill": ["#0E7490", "#ffffff"],
  "react-icons": ["#B42318", "#ffffff"],
  // 교육 섹션 태그(12-09). 공식 색이 없는 이름이라 구분되게 고른 색입니다.
  "AI Native": ["#7C3AED", "#ffffff"],
  "생산성": ["#B45309", "#ffffff"],
};

// 푸터의 아이콘 출처입니다. Git 로고(CC BY 3.0)는 출처를 밝혀야 해서 싣습니다(12-03).
export const footerCredit = {
  text: "기술 아이콘 : Simple Icons(CC0), Git 로고 : Jason Long(CC BY 3.0)",
  href: "https://simpleicons.org",
};

// desc 는 문장 하나(문자열)나 글머리표 목록(배열)입니다.
export const education = [
  {
    period: "2026.07 ~ 2026.11",
    name: "AI Native Career Camp",
    desc: [
      "프롬프트 설계, 반복 작업 템플릿화, MCP 도구 사용을 배우고 실습했습니다.",
      "배운 내용을 프로젝트에 적용했습니다.",
    ],
    tags: ["AI Native", "생산성"],
  },
  {
    period: "2024.04 ~ 2024.10",
    name: "Programmers Dev-Course",
    desc: [
      "Swagger로 API 문서 만들기, Docker 실습, React, TypeScript 등 풀스택 과정 교육을 이수했습니다.",
      "팀 프로젝트 초기에 팀원 한 명이 빠졌지만, 업무를 다시 나누고 매일 함께 일하는 시간을 정해 해결한 경험이 있습니다.",
    ],
    tags: ["TypeScript", "Node.js", "MySQL", "Docker"],
  },
];

export const process = [
  { step: "01", title: "짐작 대신 측정", desc: "체감으로 판단하지 않고 성능 계기판부터 붙여 원인을 숫자로 확인합니다." },
  { step: "02", title: "작게 만들고 크게 측정하기", desc: "실제 규모로 부하를 걸어 데이터가 적을 때는 보이지 않던 문제를 미리 찾습니다." },
  { step: "03", title: "상황은 먼저 공유", desc: "일정이 흔들리면 숨기지 않고 리스크와 현재 상태를 그대로 빠르게 전달합니다." },
];
