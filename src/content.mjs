export const profile = {
  name: '김수환', englishName: 'Suhwan Kim', role: 'Full-Stack Engineer',
  email: 'shkiimaa@gmail.com', phone: '010-9931-3175', github: 'https://github.com/shkiimaa', site: 'https://shkiimaa.github.io',
  introduction: '하나의 코드베이스로 웹·iOS·Android·데스크톱 앱을 출시한 풀스택 개발자입니다.\n\n암호화폐 거래 플랫폼 Bitria의 프론트엔드를 초기 구축부터 전담하고 백엔드 API 서버까지 개발해 모바일 앱을 App Store와 Google Play에 출시했습니다. 성능 문제는 계측으로 원인부터 찾아, 거래 화면의 컴포넌트 렌더 횟수를 70.5%, 모바일 홈 TBT를 30% 줄였습니다. 이 밖에 코인 정보 플랫폼, AI 모델 학습 플랫폼, 사내 UI 라이브러리를 개발했습니다.',
  education: { school: '청운대학교 인천캠퍼스', department: '멀티미디어과(공과계열)', period: '2022.03 – 2027.02', status: '졸업 예정' }
};

export const experiences = [
  // 제이엘티: 입사 직후라 프로젝트 없이 회사 줄만 둔다
  { id: 'jlt', name: '(주)제이엘티', role: 'Full-Stack Engineer', title: '선임연구원', employment: '정규직', period: '2026.12 – 재직 중', logo: 'logos/jlt.svg' },
  { id: 'daon', name: '(주)다온소프트랩', role: 'Frontend Engineer', employment: '정규직', period: '2024.08 – 2026.12' },
  { id: 'doit', name: '(주)두잇', role: 'Frontend Engineer', employment: '정규직', period: '2023.08 – 2024.07', logo: 'logos/doit.svg' },
  { id: 'founder', name: '개인 사업 (온라인 커머스)', role: '대표', period: '2019.09 – 2022.06', items: ['국내 작가와 협업한 굿즈 제작·판매 및 작품 판매 중개'] },
  { id: 'designer', name: '프리랜서', role: 'Designer', period: '2017.10 – 2019.08', items: ['상세페이지·BX/BI·편집 디자인'] }
];

export const skills = [
  { label: 'Front-End', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'styled-components', 'Zustand', 'TanStack Query', 'SWR', 'Capacitor', 'Electron', 'Storybook'] },
  { label: 'Back-End', items: ['Express', 'Prisma', 'MariaDB', 'TimescaleDB', 'MongoDB', 'Redis', 'RabbitMQ', 'Socket.IO'] },
  { label: 'Infra', items: ['AWS(EC2)', 'Docker', 'Kubernetes(K3s)', 'GitHub Actions'] }
];

export const projects = [
  {
    id: 'bitria', name: 'Bitria', category: 'work', company: '(주)다온소프트랩', companyId: 'daon', period: '2025.11 – 2026.12',
    kind: '암호화폐 거래 플랫폼', // 역할은 짧게 쓴다 — 플랫폼·출시는 소개 문단, 주요 업무, 스토어 버튼에 있다
    role: '프론트엔드 전담 · 백엔드 API 개발',
    // 링크 이름에 주소(bitria.com)를 쓰면 macOS 미리보기가 글자를 주소로 감지해 클릭 영역을 넓게 덧씌운다
    // 옆의 App Store·Google Play와 글자 모양이 맞도록 영문으로 쓴다 (한글이 섞이면 한 칸만 내려앉아 보인다)
    links: [{ label: 'Website', icon: 'world', url: 'https://bitria.com' }, { label: 'App Store', icon: 'apple', url: 'https://apps.apple.com/kr/app/bitria/id6775212278' }, { label: 'Google Play', icon: 'googleplay', url: 'https://play.google.com/store/apps/details?id=com.bitria.app' }],
    description: '외부 거래소 유동성을 연동해 현물·선물·마진 거래를 제공하는 암호화폐 거래 플랫폼입니다. 개발자 2명(프론트엔드·백엔드 각 1명) 팀에서 프론트엔드를 맡아 웹·iOS·Android·데스크톱 앱을 초기 구축부터 개발했습니다. 인증·주문·자산·시세·KYC 등 백엔드 API 서버를 설계·개발하고, K3s로 배포·운영했습니다.',
    summary: [
      '하나의 Next.js 코드베이스로 웹·iOS·Android·데스크톱 앱 구축, App Store·Google Play 출시',
      'TradingView 차트, 실시간 시세·호가, 현물·선물·마진 주문 등 거래 화면 개발',
      '회원·인증(2단계 인증·패스키), 주문, 자산, 시세, KYC 등 백엔드 API 서버 개발 및 K3s 배포·운영',
      '소켓 데이터 구독 구조 개선으로 거래 화면 컴포넌트 렌더 횟수 70.5% 감소',
      '배럴 import를 직접 참조로 바꿔 모바일 홈 TBT 30% 감소',
      'Turbopack 전환과 번들·폰트 최적화로 빌드 시간 56%, 홈 JS 크기 27%, 초기 폰트 전송량 95% 감소',
      '운영 중 발생한 차트 로딩 실패, 앱 복귀 시 포지션·자산 정보 불일치 등의 원인을 찾아 해결'
    ],
    // 한 줄에 한 가지만 쓴다. '#' 줄은 묶음 제목, 나머지는 불릿 한 줄
    tasks: [
      ['#', '프론트엔드 (웹·iOS·Android·데스크톱)'],
      ['', 'FSD(Feature-Sliced Design) 구조와 디자인 토큰 설계'],
      ['', '하나의 코드베이스로 4개 플랫폼 앱 빌드 및 스토어 출시'],
      ['', 'TradingView 차트와 실시간 시세·호가·주문 화면 구현'],
      ['', '회원가입·로그인, 보안 설정, KYC, 입출금, 자산 화면 구현'],
      ['', 'Turbopack 빌드 전환, 번들·폰트 최적화'],
      ['#', '백엔드 API'],
      ['', '회원가입·로그인, 소셜 로그인(Google·Apple·Telegram) API 개발'],
      ['', '2단계 인증·패스키·신뢰 기기 등 계정 보안 API 개발'],
      ['', '자산·입출금·포지션·시세 조회 API 개발'],
      ['', 'Sumsub 고객확인(KYC) 연동'],
      ['', '가격 알림·푸시·고객 문의 API 개발'],
      ['', 'K3s 프로덕션 배포·운영'],
    ],
    tech: ['TypeScript', 'Next.js', 'next-intl', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Capacitor', 'Electron', 'Express', 'Prisma', 'MariaDB', 'TimescaleDB', 'Redis', 'RabbitMQ', 'Socket.IO', 'AWS(EC2)', 'Docker', 'Kubernetes(K3s)'],
    techGroups: [['프론트엔드', ['TypeScript', 'Next.js', 'Tailwind CSS', 'next-intl', 'Zustand', 'TanStack Query', 'Capacitor', 'Electron']], ['백엔드', ['Express', 'Prisma', 'MariaDB', 'TimescaleDB', 'Redis', 'RabbitMQ', 'Socket.IO', 'AWS(EC2)', 'Docker', 'Kubernetes(K3s)']]],
    outcomes: [{ label: '모바일 홈 총 차단 시간(TBT)', value: '30%', detail: '417 → 292.5ms, 로컬 프로덕션 빌드·5회 중앙값' }],
    cases: [
      { id: 'mobile-performance', title: '배럴 import의 불필요한 모듈 유입 개선', highlight: '배럴 import 136곳을 직접 참조로 바꿔 모바일 홈 TBT 30% 감소(417 → 292.5ms)', paragraphs: [
        '공통 컴포넌트를 한 경로로 가져오도록 만든 shared/ui 배럴이 하위 배럴 10개를 다시 내보내고, 그중에는 three.js 기반 3D 컴포넌트도 있었습니다. 번들 분석 결과 버튼 하나를 import해도 Radix 전체와 three.js까지 163개 모듈이 하나의 청크로 묶여 평가됐고, 이 청크가 모바일에서 가장 오래 실행되는 청크였습니다. 배럴 import 136곳을 컴포넌트 정의 파일 직접 참조로 바꿔 이 청크를 없앴습니다.',
        'optimizePackageImports도 비교했지만 청크 수와 전체 번들이 증가해 채택하지 않았습니다. three.js 기반 장식용 배경은 별도 조치로 next/dynamic을 이용해 클라이언트 청크로 분리했습니다.'
      ], result: '직접 import 변경 전후의 로컬 프로덕션 빌드를 각 5회 측정한 결과, 모바일 Lighthouse TBT 중앙값은 417ms에서 292.5ms로 감소했습니다.', note: '측정 조건은 로컬 프로덕션 빌드, 모바일 CPU 4배 감속, 네트워크 제한입니다. three.js 동적 import는 전후 모두 적용돼 있어 직접 import 변경만 비교했습니다. 외부 API 응답과 측정 당시 시스템 부하에 따라 수치는 달라질 수 있습니다.' },
      { id: 'build-optimization', title: '빌드·번들 최적화', highlight: 'Turbopack 전환과 번들·폰트 최적화로 빌드 시간 56%, 홈 JS 크기 27%, 초기 폰트 전송 95% 감소', paragraphs: [
        '색상·상태를 코드로 제어하는 고정 아이콘은 SVG를 React 컴포넌트로, 캔버스 텍스처·QR 로고처럼 URL이 필요한 그래픽은 이미지 주소(`?url`)로 나눠 쓰고 있었습니다. webpack은 import 쿼리로 둘을 나눌 수 있었지만 당시 Turbopack 규칙은 쿼리 분기를 지원하지 않아, 개발 서버는 Turbopack, 프로덕션 빌드는 webpack으로 나눠 운영했습니다. 그래서 개발 서버에서는 `?url` 아이콘이 표시되지 않는 차이도 남아 있었습니다.',
        'Next.js 16.2부터 Turbopack 규칙에 쿼리 조건이 추가된 것을 확인하고 16.4로 올려 webpack과 같은 SVG 분기를 적용했습니다. 빌드를 Turbopack으로 통일하고 webpack 설정은 폴백으로 남겼습니다. 전환 중 상위 모노레포의 lockfile 때문에 Tailwind가 프로젝트 밖 경로까지 탐지해 빌드가 실패하던 문제는 소스 경로를 명시해 해결했습니다.',
        'package.json에 sideEffects 선언이 없으면 번들러는 모든 모듈에 부수효과가 있다고 보고 쓰지 않는 모듈도 평가합니다. 다만 소켓 싱글턴·API 인터셉터·오류 수집처럼 불러오는 순간 동작해야 하는 모듈 4개는 부수효과 없음으로 선언할 수 없어, 이 4개와 CSS만 예외로 명시했습니다. 한국어 화면을 지원하지 않는데도 한글 11,172자가 담긴 Pretendard 전체 폰트를 모든 화면에서 받고 있어, 화면에 필요한 글자 구간만 받는 서브셋으로 바꿨습니다.'
      ], result: '프로덕션 빌드 시간은 74.2초에서 32.8초로 56%, 홈 JS는 752KB에서 550KB로 27%, 초기 폰트 전송은 2,048KB에서 111KB로 95% 줄었습니다. 거래 화면의 콜드 로드(캐시 없는 첫 로드) 전송량도 4.6MB에서 2.5MB로 줄었습니다.', note: '빌드 시간은 캐시 없는 프로덕션 빌드를 전후 커밋 교대로 3회 측정한 중앙값입니다. JS 크기는 프로덕션 빌드 결과물의 gzip 기준, 폰트 전송량은 홈 화면 기준입니다.' },
      { id: 'render-isolation', title: '비활성 화면이 렌더 시간을 차지하던 문제 해결', highlight: '렌더 계측으로 비활성 화면들이 렌더 시간의 64%를 쓰는 것을 찾아 구독 격리, 컴포넌트 렌더 횟수 70.5% 감소', paragraphs: [
        '앱 거래 화면에서 차트 아이콘을 누르면 별도 차트 화면으로 이동했고, 그때부터 무거운 TradingView 위젯 초기화와 캔들 조회·소켓 연결을 시작해 로딩 화면을 기다려야 했습니다. 주문 화면과 차트 화면을 함께 마운트해 두고 보이는 쪽만 전환해, 숨겨진 차트가 위젯 초기화와 캔들·소켓을 미리 준비하도록 바꿨습니다. display:none으로 숨기면 크기가 0이라 TradingView가 초기화되지 않아, visibility: hidden으로 숨겨 실제 크기를 유지했습니다.',
        '그 대가로 숨겨진 화면도 시세가 바뀔 때마다 다시 렌더링됐습니다. React가 렌더할 때마다 알려주는 내부 연결 지점(DevTools 훅)에 측정 코드를 붙여 컴포넌트별 렌더 횟수와 시간을 자동으로 수집했고, 숨겨진 차트 화면과 닫힌 오더북 드로어가 렌더 시간의 64%(1,028ms 중 653ms)를 차지하는 것을 확인했습니다.',
        '두 화면은 시세 스냅샷을 각자 최상위 상태로 받고 있었고, 숨겨진 화면에 구독 비활성화 옵션을 넘겨도 시세 핸들러가 전역 목록으로 호출돼 상태 갱신이 멈추지 않았습니다. 실시간 값을 표시하는 컴포넌트가 직접 구독하도록 분리하고, 닫힌 드로어와 탭 뒤의 오더북은 구독을 멈췄습니다.'
      ], result: '동일한 시세 메시지를 12초간 재생한 실험에서 컴포넌트 렌더 횟수 합계 중앙값이 5,192회에서 1,534회로 70.5% 줄었습니다. 차트를 미리 준비하는 동작은 그대로 유지하면서, 주문 폼·하단 패널·차트 헤더는 시세 갱신 중 다시 렌더링되지 않습니다.', note: '원인 진단 수치(64%)는 개발 빌드에서 실시간 갱신만 12초간 측정한 1회 결과입니다. 개선 결과는 개발 빌드, 모바일 화면(390×844), 같은 공개 시세 메시지 73개 재생, 개선 전후 각 5회 중앙값이며, 기기 부하 차이로 렌더 시간 대신 렌더 횟수를 대표 지표로 사용했습니다.' },
      { id: 'chart-lifecycle', title: '차트 로딩 실패 원인 추적과 해결', highlight: '운영 로그로 TradingView 캐시 버그와 심볼 전환 경쟁 상태를 특정해 해결, 실패해도 재시도로 복구', paragraphs: [
        '차트 로딩이 실패하면 로딩 화면에 그대로 멈춰 있었고, 실패 기록이 서버에 한 건도 남지 않아 원인을 알 수 없었습니다. TradingView는 로드 실패 신호를 주지 않고, 스크립트는 실패 처리 없이 불러오고 있었으며, 데이터 요청에는 타임아웃이 없어 응답이 없으면 계속 대기했기 때문입니다. 스크립트 로드 재시도, 응답 없이 멈춘 요청의 타임아웃, 준비 완료 신호를 기다리는 안전망을 추가하고 실패 단계와 원인을 서버 로그로 보고하도록 했습니다. TradingView가 캔들 요청 실패 뒤 다시 요청하지 않는 것을 확인해 직접 재시도하고, 그래도 실패하면 재시도 버튼을 보여주도록 했습니다.',
        '수집된 로그에서 13일간 기록된 50건 대부분이 앱 거래 화면에서 발생한 것을 확인했습니다. 당시 차트는 인앱 브라우저에서 표시되지 않던 문제 때문에 호환 로딩 모드로 불러오고 있었고, Cloudflare가 정적 번들을 매번 원본 서버에서 다시 받던 문제를 고치려고 번들을 1년 캐시하도록 바꾼 상태였습니다. TradingView 릴리스 노트에서 호환 로딩 모드와 캐시된 번들이 겹치면 준비 완료 신호가 누락되는 알려진 버그를 찾았고, 두 조건이 모두 일치했습니다. 라이선스 제약으로 버그가 수정된 버전으로는 올릴 수 없었고, 라이브러리 코드를 확인해 같은 출처(same_origin) 로딩 역시 호환 모드와 같은 방식으로 문서를 쓴다는 것을 찾았습니다. 그래서 버그와 무관한 blob 로딩을 기본으로 바꿨습니다. blob이 막히는 카카오톡·텔레그램 인앱 브라우저를 직접 확인해, 모바일 브라우저는 same_origin으로 불러오고 blob이 5초 안에 열리지 않으면 자동으로 전환하도록 했습니다.',
        '남은 실패는 심볼을 빠르게 전환하는 사용자에게 몰려 있었고, 네트워크·서버 응답은 정상이었습니다. 운영 로그에는 타임아웃과 같은 시각에 이전 위젯의 잔여 콜백이 제거된 iframe에 접근하면서 발생한 오류(`applyOverrides` null 참조)가 함께 남아 있었습니다. Next.js가 심볼 변경마다 페이지를 다시 마운트하면서 위젯 제거와 재생성이 겹친 것으로, WebKit에서 빠른 전환을 반복해 운영과 같은 실패 보고까지 재현했습니다. 거래 화면을 layout으로 옮겨 위젯을 다시 만들지 않고 심볼만 교체하도록 했고, 준비 전에 들어온 심볼 전환은 보관했다가 반영하도록 했습니다. 숨겨진 차트가 실패로 집계되던 오판을 없애고, 스크립트 로드 실패는 타임아웃 대신 리소스 오류 이벤트로 즉시 감지하도록 바꿨습니다.'
      ], result: '빠르게 심볼을 전환해도 마지막에 선택한 심볼로 차트가 정상 로딩되고, 실패하더라도 로딩 화면에 갇히지 않고 재시도로 복구됩니다. 실패는 단계별 원인과 함께 운영 로그에 남고, 정상 로드에서는 실패로 오판하지 않는 것을 함께 확인했습니다.' },
      { id: 'app-resume', title: '앱 복귀 후 포지션·자산 정보 불일치 해결', highlight: 'WKWebView의 복귀 이벤트 누락을 찾아 앱 상태 이벤트로 재조회 연결, 복귀 즉시 최신 포지션·자산 표시', paragraphs: [
        'iOS 앱을 백그라운드에 두었다가 복귀하면 이미 종료된 포지션이 화면에 그대로 남고, 현재 시세로 계산한 손익까지 표시되는 문제가 있었습니다. 시세 연결은 복구되지만 포지션 조회 캐시는 갱신되지 않아, 다음 정기 조회까지 최대 2분간 오래된 정보가 남았습니다.',
        '원인은 두 가지였습니다. iOS WKWebView는 백그라운드에서 복귀할 때 웹의 visibilitychange 이벤트를 보내지 않아 TanStack Query가 복귀를 감지하지 못했습니다. 알림 소켓은 백그라운드에 있는 동안 재연결 5회 제한을 모두 소진해 재연결을 포기했습니다. 같은 제한 문제를 앞서 시세 소켓에서만 고쳤고, 네이티브 앱 복귀 이벤트도 시세 소켓에만 연결돼 있었습니다.',
        'Capacitor의 appStateChange를 TanStack Query focusManager에 연결해 사용 중인 stale 쿼리를 다시 조회하도록 했습니다. 알림 소켓에는 복귀 시 명시적 재연결과 지속 재시도를 추가했습니다. 현재 상태를 확인하는 API 재조회와 이후 변경을 받는 소켓 연결을 함께 복구하도록 구성했습니다.'
      ], result: '앱 복귀 시 종료된 포지션이 남지 않고, 포지션·자산이 바로 최신 상태로 표시됩니다. 페이지 새로고침 없이 갱신이 필요한 쿼리만 다시 요청합니다.' },
      { id: 'app-locale-navigation', title: '비영어 기기에서 앱 대신 Safari가 열리던 문제 해결', highlight: 'Capacitor·next-intl 경로 판정 충돌을 찾아 rewrite로 해결, 영어 외 지원 언어 5개 기기에서 앱 정상 실행', paragraphs: [
        '일본어·스페인어·베트남어·태국어·중국어 기기에서 iOS 앱을 실행하면 앱 화면 대신 Safari로 사이트가 열리는 문제가 있었습니다. 영어 이외의 지원 언어를 쓰는 기기에서 공통으로 발생했습니다.',
        'Bitria 앱은 서버 렌더링과 앱 전용 경로로 보내는 미들웨어 등 Next.js 서버 기능을 그대로 쓰기 위해 Capacitor가 원격 URL(server.url)로 웹을 불러오는 방식이었고, 언어 설정은 기본 언어인 영어 주소를 깔끔하게 유지하려고 영어에만 언어 코드를 붙이지 않는 as-needed 방식이었습니다. Capacitor iOS 소스를 확인한 결과, 앱 내부 이동 여부를 server.url과의 문자열 접두사 비교로 판정하고 있었습니다. next-intl의 as-needed 설정으로 기본 언어 외에는 /th/m처럼 주소 앞에 언어 코드가 붙어, server.url(/m)과 접두사가 달라지면서 외부 링크로 판정됐습니다. 두 설정은 각각 정상이었지만 함께 쓰일 때 문제가 생겼습니다.',
        '앱 요청에 한해 미들웨어에서 언어 코드를 붙이는 리다이렉트를 같은 대상의 rewrite로 바꿨습니다. 주소는 /m으로 시작하도록 유지하면서 화면은 기기 언어로 표시하고, 웹 동작은 바꾸지 않았습니다.'
      ], result: '영어 외 지원 언어 5개(일본어·스페인어·베트남어·태국어·중국어) 기기에서 앱이 정상 실행됩니다. 원격 URL 방식이라 앱 재빌드·스토어 재심사 없이 서버 배포만으로 적용했습니다.' }
    ],
  },
  {
    id: 'gobit', name: 'Gobit', category: 'work', company: '(주)다온소프트랩', companyId: 'daon', period: '2024.10 – 2025.12 (이후 2026.12까지 유지보수)', role: '프론트엔드 전담 · 백엔드 개발 주도', kind: '코인 정보·커뮤니티 플랫폼',
    links: [{ label: 'Website', icon: 'world', url: 'https://gobit.kr' }],
    description: '암호화폐 시세·차트·뉴스·커뮤니티와 모의투자 기능을 제공하는 코인 정보 플랫폼입니다. React로 직접 구축해 운영하다가, 검색 노출을 위해 Next.js로 재구축했습니다. 웹 클라이언트와 백엔드 API 서버, 채팅·스케줄러 서버를 개발했습니다.',
    summary: ['React로 구축 후 검색 노출을 위해 Next.js로 재구축(서버 렌더링·페이지별 메타데이터)', '4개 거래소 실시간 시세를 거래소별 단일 연결로 정리하고, 가상화 리스트로 화면에 보이는 코인만 구독', '회원 인증·모의투자·상품 구매·구독 등 백엔드 API와 실시간 채팅 서버, 코인 데이터 수집 스케줄러 서버 개발', '서버 5대에 흩어진 14개 서비스를 K3s로 통합하고, 소스가 유실된 .NET 시세 수집기를 Node.js로 재작성'],
    // 한 줄에 한 가지만 쓴다. '#' 줄은 묶음 제목, 나머지는 불릿 한 줄
    tasks: [
      ['', 'React로 구축 후 Next.js 15로 재구축'],
      ['', '마켓·코인 상세·뉴스·모의투자·랭킹·채팅 화면 구현'],
      ['', 'Binance·Bybit·OKX·Gate.io 실시간 시세 연동'],
      ['', '회원 인증·모의투자·상품 구매·구독 등 백엔드 API 개발'],
      ['', '채팅 서버와 스케줄러 서버 개발'],
    ],
    tech: ['TypeScript', 'Next.js', 'SWR', 'Tailwind CSS', 'Express', 'MariaDB', 'Redis', 'Socket.IO', 'Docker', 'Kubernetes(K3s)', 'GitHub Actions'],
    techGroups: [['프론트엔드', ['TypeScript', 'Next.js', 'Tailwind CSS', 'SWR']], ['백엔드', ['Express', 'MariaDB', 'Redis', 'Socket.IO', 'Docker', 'Kubernetes(K3s)', 'GitHub Actions']]],
    cases: [{ id: 'nextjs-seo', title: 'SPA 검색 노출 한계로 Next.js 재구축', highlight: 'SPA 사전 렌더링의 한계를 확인하고 Next.js로 재구축해 코인·게시글 상세를 서버 렌더링', period: '2025.07 – 2025.08, 이후 성능 개선', paragraphs: [
      'React SPA는 빈 HTML을 먼저 내려보내, 코인·뉴스·게시글 내용과 메타 정보가 검색 결과와 링크 미리보기에 잡히지 않았습니다. react-helmet-async로 페이지 제목을 바꾸고, 빌드할 때 Puppeteer로 페이지를 미리 렌더링하는 prerender를 적용했습니다.',
      '하지만 prerender는 빌드 설정에 적어 둔 고정 경로 26개를 0.5초 기다린 뒤 저장하는 방식이라, 계속 늘어나는 게시글 상세나 페이지 번호가 붙는 뉴스 목록은 대상에 넣을 수 없었습니다. 저장한 시점의 시세와 뉴스가 그대로 고정되는 문제도 있었습니다.',
      'Next.js 15 App Router로 재구축해 코인 상세(`/market/[symbol]`)와 게시글 상세(`/community/[id]`)를 서버에서 렌더링하고 페이지별 메타데이터를 생성했습니다. JSON-LD에 들어가는 값은 `<`를 이스케이프해 스크립트 주입을 막았습니다.',
      '이후 코인 상세 페이지에서 메타데이터와 본문이 같은 데이터를 따로 요청하던 것을 React `cache()`로 합치고, 전체 로딩 화면 대신 구간별 스켈레톤을 넣었습니다. 모든 페이지에서 미리 불러오던 TradingView 스크립트는 차트에서만 불러오도록 옮기고, 화면 크기별로 두 번 그리던 영역은 CSS 순서 조정으로 하나로 합쳤습니다. Pretendard 정적 폰트 9개는 가변 폰트 1개로 교체했습니다.'
    ], result: '코인별·게시글별 상세 페이지가 고유 주소와 메타데이터를 가진 서버 렌더링 페이지로 제공됩니다.' }, { id: 'exchange-sockets', title: '4개 거래소 실시간 시세 연결 구조 정리', highlight: '호출마다 열리던 WebSocket을 거래소별 단일 연결로 정리하고, 목록은 화면에 보이는 코인만 구독', period: '2024.11 – 2024.12', paragraphs: [
      'Binance·Bybit·OKX·Gate.io 시세를 연동하면서, 공통 WebSocket 훅이 호출될 때마다 새 연결을 열고 있었습니다. Binance 하나에만 시세 목록·차트·보조 차트용 연결이 4개 이상 열렸고, 거래소마다 구독 메시지와 캔들 형식도 달랐습니다.',
      '거래소마다 연결 하나를 가진 스토어를 두고, 구독 중인 스트림 목록으로 중복 구독을 막고 재연결 시 다시 구독하도록 했습니다. 거래소별 메시지는 공통 캔들 형식으로 변환해, TradingView 데이터 소스 하나가 선택된 거래소에 맞춰 과거·실시간 데이터를 가져오도록 정리했습니다.',
      '코인 목록을 가상화 리스트(@tanstack/react-virtual)로 구현해, 화면에 렌더링되는 행의 심볼만 구독하고, 스크롤에서 벗어난 심볼은 구독을 해제했습니다. Binance는 전체 시세 스트림 대신 화면에 보이는 심볼의 스트림만 받도록 바꿨습니다.'
    ], result: '거래소마다 연결 하나로 시세 목록과 차트를 함께 처리하고, 목록은 화면에 보이는 코인만 구독합니다.' }, { id: 'platform-migration', title: '레거시 플랫폼 통합과 Kubernetes 이전', highlight: '서버 5대에 흩어진 14개 서비스를 K3s로 통합하고, 소스가 유실된 .NET 수집기를 Node.js로 재작성', period: '2026.07 – 2026.08', paragraphs: [
      'Gobit, 그리고 다른 개발자가 만든 별도 모의투자 시스템·코인 매매 시그널 서비스가 Windows·Linux 서버 5대에 흩어져 있었습니다. 레거시 서비스의 소스 코드가 유실돼, 핵심 시세 수집기는 .NET 바이너리만 남아 있었습니다. 유지보수와 배포를 이어갈 수 있도록 서비스를 모노레포로 통합하고 Kubernetes 환경으로 이전했습니다.'
    ], items: [
      '기존 바이너리의 동작과 데이터 형식을 분석해 수집기를 Node.js로 재작성했습니다. 실시간 시세·캔들·과거 데이터 수집 모드를 구현하고, 연결 분산 처리와 요청 속도 제한으로 WebSocket 연결 끊김에 대응했습니다.',
      '중계 계층을 정리해 데이터 흐름을 수집기 → Redis → 서버로 단순화했습니다.',
      '서비스별 Dockerfile과 Kubernetes 매니페스트를 작성하고, Ingress 설정 및 DB 백업·캔들 보관 CronJob을 구성했습니다.',
      'GitHub Actions 빌드·배포를 자동화하고, 설정값을 Kubernetes Secret에서 불러오도록 변경했습니다.'
    ], result: '서버 5대에 흩어져 있던 14개 서비스를 하나의 Kubernetes 환경에서 배포·운영하도록 이전했습니다. 소스 없이 바이너리만 남아 있던 수집기도 코드로 관리할 수 있게 됐습니다.' }]
  },
  {
    id: 'doit-uikit', name: 'Doit UI Kit', category: 'work', company: '(주)두잇', companyId: 'doit', period: '2024.02 – 2024.07', role: '프론트엔드 전담', kind: '사내 공통 UI 라이브러리',
    links: [{ label: 'npm', icon: 'npm', url: 'https://www.npmjs.com/package/doit-uikit' }],
    description: '프로젝트마다 반복 구현하던 UI를 공통 라이브러리로 만들고, React 개발 규칙을 팀에 공유했습니다.',
    summary: ['Atomic Design 기반 UI 컴포넌트 24종 개발 및 npm 배포', 'React를 번들에서 빼고 타입 선언을 자동 생성하도록 패키징', 'Storybook·Chromatic 문서화 및 사내 프로젝트 2곳에 도입'],
    // 한 줄에 한 가지만 쓴다. '#' 줄은 묶음 제목, 나머지는 불릿 한 줄
    tasks: [
      ['', 'Atomic Design 기반 UI 컴포넌트 24종 개발'],
      ['', '타입 선언을 포함한 npm 패키지 배포'],
      ['', 'Storybook·Chromatic 문서화'],
      ['', '팀 개발 규칙 정립 및 온보딩 교육'],
    ],
    result: 'D.A.X와 두잇 홈페이지에 같은 컴포넌트와 개발 규칙을 적용했습니다. 두 프로젝트에서 나온 요구사항은 라이브러리에 반영해 다시 배포했습니다.',
    tech: ['TypeScript', 'React', 'styled-components', 'Storybook'],
    techGroups: [['프론트엔드', ['TypeScript', 'React', 'styled-components', 'Storybook']]],
    images: [{ src: 'uikit-storybook.png', alt: 'Storybook 문서와 Props 설정 화면' }]
  },
  {
    id: 'dax', name: 'D.A.X', category: 'work', company: '(주)두잇', companyId: 'doit', period: '2024.01 – 2024.06', role: '프론트엔드 전담', kind: 'AI 모델 학습 플랫폼',
    description: '데이터 관리·라벨링부터 모델 학습·추론까지 지원하는 사내 AI 플랫폼입니다. 백엔드 개발자 1명과 협업해 프론트엔드 전 화면을 개발했습니다.',
    summary: ['데이터 관리·모델 학습·추론·대시보드 화면 구현', '원본↔화면 좌표 변환을 적용한 캔버스 라벨링 도구 개발', '이미지 업로드·컬렉션 ZIP 다운로드 구현 및 사내 UI 라이브러리 적용'],
    // 한 줄에 한 가지만 쓴다. '#' 줄은 묶음 제목, 나머지는 불릿 한 줄
    tasks: [
      ['', '프로젝트·대시보드·라벨링·모델 학습·추론 화면 구현'],
      ['', '캔버스 기반 바운딩 박스 라벨링 도구 개발'],
      ['', '이미지·폴더 업로드와 컬렉션 ZIP 다운로드 구현'],
    ],
    insight: '라벨링 이미지는 화면 크기에 맞춰 축소되지만 학습용 좌표는 원본 해상도로 저장해야 했습니다. 원본↔화면 좌표의 양방향 변환을 전용 훅으로 분리해 그리기·저장·재표시가 같은 규칙을 사용하도록 구현했습니다.',
    result: '축소 화면에서 그린 라벨이 원본 해상도 좌표로 저장돼 학습 데이터로 바로 사용됩니다.',
    tech: ['TypeScript', 'React', 'styled-components', 'TanStack Query', 'Zustand'],
    techGroups: [['프론트엔드', ['TypeScript', 'React', 'styled-components', 'TanStack Query', 'Zustand']]],
    images: [{ src: 'dax-labeling-example.png', alt: '라벨링 화면' }, { src: 'dax-dashboard.png', alt: '대시보드 화면' }]
  },
  {
    id: 'doit-homepage', name: '두잇 홈페이지 리뉴얼', category: 'work', company: '(주)두잇', companyId: 'doit', period: '2024.05 – 2024.07', role: '프론트엔드 전담', kind: '회사 홈페이지 React 마이그레이션',
    description: '사내 React 도입에 맞춰 jQuery 기반 회사 홈페이지를 React로 재작성해 한국어·영어를 지원하는 반응형 화면을 구현했습니다.',
    summary: ['jQuery로 작성돼 있던 회사 홈페이지를 React로 재작성하고 공통 UI를 Doit UI Kit으로 통일', 'i18next 기반 한국어·영어 및 반응형 화면 구현'],
    // 한 줄에 한 가지만 쓴다. '#' 줄은 묶음 제목, 나머지는 불릿 한 줄
    tasks: [
      ['', 'jQuery로 작성돼 있던 회사 홈페이지를 React로 재작성'],
      ['', '사내 UI 라이브러리 Doit UI Kit 적용'],
      ['', 'i18next 기반 한국어·영어 지원'],
      ['', '반응형 화면 구현'],
    ],
    result: 'jQuery로 작성돼 있던 회사 홈페이지를 React로 재작성했고, 한국어·영어 번역은 페이지별로 나눠 관리합니다.',
    tech: ['TypeScript', 'React', 'styled-components', 'i18next'],
    techGroups: [['프론트엔드', ['TypeScript', 'React', 'styled-components', 'i18next']]]
  },
  {
    id: 'xrgis', name: 'XR·GIS 백오피스', category: 'work', company: '(주)두잇', companyId: 'doit', period: '2023.08 – 2023.12', role: '프론트엔드 · 백엔드 전담', kind: 'XR·GIS 원격 협업 서비스 백오피스',
    description: '가상·증강·혼합현실(XR)과 지도·공간정보(GIS)를 결합한 원격 협업 서비스입니다. 사용자·팀 관리와 OBJ 모델·영상 파일 처리를 위한 백오피스를 개발했습니다. React 화면과 Express 기반 API 서버를 구현하고 GridFS 기반 파일 저장 및 MariaDB 기반 세션 인증을 연동했습니다.',
    summary: ['사용자·팀·파일 관리 화면 및 API 서버 개발', 'GridFS 대용량 파일 업로드와 ZIP 일괄 다운로드 구현', '다른 사내 서비스와 같은 관리자 계정을 쓰는 세션 인증 및 팀 단위 파일 저장·조회'],
    // 한 줄에 한 가지만 쓴다. '#' 줄은 묶음 제목, 나머지는 불릿 한 줄
    tasks: [
      ['', '사용자·팀·파일 관리 화면 개발 (React)'],
      ['', '회원·팀·팀원·파일·로그 API 서버 개발 (Express)'],
      ['', 'MongoDB GridFS 기반 대용량 파일 업로드, ZIP 일괄 다운로드 구현'],
      ['', '사내 공통 관리자 계정 세션 인증 연동'],
    ],
    insight: 'MongoDB에 파일을 저장해야 하는 요구사항에 맞춰, 일반 문서의 16MB 제한에 걸리는 OBJ·영상 등을 GridFS의 청크 분할 저장으로 처리했습니다. 같은 관리자 계정을 사용하는 사내 서비스와는 MariaDB 기반 세션 저장소를 통해 인증 체계를 맞췄습니다.',
    result: '파일이 팀 단위로 관리되고, OBJ·영상 대용량 파일을 ZIP으로 일괄 내려받을 수 있게 됐습니다.',
    tech: ['TypeScript', 'React', 'styled-components', 'Express', 'MongoDB(GridFS)', 'MariaDB'],
    techGroups: [['프론트엔드', ['TypeScript', 'React', 'styled-components']], ['백엔드', ['Express', 'MongoDB(GridFS)', 'MariaDB']]]
  },
];

// 경력기술서 전용 내용. 모든 프로젝트를 같은 순서로 쓴다: 소개 → 주요 업무 → 사례(있는 프로젝트만) → 기술.
// 사례는 굵은 제목(결과 포함) + 불릿(문제 → 원인을 찾은 방법 → 판단 → 해결과 결과) + 측정 조건 한 줄.
// description: 소개를 바꿀 때 (기본은 projects의 description)
// tasks: 주요 업무를 바꿀 때 (기본은 projects의 tasks). 같은 프로젝트의 소개·사례에 이미 나온 줄은 뺀다
export const careerDetails = {
  bitria: {
    tasks: [
      ['#', '프론트엔드 (웹·iOS·Android·데스크톱)'],
      ['', 'FSD(Feature-Sliced Design) 구조와 디자인 토큰 설계'],
      ['', 'TradingView 차트와 실시간 시세·호가·주문 화면 구현'],
      ['', '회원가입·로그인, 보안 설정, KYC, 입출금, 자산 화면 구현'],
      ['', 'Claude Code로 개발: 디자인 토큰·FSD·번들 규칙은 문서로 직접 정하고, 변경은 타입 검사·빌드와 전후 측정으로 검증'],
      ['#', '백엔드 API'],
      ['', '회원가입·로그인, 소셜 로그인(Google·Apple·Telegram) API 개발'],
      ['', '2단계 인증·패스키·신뢰 기기 등 계정 보안 API 개발'],
      ['', '현물·선물·마진 주문 접수·정정·취소·조회 API 개발'],
      ['', '자산·입출금·포지션·시세 조회 API 개발'],
      ['', 'Sumsub 고객확인(KYC) 연동'],
      ['', '가격 알림·푸시·고객 문의 API 개발'],
    ],
    // 사례는 요약형으로 쓴다: 원인을 찾은 방법 → 해결 → 결과를 2~3줄로. 자세한 원인 추적·측정 조건·코드는 포트폴리오에 있다
    // ref: 같은 사례를 다루는 포트폴리오 항목(id). 문서에는 나오지 않고, check.mjs가 두 문서의 제목·기간이 같은지 대조할 때 쓴다
    // 근거: Bitria 프론트엔드 저장소 docs/perf-improvement-result-20260929.md, docs/rerender-audit-20260930.md, docs/performance/, 커밋 기록
    cases: [
      {
        title: '숨겨진 화면까지 시세마다 다시 그리던 거래 화면: 컴포넌트 렌더 횟수 70.5% 감소', ref: 'bitria-render-isolation',
        bullets: [
          'React DevTools 훅으로 렌더를 계측해, 차트를 미리 준비하기 위해 숨겨 둔 화면과 닫힌 오더북이 렌더 시간의 64%를 쓰는 것 확인',
          '시세 구독을 화면 최상위에서 값을 표시하는 컴포넌트 안으로 옮기고, 보이지 않는 오더북은 구독 중지 (차트 미리 준비는 유지)',
          '녹화한 시세를 똑같이 재생해 비교한 렌더 횟수 5,192 → 1,534회'
        ]
      },
      {
        title: '모바일에서만 느리던 홈 화면: 배럴 import가 묶은 청크 제거로 TBT 30% 감소', ref: 'bitria-barrel',
        bullets: [
          'Lighthouse와 번들 분석으로, 공통 UI 배럴이 버튼 하나만 가져와도 three.js까지 163개 모듈을 한 청크로 묶어 실행 시간을 늘린 것 확인',
          'optimizePackageImports는 번들이 늘어 채택하지 않고, 배럴 import 136곳을 정의 파일 직접 참조로 변경',
          '모바일 홈 TBT 417 → 292.5ms'
        ]
      },
      {
        title: '개발·배포로 나뉜 빌드와 무거운 번들·폰트: 빌드 시간 56%, 홈 JS 크기 27%, 초기 폰트 전송량 95% 감소', ref: 'bitria-build-optimization',
        bullets: [
          '개발은 Turbopack, 배포는 webpack으로 나뉘어 있던 빌드를, import 주소의 쿼리(?url)로 SVG 처리를 나누는 기능이 들어간 Next.js 16.4로 올려 Turbopack으로 통일',
          '쓰지 않는 모듈이 번들에서 빠지게 sideEffects 선언(모듈 4개와 CSS만 예외), 한글 전체 폰트는 서브셋으로 교체',
          '빌드 시간 74.2 → 32.8초, 홈 JS 크기 752 → 550KB, 초기 폰트 전송량 2,048 → 111KB'
        ]
      },
      {
        title: '차트 로딩 실패: 운영 로그로 TradingView 캐시 번들 버그와 심볼 전환 경쟁 상태를 찾아 해결', ref: 'bitria-chart-lifecycle',
        bullets: [
          '실패 기록이 남지 않던 차트에 단계별 실패 로그와 재시도를 넣고, 13일간 기록된 실패 50건을 분석',
          'TradingView 캐시 번들 버그는 차트를 blob 방식으로 불러오게 바꿔 피하고(blob이 막히는 인앱 브라우저는 same_origin으로 자동 전환), 빠른 심볼 전환 경쟁 상태는 위젯을 유지한 채 심볼만 교체해 해결'
        ]
      },
      {
        title: '웹뷰 앱에서 네이티브에 가까운 사용성 구현',
        bullets: [
          '차트 화면에 들어갈 때마다 로딩을 기다리지 않도록, 주문 화면과 차트 화면을 함께 띄워 두고 전환',
          'display:none으로 숨기면 크기가 0이라 차트가 미리 만들어지지 않아, visibility로 숨겨 크기 유지',
          '키보드가 올라오면 화면 전체가 밀려 상단이 가려져, 웹뷰를 키보드 높이만큼 줄이고 키보드 위로 뜨던 하단 탭은 숨김',
          '시세 연결이 끊기면 배너로 알리고 당겨서 새로고침으로 복구, 시트를 끌어내려 닫을 때는 새로고침이 걸리지 않게 처리',
          '누르면 바로 종료되던 Android 뒤로가기는 두 번 눌러야 종료되게 변경, 하단 탭에는 눌림 표시와 햅틱 적용'
        ]
      },
      {
        title: '앱 복귀 후 포지션·자산 정보 불일치 해결', ref: 'bitria-app-resume',
        bullets: [
          'iOS 앱 복귀 후 종료된 포지션이 최대 2분간 남던 원인이 WKWebView가 복귀 시 visibilitychange를 보내지 않는 것과 알림 소켓이 재연결을 포기한 것임을 확인',
          'Capacitor 앱 상태 이벤트로 쿼리 재조회와 소켓 재연결을 함께 실행해, 복귀하면 바로 최신 포지션·자산 표시'
        ]
      },
      {
        title: '비영어 기기에서 앱 대신 Safari가 열리던 문제 해결', ref: 'bitria-app-locale-navigation',
        bullets: [
          'Capacitor iOS 소스에서 /m으로 시작하는 주소만 앱 내부로 판정하는 것을 찾아, 언어 코드가 붙은 주소(/th/m)가 외부로 판정되는 원인 확인',
          '앱 요청은 주소를 /m 그대로 두는 rewrite로 처리해, 앱 재빌드·재심사 없이 서버 배포로 영어 외 5개 언어 기기 모두 해결'
        ]
      }
    ]
  },
  gobit: {
    // 소개에서 'React로 구축해 운영하다가 Next.js로 재구축' 문장은 바로 아래 첫 사례와 같은 내용이라 뺀다
    description: '암호화폐 시세·차트·뉴스·커뮤니티와 모의투자 기능을 제공하는 코인 정보 플랫폼입니다. 웹 클라이언트와 백엔드 API 서버, 채팅·스케줄러 서버를 개발했습니다.',
    // 주요 업무 중 Next.js 재구축·거래소 시세는 사례에 있어 뺀다
    tasks: [
      ['', '마켓·코인 상세·뉴스·모의투자·랭킹·채팅 화면 구현'],
      ['', '회원 인증·모의투자·상품 구매·구독 등 백엔드 API 개발'],
      ['', '실시간 채팅 서버와 코인 데이터 수집 스케줄러 서버 개발'],
    ],
    cases: [
      {
        title: 'SPA 검색 노출 한계로 Next.js 재구축', period: '2025.07 – 2025.08', ref: 'gobit-nextjs',
        bullets: [
          'React SPA가 빈 HTML을 내려보내 코인·게시글이 검색에 잡히지 않았고, 먼저 적용한 prerender는 고정 경로 26개만 처리해 늘어나는 게시글을 담을 수 없음을 확인',
          'Next.js 15 App Router로 재구축해 코인·게시글 상세를 서버 렌더링하고 페이지별 메타데이터 생성, 이후 중복 요청 제거와 영역별 스켈레톤 적용'
        ]
      },
      {
        title: '4개 거래소 실시간 시세 연결 구조 정리', period: '2024.11 – 2024.12', ref: 'gobit-exchanges',
        bullets: [
          '공통 WebSocket 훅이 호출될 때마다 새 연결을 열어 Binance 하나에만 4개 이상 열리던 연결을, 거래소별 단일 연결 스토어(중복 구독 방지·재연결 시 재구독)로 정리',
          '코인 목록은 가상화 리스트로 화면에 보이는 심볼만 구독'
        ]
      },
      {
        title: '레거시 플랫폼 통합과 Kubernetes 이전', period: '2026.07 – 2026.08', ref: 'gobit-deployment',
        bullets: [
          '서버 5대에 흩어진 서비스 중 소스 없이 .NET 바이너리만 남은 시세 수집기를, 동작과 데이터 형식을 분석해 Node.js로 재작성',
          'Dockerfile·Kubernetes 매니페스트·GitHub Actions로 모노레포에 통합해, 14개 서비스를 하나의 K3s 환경에서 배포·운영'
        ]
      }
    ]
  },
  // 두잇: D.A.X와 XR·GIS는 사례 하나씩, UI Kit과 홈페이지는 소개와 주요 업무만 쓴다 (왜 그렇게 했는지는 주요 업무 줄 안에)
  'doit-uikit': {
    tasks: [
      ['', 'Atomic Design 기반 UI 컴포넌트 24종 개발'],
      ['', 'npm 패키지 배포: React를 번들에서 빼서 라이브러리를 쓰는 앱의 React와 중복되지 않게 하고, 타입 선언 자동 생성'],
      ['', 'Storybook·Chromatic 문서화'],
      ['', '팀 개발 규칙 정립 및 온보딩 교육'],
      ['', 'D.A.X와 두잇 홈페이지에 도입하고, 두 프로젝트의 요구사항에 맞춰 테이블·입력 컴포넌트 개선과 반응형 대응 추가'],
    ]
  },
  dax: {
    cases: [
      {
        title: '캔버스 라벨링 도구: 축소 화면에서 그린 박스를 원본 해상도 좌표로 저장', ref: 'dax-coordinates',
        bullets: [
          '이미지를 800×600 영역에 맞춰 줄여서 표시해, 화면에서 그린 박스 좌표가 원본 이미지와 맞지 않던 문제',
          '이미지 위에 같은 크기의 캔버스를 겹쳐 드래그로 박스를 그리고, 어느 방향으로 끌어도 같은 박스가 되도록 좌표 정리',
          '보이는 크기와 원본 크기의 비율로 좌표를 바꾸는 훅을 만들어, 저장할 때와 저장된 라벨·모델 예측 결과를 다시 그릴 때 적용'
        ]
      }
    ],
    // 라벨링 도구 줄은 위 사례와 같아 뺀다
    tasks: [
      ['', '프로젝트·대시보드·라벨링·모델 학습·추론 화면 구현'],
      ['', '이미지·폴더 업로드와 컬렉션 ZIP 다운로드 구현'],
    ]
  },
  'doit-homepage': {
    // 주요 업무 첫 줄(React 재작성)을 소개로 올리고, 소개에 있던 한국어·영어·반응형은 주요 업무에 둔다
    description: '사내 React 도입에 맞춰 jQuery로 작성돼 있던 회사 홈페이지를 React로 재작성했습니다.',
    tasks: [
      ['', '사내 UI 라이브러리 Doit UI Kit 적용'],
      ['', 'i18next 기반 한국어·영어 지원'],
      ['', '반응형 화면 구현'],
    ]
  },
  xrgis: {
    // 소개 셋째 문장(React·Express·GridFS·세션 인증)은 주요 업무와 같아 뺀다
    description: '가상·증강·혼합현실(XR)과 지도·공간정보(GIS)를 결합한 원격 협업 서비스입니다. 사용자·팀 관리와 OBJ 모델·영상 파일 처리를 위한 백오피스를 개발했습니다.',
    cases: [
      {
        title: '대용량 OBJ·영상 파일 저장과 일괄 다운로드', ref: 'xrgis-files',
        bullets: [
          'MongoDB 문서 크기 제한(16MB)에 걸리는 OBJ·영상 파일은 GridFS 청크 분할 저장으로 처리',
          '여러 파일은 GridFS 스트림을 ZIP 스트림(archiver)에 바로 이어 응답, 임시 파일 없이 폴더 구조 그대로 다운로드',
          '한글 파일명이 HTTP 헤더에 그대로 들어가 다운로드가 실패하던 문제를, 서버에서 인코딩하고 클라이언트에서 복원해 해결'
        ]
      }
    ],
    tasks: [
      ['', '사용자·팀·파일 관리 화면 개발 (React)'],
      ['', '회원·팀·팀원·파일·로그 API 서버 개발 (Express)'],
      ['', '멤버·팀·데이터 페이지에서 따로 만들던 테이블을 공용 컴포넌트로 합치고, API 호출은 훅으로 분리'],
      ['', 'MariaDB 기반 세션 저장소로, 같은 관리자 계정을 쓰는 다른 사내 서비스와 인증 체계 통일'],
    ]
  }
};
