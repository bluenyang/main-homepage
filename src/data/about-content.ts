import a11ymarketLogo from '@/assets/projects/a11ymarket.png';
import croffleLogo from '@/assets/projects/croffle.png';
import allotLogo from '@/assets/projects/allot.svg';
import pipitLogo from '@/assets/projects/pipit.png';
import reinsLogo from '@/assets/projects/reins.svg';

export type AboutLink = {
  label: string;
  href: string;
};

export type SkillItem = {
  name: string;
  /** Iconify icon name, e.g. `devicon:java` */
  icon: string;
};

export type SkillGroup = {
  group: string;
  items: readonly SkillItem[];
};

export type ProjectItem = {
  id: string;
  title: string;
  role: string;
  /** Display period, also used to sort the list (most recent first) */
  period: string;
  /** Imported logo image, omitted for text-only brands */
  logo?: string;
  /** Card one-liner */
  teaser: string;
  techStack: readonly string[];
  features: readonly string[];
  challenges: readonly string[];
  learnings: readonly string[];
  links: readonly AboutLink[];
  badge?: string;
};

export type ExperienceItem = {
  id: string;
  title: string;
  org: string;
  period: string;
  role: string;
  teaser: string;
  bullets: readonly string[];
  links?: readonly AboutLink[];
  /** Longer summary shown inside the Detail modal */
  detailSummary?: string;
  /** Show a Detail button that opens a modal (e.g. architecture diagram) */
  hasDetailPanel?: boolean;
};

export type AboutIntro = {
  brand: string;
  nameKo: string;
  nameEn: string;
  headline: string;
  subline: string;
  body: string;
  ctas: readonly AboutLink[];
};

export type AboutContact = {
  email: string;
  github: string;
  blog: string;
  linkedin: string;
};

export type AboutSectionId =
  | 'intro'
  | 'educations'
  | 'skills'
  | 'projects'
  | 'experiences'
  | 'contact';

export const aboutSections = [
  { id: 'intro', label: 'Intro' },
  { id: 'educations', label: 'Educations' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'contact', label: 'Contact' },
] as const satisfies readonly { id: AboutSectionId; label: string }[];

export const aboutIntro = {
  brand: 'BlueNyang',
  nameKo: '안규태',
  nameEn: 'Gyutae Ahn',
  // profile.md / resume.md 한줄 소개 (body 첫 문장을 headline으로 승격)
  headline: '설계를 중시하고, 개발부터 운영까지의 과정을 이해하는 신입 SW 엔지니어입니다.',
  // profile.md Backend 한줄
  subline:
    'Spring Boot·Go·PostgreSQL과 Docker 기반 홈랩 운영 경험이 있는 백엔드 지향 개발자입니다.',
  body: 'PostgreSQL 통합, OIDC 기반 인증, CI/CD 파이프라인 구축 등을 직접 설계하고 운영하며 실전 경험을 쌓았습니다. 새로운 스택에 빠르게 적응하며, 접근성 중개 쇼핑몰부터 확장형 데스크톱 앱, 개인 홈랩 인프라까지 백엔드와 운영 전반에 걸쳐 문제를 해결해왔습니다.',
  ctas: [
    { label: 'GitHub', href: 'https://github.com/bluenyang' },
    { label: 'Blog', href: 'https://blog.bluenyang.kr' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gyutae-ahn-35a860366' },
    { label: 'Contact', href: 'mailto:contact@bluenyang.kr' },
  ],
} as const satisfies AboutIntro;

export type EducationItem = ExperienceItem;

// 시작일 최신순 배치
export const aboutEducations = [
  {
    id: 'academy',
    title: 'JAVA 풀스택 개발자 아카데미',
    org: '멀티캠퍼스 · [현대이지웰]',
    period: '2025.07 – 2025.12',
    role: '수료 · A11yMARKET 팀장',
    teaser: '접근성 중개 쇼핑몰을 팀장으로 수행, 과정 프로젝트 최우수',
    bullets: [
      '4인 팀 팀장·개발 리드로 Spring Boot 기반 A11yMARKET 설계·구현',
      '도메인/인증/CI·CD·QA runner까지 서버·인프라를 주도',
      '과정 프로젝트 성과 최우수 평가 (2025.12)',
    ],
    links: [
      { label: 'A11yMARKET Server', href: 'https://github.com/gscd-dev/a11y-market-server' },
      { label: 'Demo', href: 'https://www.youtube.com/watch?v=SUjhHUoBB_Y' },
    ],
  },
  {
    id: 'university',
    title: '컴퓨터소프트웨어공학 학사',
    org: '원광대학교',
    period: '2020.03 – 2026.02',
    role: '학사',
    teaser: '강의·실습을 정리하고 GitHub·기술 블로그에 이슈를 기록하는 학습 습관',
    bullets: [
      '학기/과목별로 학습 자료를 정리하고 관련 코드는 GitHub에 기록',
      '특이 이슈는 기술 블로그에 정리',
    ],
    links: [{ label: 'Blog', href: 'https://blog.bluenyang.kr' }],
  },
] satisfies readonly EducationItem[];

export const aboutSkills = [
  {
    group: 'Backend',
    items: [
      { name: 'Java', icon: 'devicon:java' },
      { name: 'Kotlin', icon: 'devicon:kotlin' },
      { name: 'Spring Boot', icon: 'devicon:spring' },
      { name: 'Go', icon: 'devicon:go' },
      { name: 'Node.js (Nitro)', icon: 'devicon:nodejs' },
    ],
  },
  {
    group: 'Infra / Data',
    items: [
      { name: 'PostgreSQL', icon: 'devicon:postgresql' },
      { name: 'Redis', icon: 'devicon:redis' },
      { name: 'MinIO', icon: 'simple-icons:minio' },
      { name: 'Docker Compose', icon: 'devicon:docker' },
      { name: 'Traefik', icon: 'devicon:traefikproxy' },
      { name: 'Authentik (OIDC)', icon: 'simple-icons:authentik' },
      { name: 'Cloudflare', icon: 'devicon:cloudflare' },
    ],
  },
  {
    group: 'Desktop / TS',
    items: [
      { name: 'TypeScript', icon: 'devicon:typescript' },
      { name: 'Electron', icon: 'devicon:electron' },
    ],
  },
  {
    group: 'Frontend (보조)',
    items: [
      { name: 'Vue/Nuxt', icon: 'devicon:vuejs' },
      { name: 'React', icon: 'devicon:react' },
    ],
  },
  {
    group: 'Delivery',
    items: [
      { name: 'GitHub Actions', icon: 'devicon:githubactions' },
      { name: 'GHCR', icon: 'devicon:github' },
      { name: 'AWS', icon: 'devicon:amazonwebservices' },
      { name: 'Netlify', icon: 'devicon:netlify' },
    ],
  },
] as const satisfies readonly SkillGroup[];

// 진행 중(현재) 프로젝트를 시작일 최신순으로, 그다음 종료된 프로젝트를 종료일 최신순으로 배치
export const aboutProjects = [
  {
    id: 'allot',
    title: 'Allot',
    role: 'Solo · 풀스택 · Self-hosted',
    period: '2026.11 – 현재',
    logo: allotLogo,
    teaser: '월급 분배·구독·할부를 계획하고 이번 달 여유를 보는 셀프 호스팅 재무 앱',
    techStack: [
      'Vue 3',
      'Vite',
      'Hono',
      'TypeScript',
      'PostgreSQL',
      'Drizzle',
      'Better Auth',
      'MCP',
      'Docker',
      'GHCR',
    ],
    features: [
      '월급 → 통장 흐름도(고정 금액·출금 연동·여유 전부)와 구간별 분배 규칙',
      '구독 플랜 전환 예약, 할부 회차, 외화 환율 자동 갱신, 12달 잔액 예상',
      '주말·공휴일(음력 포함) 규칙을 반영한 월급일·이체일·결제일 달력',
      'MCP로 연결한 AI가 변경을 제안하고, 사용자가 확인해야 반영되는 구조',
      '비밀번호·OIDC·GitHub·Google 로그인과 제공자별 가입 정책',
    ],
    challenges: [
      '여러 사용자의 금융 데이터 격리 → 앱 조건 + PostgreSQL RLS 두 겹, 전용 롤로 BYPASSRLS 차단',
      '외부 로그인 토큰·client secret 보관 → 사용자별 데이터 키 + 마스터 키 봉투 암호화와 키 교체 명령',
      'AI가 데이터를 바로 바꾸는 위험 → 모든 저장을 변경 묶음으로 남기고 AI 변경은 대기 중 제안으로만 허용',
    ],
    learnings: [
      '“한 달”의 기준(달력·카드 집계·월급일)을 설정으로 빼서 모든 계산이 같은 기준을 따르게 설계',
      '읽기 전용 컨테이너·시작 시 마이그레이션으로 단일 이미지 배포를 단순화',
      '홈랩에서 실사용하며 v0.2까지 릴리스',
    ],
    links: [
      { label: 'Repo', href: 'https://github.com/bluenyang/allot' },
      { label: 'Releases', href: 'https://github.com/bluenyang/allot/releases' },
    ],
    badge: '진행 중',
  },
  {
    id: 'reins',
    title: 'reins',
    role: 'Solo · CLI · AI 개발 하네스',
    period: '2026.10 – 현재',
    logo: reinsLogo,
    teaser: 'AI 코딩 에이전트용 하네스(AGENTS.md·skills·역할)를 설치·마이그레이션·업데이트하는 CLI',
    techStack: [
      'TypeScript',
      'Node.js 22+',
      'pnpm workspace',
      'Vitest',
      'npm',
      'AGENTS.md',
      'Agent Skills',
    ],
    features: [
      '`npx @bluenyang/reins install`로 저장소에 에이전트 하네스를 설치·갱신',
      'Claude Code · Codex · Antigravity · Cursor 등 여러 에이전트 지원',
      '역할 그룹(PM·Planner·Implementer·Auditor 등)에 모델을 배정해 단일/멀티 에이전트 전환',
      'gates.yaml로 변경된 영역의 검사만 실행, 전체 검사는 CI가 담당',
      'light/full 프로필로 큰 모델과 작은 오픈 모델 모두 지원',
    ],
    challenges: [
      '프로젝트마다 손으로 복사한 하네스가 서로 달라짐 → 설치·마이그레이션 도구로 통일',
      '검증·감사를 강제하던 0.3에서 6시간 넘는 리뷰 루프 발생 → 0.4에서 제약 대신 맥락을 주고 사람이 다섯 지점만 결정하도록 재설계',
    ],
    learnings: [
      '유능한 모델에는 통제보다 맥락이 낫고, 리뷰는 멈출 기준이 있어야 한다는 것',
      '모든 파일에 소유자와 삭제 시점을 두는 수명 관리',
      'npm 0.4.0 릴리스, 사내·개인 프로젝트에 적용 중',
    ],
    links: [
      { label: 'Repo', href: 'https://github.com/bluenyang/reins' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@bluenyang/reins' },
    ],
    badge: '진행 중',
  },
  {
    id: 'pipit-bot',
    title: 'Pipit',
    role: 'Croffle Dev. · 백엔드 · Discord 봇',
    period: '2026.08 – 현재',
    logo: pipitLogo,
    teaser: '소규모 개발팀의 GitHub 알림·역할·음악을 Discord 한 곳으로 모으는 봇과 대시보드',
    techStack: [
      'TypeScript',
      'Sapphire',
      'discord.js v14',
      'Hono',
      'PostgreSQL',
      'Drizzle',
      'Better Auth',
      'Docker Compose',
    ],
    features: [
      'GitHub App으로 PR·이슈 이벤트를 채널에 알리고 담당자·리뷰어 변경에 맞춰 공지를 갱신',
      '리액션 역할, 초대 로거, 90일 보관 감사 로그',
      '별도 music worker와 공유 볼륨으로 스트리밍하는 플러그형 음악 재생',
      '모든 설정을 다루는 웹 대시보드(비밀번호·OIDC·Discord·GitHub 로그인)',
    ],
    challenges: [
      '봇 프로세스에 음악 처리까지 몰려 불안정 → 봇 + 내장 pipit-api + music worker로 분리',
      '계속 쌓이는 데이터와 설정이 섞임 → 누적 데이터는 PostgreSQL, 설정은 JSON 파일로 분리',
    ],
    learnings: [
      '웹훅·내부 콜백·대시보드 API를 한 내장 API 서버로 묶는 구조',
      '홈랩에서 GHCR 이미지로 운영하며 v0.9까지 릴리스',
    ],
    links: [{ label: 'Repo', href: 'https://github.com/team-croffle/pipit-bot' }],
    badge: '운영 중',
  },
  {
    id: 'croffle',
    title: 'croffle',
    role: '팀장 · 아키텍트 · 메인 프로세스 리드 · 5인',
    period: '2024.09 – 현재',
    logo: croffleLogo,
    teaser: '확장 가능한 Electron 생산성/일정 앱 · Release 6+ · 팀 실사용',
    techStack: [
      'Electron',
      'Vue',
      'TypeScript',
      'sqlite3',
      'Drizzle',
      'Pinia',
      'Tailwind CSS',
      'shadcn-vue',
      'pnpm monorepo',
      'electron-updater',
      'changeset',
      'Go (동기화 서버)',
    ],
    features: [
      '메인/렌더러 타입 공유 IPC·Preload, OS 알림·HTTP 래핑 API',
      'sqlite3 + Drizzle 로컬 DB와 확장용 이벤트 버스·리마인더 스케줄러',
      'manifest 기반 확장: Vue 외 JS/React/Svelte 화면 플러그인 가능',
      'GitHub Release·zip으로 확장 설치, electron-updater CI 배포',
      '@croffledev/* 확장 CLI·types npm 배포',
      'Go + SQLite 셀프호스트 동기화 서버(선택)로 여러 기기 간 변경 공유·팀 일정 공유',
    ],
    challenges: [
      'WinUI 불안정·Linux 미지원 → Electron 재작성으로 Windows/macOS/Linux 지원',
      '확장 스택이 Vue로 고정 → manifest로 렌더 엔드포인트·설정을 분리해 프레임워크 비의존',
    ],
    learnings: [
      '프로세스 내 enum 이벤트 버스로 모듈 간 결합도를 낮추는 설계',
      '플러그인이 메뉴·설정 영역을 할당받아 독립적으로 UI를 제어하는 구조',
      'Release 6+, 팀 실사용·협업 툴 통합을 목표로 유지보수 중',
    ],
    links: [
      { label: 'Repo', href: 'https://github.com/team-croffle/croffle' },
      { label: 'Releases', href: 'https://github.com/team-croffle/croffle/releases' },
      {
        label: 'README',
        href: 'https://github.com/team-croffle/croffle/blob/master/README.ko.md',
      },
    ],
    badge: '유지보수',
  },
  {
    id: 'a11ymarket',
    title: 'A11yMARKET',
    role: '팀장 · 개발 리드 · 4인',
    period: '2025.10 – 2025.12',
    teaser: '웹 접근성·AI로 정보 격차를 줄이는 중개 쇼핑몰 · 멀티캠퍼스 최우수',
    techStack: [
      'Spring Boot (Java/Kotlin)',
      'JPA',
      'JDSL',
      'React',
      'Zustand',
      'TanStack Query',
      'OracleDB/PostgreSQL',
      'Redis',
      'S3',
      'OAuth2/JWT',
      'Docker',
      'GitHub Actions',
    ],
    features: [
      '도메인별 패키지·계층형 Spring 서버와 REST(URI 버저닝)·DTO/Mapper 격리',
      '관리자 API/UI, JWT·OAuth2 Filter/Advice·에러 핸들링',
      '상품 이미지 LLM 요약으로 스크린리더용 텍스트 접근성 보완',
      '접근성 UI(고대비·하이라이트 등)를 a11y-engine 라이브러리로 분리',
      'PR마다 actions-runner QA 컨테이너·DNS로 검증 자동화',
    ],
    challenges: [
      '이미지 중심 상품 설명 → LLM 분석 API/UI로 시각 정보 소외 완화',
      'PR마다 수동 QA → self-hosted Actions runner로 리뷰·검증 자동화',
      'Git과 분리된 Jenkins 배포 → GitHub Actions·Docker로 CI/CD 통합·스토리지 네트워크 분리',
    ],
    learnings: [
      'fetch join / EntityGraph로 N+1을 줄이고, Kotlin·JDSL로 동적 쿼리·널 안정성 개선 중',
      'RDB·Redis·오브젝트 스토리지를 역할별로 나누는 인프라 설계',
      '멀티캠퍼스 Java 풀스택 아카데미 과정 프로젝트 최우수(2025.12)',
    ],
    links: [
      { label: 'Server', href: 'https://github.com/gscd-dev/a11y-market-server' },
      { label: 'Web', href: 'https://github.com/gscd-dev/a11y-market-web' },
      { label: 'Engine', href: 'https://github.com/gscd-dev/a11y-engine' },
      { label: 'Demo', href: 'https://www.youtube.com/watch?v=SUjhHUoBB_Y' },
      { label: 'Docs', href: 'https://github.com/gscd-dev/A11yMARKET-Resources' },
    ],
    logo: a11ymarketLogo,
  },
] satisfies readonly ProjectItem[];

export const aboutExperiences = [
  {
    id: 'insightnova',
    title: 'Insightnova',
    org: 'AX1팀 · 대한민국 세종',
    period: '2026.08 – 현재',
    role: '전임 연구원',
    teaser: '내부 솔루션 개발·기능 개선과 인프라 운영을 담당',
    bullets: [
      '사내 솔루션 신규 기능 개발과 기존 기능 개선',
      '서비스 배포·운영 인프라 관리',
      'AI 코딩 에이전트 기반 개발 흐름을 팀 프로젝트에 적용',
    ],
    links: [{ label: 'Website', href: 'https://insightnova.kr' }],
  },
  {
    id: 'croffle-dev',
    title: 'Croffle Dev.',
    org: 'Team Croffle',
    period: '2024.09 – 현재',
    role: '개발 리드',
    teaser: '확장형 Electron 생산성 앱의 메인 프로세스·배포를 리드',
    bullets: [
      '5인 팀에서 croffle 설계·메인 프로세스·확장 로딩·배포 담당',
      '교내 수상작을 Electron으로 재작성해 크로스플랫폼으로 운영',
      'Release 6+, @croffledev/* npm, 팀 실사용 유지보수',
    ],
    links: [
      { label: 'Website', href: 'https://croffledev.kr' },
      { label: 'GitHub', href: 'https://github.com/team-croffle' },
    ],
  },
  {
    id: 'homelab',
    title: 'Homelab',
    org: 'Self-hosted · Rocky Linux',
    period: '운영 중',
    role: '인프라 · 운영',
    teaser: 'WireGuard로 묶은 3개 사이트 위에서 Traefik·OIDC·통합 DB 기반 Docker 홈랩 운영',
    detailSummary:
      '홈 서버 2대(Rocky Linux + Docker Compose)를 중심으로 원격 실험 사이트와 클라우드를 WireGuard 허브 앤 스포크로 묶어 하나의 사설 네트워크로 씁니다. 리버스 프록시는 진입점으로 공개 여부를 나누고, 앱은 Dex OIDC와 통합 PostgreSQL·Valkey·MinIO 위에서 GHCR 이미지로 배포합니다.',
    bullets: [
      'OpenWrt 엣지 라우터를 허브로 원격·클라우드 사이트를 WireGuard 스플릿 터널로 연결',
      'VLAN으로 서버·개인 기기를 분리하고, 겹치지 않는 대역 설계로 NAT 없이 사이트 간 라우팅',
      'Traefik 공개/내부 진입점 분리 → 진입점을 지정하지 않은 서비스는 기본 비공개',
      'split-horizon DNS(dnsmasq) · ACME DNS-01 와일드카드 인증서',
      '서비스별 DB 분산 → 통합 PostgreSQL(pgvector)·Valkey·MinIO로 백업·운영 단순화',
      'Dex OIDC로 인증 통합, GitHub Actions → GHCR → Compose 배포',
    ],
    hasDetailPanel: true,
  },
] satisfies readonly ExperienceItem[];

export const aboutContact = {
  email: 'contact@bluenyang.kr',
  github: 'https://github.com/bluenyang',
  blog: 'https://blog.bluenyang.kr',
  linkedin: 'https://www.linkedin.com/in/gyutae-ahn-35a860366',
} as const satisfies AboutContact;

/** Shared glass panel classes for About sections */
export const glassPanelClass = 'rounded-2xl border border-white/10 bg-surface/50 backdrop-blur-xl';
