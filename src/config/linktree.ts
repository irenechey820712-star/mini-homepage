export const profile = {
  teacherName: "아이링쌤의 데이터실험실",
  title: "아이링쌤의 데이터실험실",
  introTitle: "아이링쌤의 데이터실험실",
  introDescription: "디지털 AI로 영어를 실험하는 교사 아이링쌤",
  catalogTitle: "미니홈피",
  catalogDescription: "영어 · 데이터 · AI 수업 실험실",
  /* 왼쪽 프로필 사진입니다. public/assets/ 안에 파일을 넣고 경로를 적으세요. */
  photo: { src: "/assets/profile.png", alt: "아이링쌤 프로필" },
  /* 홈 탭 위쪽 미니룸 이미지입니다. public/assets/ 안에 파일을 넣고 경로를 적으세요. */
  miniroom: { src: "/assets/room5.png", alt: "아이링쌤의 데이터실험실 미니룸: 눈 내리는 겨울 영어 교실" },
  /* 아래는 탭 이름표입니다. 나만의 이름으로 바꿔도 되고, 안 바꾸면 기본값 그대로 나옵니다. */
  storyLabel: "연재물",
  boardLabel: "게시판",
  boardSubtitle: "앱과 활동 기록",
  boardEmptyText: "아직 올린 글이 없습니다.",
  photoLabel: "Media",
  photoSubtitlePrefix: "사진·영상",
  /* true 이면 Media 탭에 영상만 보입니다. 사진, 방문자가 올린 사진, 사진 올리기 칸은 숨깁니다(지우지는 않음).
     다시 사진도 보이게 하려면 false 로 바꾸세요. */
  mediaVideosOnly: true,
  /* 오른쪽 아래 모서리 장식입니다. "xmas"(크리스마스 리스)를 적으면 관리자 모드에서 고른 하트 대신 이 그림이 나옵니다.
     ""(빈칸)으로 두면 관리자 모드의 '하트 ⇄' 버튼으로 고른 그림이 다시 나옵니다. */
  heartStyleFixed: "xmas",
  /* 오른쪽 위, 옛날 싸이월드 주소창을 흉내 낸 문구입니다. */
  displayUrl: "ilring.lab"
};

/* 프로필 탭에 들어가는 소개 글입니다. 문구만 바꿔서 쓰세요. */
export type ProfileBlock =
  | { kind: "text"; lines: string[] }
  | { kind: "list"; heading: string; items: string[] }
  | { kind: "contact"; items: { label: string; value: string; href: string }[] }
  /* 이미지 한 장입니다. src 는 public/assets/ 기준 경로, href 를 주면 이미지를 링크로 감쌉니다. */
  | { kind: "image"; src: string; alt: string; href?: string; caption?: string };

export type ProfileSection = {
  id: string;
  title: string;
  /* 제목 옆 작은 글씨입니다. 생략하면 제목만 나옵니다. */
  subtitle?: string;
  blocks: ProfileBlock[];
};

export const profileSections: ProfileSection[] = [
  {
    id: "aiedap-card",
    title: "AIEDAP 마스터교원 카드",
    blocks: [
      {
        kind: "image",
        src: "/assets/aiedap-card.png",
        alt: "AIEDAP 마스터교원 프로필 카드",
        href: "https://www.aiedap.or.kr/portfolios/7617",
        caption: "AIEDAP(AI 교육 융합 지원 플랫폼) 포트폴리오 · 눌러서 자세히 보기"
      }
    ]
  },
  {
    id: "intro",
    title: "소개",
    blocks: [
      { kind: "text", lines: ["영어교육 연구자, 데이터 실험랩 운영자, 작가 및 교사"] },
      {
        kind: "contact",
        items: [
          { label: "블로그", value: "blog.naver.com/irenechey", href: "https://blog.naver.com/irenechey" }
        ]
      }
    ]
  },
  {
    id: "works",
    title: "하고 있는 일들",
    blocks: [
      {
        kind: "text",
        lines: [
          "학남고등학교 영어교사 · 공적 분야: 수업 혁신",
          "AI·IB·데이터 리터러시를 융합한 영어 읽기·쓰기 수업 설계와 평가 혁신, 교원 연수·자료 개발, 사례 확산."
        ]
      },
      {
        kind: "list",
        heading: "표창 · 수상",
        items: [
          "부총리 겸 교육부장관 표창 — 인성교육 활성화 (2023)",
          "TOUCH 교사단 우수사례 교육혁신 장려상 — 홍보콘텐츠 부문 (2026)",
          "2026 지식샘터 수업사례 공모전: 지식샘터가 찾는 그 수업 IT'S ME! 중등 우수상 입상",
          "NE능률 다다익선 공모전 입상 — AI 코스웨어 활용 영미문학읽기 융합수업 (2024)"
        ]
      },
      {
        kind: "list",
        heading: "전국 단위 위촉 · 선도교사",
        items: [
          "AIEDAP 마스터교원 전문성 강화 연수 주강사 (2026)",
          "AIEDAP 마스터교원 — 전국연수 '데이터 과학의 이해' 강의 (2025)",
          "한국교육개발원(KEDI) 교육정책네트워크 교육현장 자문단 (2026)",
          "서·논술형 평가 AI 학습데이터 협력교사 (한국교육과정평가원)",
          "KERIS AI·디지털 선도학교 컨설팅단 · 교육부 마이크로디그리 · TOUCH 교사단 (2026)",
          "글로벌 LEAD 교사단 — 방글라데시 교원 초청·국제교류 (대구창의융합교육원, 2026)",
          "교실혁명 선도교사·강사요원 (2024)"
        ]
      },
      {
        kind: "list",
        heading: "연구 · 집필",
        items: [
          "IB 석사(2026~) · TESOL 석사(2022) — AI 기반 영어 읽기·쓰기 수업 설계 연구",
          "공공데이터 학술대회(KERIS) 논문 — 교육취약성 지수(EVI) 기반 학업성취 유형화·지역 맥락 분석 (2026)",
          "디지털 교육 종단연구 학술대회(KERIS) 논문 — 디지털 활용은 언제 학업성취로 이어지는가 (2026)",
          "데이터로 본 지역 맞춤형 기초학력·사교육 대책 연구",
          "G-AID AI융합수업 설계 및 평가자료 개발"
        ]
      },
      {
        kind: "list",
        heading: "수업 혁신 확산",
        items: [
          "전국 7천여 명 교사 융합교육 연구모임 DoRms 참여 · 2027 교육부 융합교육 공동체 운영 예정",
          "방글라데시 교원초청 디지털 세계화 연수 교재 개발",
          "교사 제작 온라인 모의고사 시스템 + 성적분석 대시보드 기반 수업·평가 혁신",
          "영미문학읽기 수업 사례 YBM 교사 리소스북 · 교육부 「수업의 숲」 등록"
        ]
      }
    ]
  }
];

/* 미요툰 회차는 src/config/miyotoon.ts 에 있습니다. */
export { episodes, type Episode } from "./miyotoon";

/* 미요앱 탭입니다. 앱과 게시글 링크를 여기에 추가하세요.
   preview 는 화면 미리보기 이미지입니다. public/assets/apps 에 넣고 경로를 적으세요.
   생략하면 썸네일 없이 제목만 나옵니다. */
export type BoardPost = {
  id: string;
  category: "앱" | "글";
  title: string;
  summary?: string;
  date: string;
  href: string;
  preview?: { src: string; alt: string };
};

export const boardPosts: BoardPost[] = [
  {
    id: "jeju-as-textbook",
    category: "앱",
    title: "제주라는 교과서 — 수학여행 진로 융합 탐구 워크북 · Jeju as a Textbook — A Field-Trip Career-Convergence Inquiry Workbook · জেজু একটি পাঠ্যবই — শিক্ষা সফরের ক্যারিয়ার-সমন্বিত অনুসন্ধান ওয়ার্কবুক",
    summary: "제주도 수학여행을 진로 탐구 현장으로 삼아 계열별로 읽고 관찰·기록해 제출하는 인터랙티브 워크북 · An interactive workbook that turns a Jeju field trip into a career-inquiry site: read by track, observe, record, and submit · জেজু ভ্রমণকে ক্যারিয়ার-অনুসন্ধানের ক্ষেত্র বানিয়ে ট্র্যাক অনুযায়ী পড়া, পর্যবেক্ষণ, রেকর্ড ও জমা দেওয়ার ইন্টারেক্টিভ ওয়ার্কবুক",
    date: "2026.09",
    href: "https://jeju-as-textbook.vercel.app/"
  },
  {
    id: "canva-materials",
    category: "글",
    title: "나만의 AI 영상 만들기 · Create Your Own AI Video · নিজের AI ভিডিও তৈরি করুন",
    summary: "AI 영상 제작 안내 자료 (Canva) · A Canva guide to making your own AI video · নিজের AI ভিডিও তৈরির ক্যানভা গাইড",
    date: "2026",
    href: "https://canva.link/yuczzd3dcuhzf89"
  },
  {
    id: "english-challenge-s2",
    category: "앱",
    title: "아이린쌤 영어 챌린지 시즌 2 · Irene's English Challenge S2 · আইরিন ম্যামের ইংরেজি চ্যালেঞ্জ সিজন ২",
    summary: "인터랙티브 영어 학습 챌린지 · An interactive English learning challenge · একটি ইন্টারেক্টিভ ইংরেজি শেখার চ্যালেঞ্জ",
    date: "2026",
    href: "https://script.google.com/macros/s/AKfycbwltlu2OSnlw6sa_7y1QwKo2vUbN51uL6K2U1jdHDjEfe3XMQiRh60IHI6KbHuAxOrZrA/exec"
  },
  {
    id: "fan-story-mini-zine",
    category: "앱",
    title: "마이 팬 스토리 미니진 · My Fan Story Mini Zine · মাই ফ্যান স্টোরি মিনি জিন",
    summary: "나만의 팬픽을 미니 진(zine)으로 만들기 · Turn your fan fiction into a mini zine · নিজের ফ্যান ফিকশনকে মিনি জিনে রূপ দিন",
    date: "2026",
    href: "https://script.google.com/macros/s/AKfycbwiKYywdYYo52BGJ8qnUTii7VkKjOrMYC_hr3QiEkPAJM7ls2A4ITKTDF9TOM5GfnRU/exec"
  },
  {
    id: "first-fishing-ai",
    category: "앱",
    title: "첫낚시 AI · First Fishing AI · প্রথম মাছ ধরা AI",
    summary: "공공데이터 기반 초보자 바다낚시 안전 출조 안내 · Public-data-based safe sea-fishing guide for beginners · সরকারি তথ্যভিত্তিক নতুনদের নিরাপদ সমুদ্রে মাছ ধরার গাইড",
    date: "2026",
    href: "https://irenechey820712-star.github.io/myfirstfishing/"
  },
  {
    id: "ai-creative-mission",
    category: "앱",
    title: "AI 창작 미션 — 방글라데시 교원 연수 · AI Creative Mission — Bangladesh Teacher Training · AI ক্রিয়েটিভ মিশন — বাংলাদেশ শিক্ষক প্রশিক্ষণ",
    summary: "캐릭터 → 포스터 → 스토리보드 → 30초 영상 제작 플랫폼 · Character → poster → storyboard → 30-second video platform · চরিত্র → পোস্টার → স্টোরিবোর্ড → ৩০ সেকেন্ডের ভিডিও প্ল্যাটফর্ম",
    date: "2026.08",
    href: "https://irenechey820712-star.github.io/ai-creative-mission/"
  },
  {
    id: "english-teacher-harness-lab",
    category: "앱",
    title: "영어교사 하네스 엔지니어링 랩 · English Teacher Harness Engineering Lab · ইংরেজি শিক্ষকদের হারনেস ইঞ্জিনিয়ারিং ল্যাব",
    summary: "단순 프롬프트를 넘어 평가·피드백·복구가 내장된 AI 시스템을 설계하는 교사 훈련 앱 · A training app for teachers to build reliable AI systems with built-in evaluation, feedback, and recovery beyond single prompts · একক প্রম্পটের বাইরে গিয়ে মূল্যায়ন, ফিডব্যাক ও পুনরুদ্ধারসহ নির্ভরযোগ্য AI সিস্টেম তৈরিতে শিক্ষকদের প্রশিক্ষণ অ্যাপ",
    date: "2026",
    href: "https://irenechey820712-star.github.io/english-teacher-harness-lab/"
  },
  {
    id: "english-terminology-deck",
    category: "앱",
    title: "AI×영어교육 전문용어 덱 · AI × English Education Terminology Deck · AI × ইংরেজি শিক্ষা পরিভাষা ডেক",
    summary: "AI와 영어교육 전문용어를 카드로 익히는 플래시카드 덱 · A flashcard deck for learning AI and English-education terminology · AI ও ইংরেজি শিক্ষার পরিভাষা শেখার ফ্ল্যাশকার্ড ডেক",
    date: "2026",
    href: "https://irenechey820712-star.github.io/english-terminology-deck/"
  },
  {
    id: "efl-reading-graph",
    category: "앱",
    title: "EFL 리딩 그래프 · EFL Reading Graph · EFL রিডিং গ্রাফ",
    summary: "영어 지문에서 문제를 만들고 근거를 찾아 답을 검증하는 읽기 학습 도구 · A reading tool that generates questions from English passages, finds textual evidence, and verifies answers · ইংরেজি অনুচ্ছেদ থেকে প্রশ্ন তৈরি করে, পাঠ্যপ্রমাণ খুঁজে উত্তর যাচাই করার রিডিং টুল",
    date: "2026",
    href: "https://irenechey820712-star.github.io/efl-reading-graph/"
  }
];

/* AIEDAP 탭입니다. 소개 문구(3개국어)와 자료 목록입니다. */
export const aiedapIntro: { lang: string; text: string }[] = [
  {
    lang: "한국어",
    text: "AIEDAP 마스터교원 전문성 강화 연수(영어교과 심화) 강의를 위해 만든 자료입니다. 기존 수업 모형을 분석해 AI 개입 지점을 재설계하는 5차시 강의 슬라이드와 실습 웹앱을 모았습니다."
  },
  {
    lang: "English",
    text: "Materials made for the AIEDAP master-teacher advanced training (English subject track): a five-session set of lecture decks and hands-on web apps for redesigning existing lesson models around AI."
  },
  {
    lang: "বাংলা",
    text: "AIEDAP মাস্টার-শিক্ষক উন্নত প্রশিক্ষণের (ইংরেজি বিষয়) ক্লাসের জন্য তৈরি উপকরণ। বিদ্যমান পাঠ মডেলকে AI ঘিরে নতুন করে সাজানোর জন্য পাঁচ সেশনের লেকচার ডেক ও হাতে-কলমে ওয়েব অ্যাপের সংকলন।"
  }
];

export const aiedapItems: BoardPost[] = [
  {
    id: "aiedap-simhwa-5chasi",
    category: "앱",
    title: "AIEDAP 영어교과 심화연수 5차시 (전체 모음) · AIEDAP English Advanced Training, all 5 sessions · AIEDAP ইংরেজি বিষয়ভিত্তিক উন্নত প্রশিক্ষণ (সম্পূর্ণ ৫ সেশন)",
    summary: "강의 슬라이드(프레지형·평면형) + 실습 웹앱 모음 랜딩 페이지 · Landing page for the lecture decks (Prezi-style and flat) plus hands-on web apps · লেকচার ডেক (প্রেজি-ধাঁচ ও সাধারণ) এবং হাতে-কলমে ওয়েব অ্যাপের ল্যান্ডিং পেজ",
    date: "2026.09",
    href: "https://irenechey820712-star.github.io/aiedap-simhwa-5chasi/"
  },
  {
    id: "aiedap-harness-lab",
    category: "앱",
    title: "영어교사 하네스 엔지니어링 랩 · English Teacher Harness Engineering Lab · ইংরেজি শিক্ষকদের হারনেস ইঞ্জিনিয়ারিং ল্যাব",
    summary: "단순 프롬프트를 넘어 평가·피드백·복구가 내장된 AI 시스템을 설계하는 교사 훈련 앱 · A training app for teachers to build reliable AI systems with built-in evaluation, feedback, and recovery beyond single prompts · একক প্রম্পটের বাইরে গিয়ে মূল্যায়ন, ফিডব্যাক ও পুনরুদ্ধারসহ নির্ভরযোগ্য AI সিস্টেম তৈরিতে শিক্ষকদের প্রশিক্ষণ অ্যাপ",
    date: "2026",
    href: "https://irenechey820712-star.github.io/english-teacher-harness-lab/"
  },
  {
    id: "aiedap-terminology-deck",
    category: "앱",
    title: "AI×영어교육 전문용어 덱 · AI × English Education Terminology Deck · AI × ইংরেজি শিক্ষা পরিভাষা ডেক",
    summary: "AI와 영어교육 전문용어를 카드로 익히는 플래시카드 덱 · A flashcard deck for learning AI and English-education terminology · AI ও ইংরেজি শিক্ষার পরিভাষা শেখার ফ্ল্যাশকার্ড ডেক",
    date: "2026",
    href: "https://irenechey820712-star.github.io/english-terminology-deck/"
  },
  {
    id: "aiedap-efl-reading-graph",
    category: "앱",
    title: "EFL 리딩 그래프 · EFL Reading Graph · EFL রিডিং গ্রাফ",
    summary: "영어 지문에서 문제를 만들고 근거를 찾아 답을 검증하는 읽기 학습 도구 · A reading tool that generates questions from English passages, finds textual evidence, and verifies answers · ইংরেজি অনুচ্ছেদ থেকে প্রশ্ন তৈরি করে, পাঠ্যপ্রমাণ খুঁজে উত্তর যাচাই করার রিডিং টুল",
    date: "2026",
    href: "https://irenechey820712-star.github.io/efl-reading-graph/"
  }
];

/* 방글라데시 연수 탭입니다. 위쪽 안내문(3개국어)과 연수 관련 링크입니다. */
export const bangladeshTrainingIntro: { lang: string; text: string }[] = [
  {
    lang: "한국어",
    text: "방글라데시 교원 연수 참가자를 위한 코너입니다. 아래 참가자 페이지에서 활동을 진행하고, 실습 결과물과 소감을 게시판에 남겨 주세요."
  },
  {
    lang: "English",
    text: "A corner for the Bangladesh teacher training. Use the participant page below for the activities, then share your practice results and reflections on the board."
  },
  {
    lang: "বাংলা",
    text: "বাংলাদেশ শিক্ষক প্রশিক্ষণের অংশগ্রহণকারীদের জন্য একটি কর্নার। নিচের অংশগ্রহণকারী পেজ ব্যবহার করে কার্যক্রমগুলো করুন, তারপর আপনার অনুশীলনের ফলাফল ও অনুভূতি বোর্ডে লিখুন।"
  }
];

export type BdTrainingLink = {
  id: string;
  title: string;
  summary?: string;
  href: string;
};

export const bangladeshTrainingLinks: BdTrainingLink[] = [
  {
    id: "ai-creative-mission-participant",
    title: "AI 창작 미션 — 참가자 페이지 · AI Creative Mission — Participant Page",
    summary: "방글라데시 교원 연수 참가자용 페이지 · Participant page for the Bangladesh teacher training",
    href: "https://irenechey820712-star.github.io/ai-creative-mission/participant.html"
  },
  {
    id: "canva-ai-video-guide",
    title: "나만의 AI 영상 만들기 (Canva) · Create Your Own AI Video · নিজের AI ভিডিও তৈরি করুন",
    summary: "AI 영상 제작 안내 자료 · A Canva guide to making your own AI video · নিজের AI ভিডিও তৈরির ক্যানভা গাইড",
    href: "https://canva.link/yuczzd3dcuhzf89"
  },
  {
    id: "k-culture-icebreaker",
    title: "K컬처 아이스브레이커 퀴즈 (대구·한국) · K-Culture Icebreaker Quiz",
    summary: "영화·K드라마·음식·야시장·대구 여행을 소재로 한 가벼운 아이스브레이킹 퀴즈 · A light icebreaker quiz on movies, K-drama, food, night markets and Daegu travel",
    href: "https://irenechey820712-star.github.io/mini-homepage/k-culture-icebreaker.html"
  }
];

/* 수업자료 탭입니다. 수업에 쓰는 웹앱과 학습지 링크를 여기에 추가하세요.
   group 이 같은 항목끼리 묶여서 나옵니다.
   box 를 적은 항목은 묶음 안에서 네모 상자 하나에 2칸 격자로 모여 나옵니다(설명은 짧게 쓰세요). */
export type ClassMaterialLink = {
  id: string;
  group: string;
  box?: string;
  category: string;
  title: string;
  summary?: string;
  href: string;
};

export const classMaterialsIntro =
  "수업에서 쓰는 웹앱 학습지와 실습실입니다. 눌러서 바로 풀어 볼 수 있어요.";

const L4_APPS = "https://irenechey820712-star.github.io/l4-what-if-webapps/";
const CODE_MAZE_LAB = "https://irenechey820712-star.github.io/code-maze-lab/";

export const classMaterialLinks: ClassMaterialLink[] = [
  {
    id: "code-maze-lab",
    group: "Code Maze Lab · 루미의 코딩 모험",
    category: "실습실",
    title: "처음 만나는 코딩: 루미의 첫번째 모험",
    summary: "명령어 카드를 놓아 루미를 움직이며 순서, 함수, 반복, 조건을 배우는 10차시 코딩 실습실. 다 하면 CODE MAZE LAB 2.0(함수로 미로 탈출)으로 이어져요.",
    href: CODE_MAZE_LAB
  },
  {
    id: "code-maze-slides",
    group: "Code Maze Lab · 루미의 코딩 모험",
    category: "발표",
    title: "Code Maze Lab 앱 소개 슬라이드",
    summary: "웹 실습실 2종과 학습지 5종을 소개하는 12장 슬라이드. 브라우저에서 바로 넘겨 보고, 앱 첫 화면 맨 아래에서 PPTM 파일도 내려받을 수 있어요.",
    href: `${CODE_MAZE_LAB}slides/`
  },
  {
    id: "code-maze-mission-cards",
    group: "Code Maze Lab · 루미의 코딩 모험",
    box: "코딩 학습지",
    category: "카드",
    title: "코딩 배우기 1 미션 카드",
    summary: "명령, 함수, 반복, 조건 4차시. 기본과 심화 미션.",
    href: `${CODE_MAZE_LAB}materials/mission-cards.html`
  },
  {
    id: "code-maze-paper",
    group: "Code Maze Lab · 루미의 코딩 모험",
    box: "코딩 학습지",
    category: "활동지",
    title: "코딩 배우기 1 종이 활동지",
    summary: "기기나 인터넷이 없을 때 짝 코딩, 언플러그드.",
    href: `${CODE_MAZE_LAB}materials/paper-worksheet.html`
  },
  {
    id: "code-maze-paper-advanced",
    group: "Code Maze Lab · 루미의 코딩 모험",
    box: "코딩 학습지",
    category: "활동지",
    title: "코딩 배우기 1 심화 종이 활동지",
    summary: "포털, 함수 속 함수, 반복, 조건 갈림길.",
    href: `${CODE_MAZE_LAB}materials/paper-worksheet-advanced.html`
  },
  {
    id: "code-maze-workbook",
    group: "Code Maze Lab · 루미의 코딩 모험",
    box: "코딩 학습지",
    category: "워크북",
    title: "Code Maze Lab 8차시 코딩 워크북",
    summary: "PRIMM 흐름으로 명령부터 나만의 미로까지.",
    href: `${CODE_MAZE_LAB}materials/workbook-8.html`
  },
  {
    id: "code-maze-beyond",
    group: "Code Maze Lab · 루미의 코딩 모험",
    box: "코딩 학습지",
    category: "프로젝트",
    title: "Beyond Coding 창작 프로젝트",
    summary: "주제 5가지 중 하나를 골라 기획, 설계, 테스트하는 9~10차시 창작 활동.",
    href: `${CODE_MAZE_LAB}materials/beyond-coding.html`
  },
  {
    id: "ai-english-tutor",
    group: "AI 영어 말하기 수행평가",
    category: "평가",
    title: "AI 영어 말하기 수행평가 (제이슨과 대화)",
    summary: "AI 튜터 제이슨과 영어로 4번 이상 대화하고 바로 피드백을 받아요. Gemini 캔버스에서 열려요.",
    href: "https://share.gemini.google/HI4w9nnILn2K"
  },
  {
    id: "grow-glow-cake",
    group: "GROW & GLOW · 우리의 성취 케이크",
    category: "함께 축하",
    title: "우리의 성취 케이크 (체리 리본 케이크 방)",
    summary: "성취 한 줄을 적으면 케이크에 손글씨 깃발이 꽂혀요. 같은 방 링크로 들어온 사람끼리 깃발을 실시간으로 함께 봐요.",
    href: "https://irenechey820712-star.github.io/grow-glow-cake/?room=b0c19165275344"
  },
  {
    id: "csat34-negation-detective",
    group: "수능 영어 34번 · NEGATION DETECTIVE",
    category: "탐구",
    title: "부정 범위 탐정 (수능 영어 34번)",
    summary: "부정어의 개수가 아니라 무엇을 부정하는지 찾는 5단계 미션이에요. 일부러 틀리게 쓴 AI 해설을 근거로 고쳐 쓰고, 수능형 지문 6개로 연습해요.",
    href: "https://irenechey820712-star.github.io/csat34-negation-detective/"
  },
  {
    id: "l4-hub",
    group: "영어Ⅱ Lesson 4 · What-If Science",
    category: "모음",
    title: "Lesson 4 웹앱 모음",
    summary: "빌드업 학습지, 사고 실험실, 한 걸음 학습지를 한곳에서 골라 들어가요.",
    href: L4_APPS
  },
  {
    id: "l4-buildup",
    group: "영어Ⅱ Lesson 4 · What-If Science",
    category: "학습지",
    title: "빌드업 학습지 (1·2차시 · 3·4차시)",
    summary: "요약문 낱말 채우기 → 원문 문장 만들기 → 한 줄 요약. 자동 채점.",
    href: L4_APPS + "buildup.html"
  },
  {
    id: "l4-lab",
    group: "영어Ⅱ Lesson 4 · What-If Science",
    category: "실험실",
    title: "What-If 사고 실험실",
    summary: "낙하, 거인, 달과 자전축, 산소, 파란 달. 직접 조작하고 영어 문장으로 설명해요.",
    href: L4_APPS + "lab.html"
  },
  {
    id: "l4-step",
    group: "영어Ⅱ Lesson 4 · What-If Science",
    category: "학습지",
    title: "한 걸음 학습지 (1~4차시)",
    summary: "끊어 읽기 → 쓰기 사다리 → 복합 문제 쪼개기.",
    href: L4_APPS + "step.html"
  }
];

/* Media 탭(옛 사진첩)입니다. 아래 목록은 기본으로 보이는 사진과 영상이고,
   방문자가 올린 사진은 Firebase(Firestore)에 저장되어 이 목록 뒤에 함께 나옵니다.
   영상은 video 에 mp4 경로를, src 에는 표지 이미지를 적습니다. 표지를 누르면 영상이 열려요. */
export type PhotoItem = {
  id: string;
  name: string;
  src: string;
  video?: string;
};

export const photos: PhotoItem[] = [
  {
    id: "reel-emily-chatbot",
    name: "Emily 영어 챗봇 시연 영상 (예시 대화)",
    src: "/assets/media/reel-emily-chatbot.jpg",
    video: "/assets/media/reel-emily-chatbot.mp4"
  },
  {
    id: "reel-oasis-donation",
    name: "국립중앙도서관 OASIS 웹사이트 기증 신청기",
    src: "/assets/media/reel-oasis-donation.jpg",
    video: "/assets/media/reel-oasis-donation.mp4"
  },
  {
    id: "reel-grow-glow-cake-intro",
    name: "우리들의 성취 케이크 소개 영상",
    src: "/assets/media/reel-grow-glow-cake-intro.jpg",
    video: "/assets/media/reel-grow-glow-cake-intro.mp4"
  },
  {
    id: "reel-aiedap-5chasi",
    name: "AIEDAP 영어 심화 연수 5차시 소개 영상",
    src: "/assets/media/reel-aiedap-5chasi.jpg",
    video: "/assets/media/reel-aiedap-5chasi.mp4"
  },
  {
    id: "reel-csat-grammar",
    name: "수능 어법 핵심 패턴 소개 영상",
    src: "/assets/media/reel-csat-grammar.jpg",
    video: "/assets/media/reel-csat-grammar.mp4"
  },
  {
    id: "reel-saeteuk-tips",
    name: "영어 세특 작성 팁 소개 영상",
    src: "/assets/media/reel-saeteuk-tips.jpg",
    video: "/assets/media/reel-saeteuk-tips.mp4"
  },
  {
    id: "reel-passage-blueprint",
    name: "지문 설계도 디테일 소개 영상",
    src: "/assets/media/reel-passage-blueprint.jpg",
    video: "/assets/media/reel-passage-blueprint.mp4"
  },
  {
    id: "reel-csat-worksheets-12",
    name: "수능 변형 학습지 12종 소개 영상",
    src: "/assets/media/reel-csat-worksheets-12.jpg",
    video: "/assets/media/reel-csat-worksheets-12.mp4"
  },
  {
    id: "reel-csat34-negation",
    name: "부정 범위 탐정(수능 영어 34번) 시연 영상 (가상 학생)",
    src: "/assets/media/reel-csat34-negation.jpg",
    video: "/assets/media/reel-csat34-negation.mp4"
  },
  {
    id: "reel-grow-glow-cake",
    name: "성취 케이크 시연 영상 (가상 연구생)",
    src: "/assets/media/reel-grow-glow-cake.jpg",
    video: "/assets/media/reel-grow-glow-cake.mp4"
  },
  {
    id: "reel-code-maze",
    name: "루미의 코딩 모험 시연 영상 (가상 학생)",
    src: "/assets/media/reel-code-maze.jpg",
    video: "/assets/media/reel-code-maze.mp4"
  },
  {
    id: "reel-ai-english",
    name: "AI 영어 말하기 시연 영상 (가상 학생)",
    src: "/assets/media/reel-ai-english.jpg",
    video: "/assets/media/reel-ai-english.mp4"
  },
  { id: "photo-1", name: "아이링쌤의 데이터실험실", src: "/assets/photo.png" },
  { id: "photo-2", name: "아이링쌤의 데이터실험실 2", src: "/assets/photo2.png" }
];

/* 왼쪽 아래 파도타기 목록입니다.
   고정 규칙: 첫 번째 항목은 반드시 "도름스 커뮤니티 나의 활동" 링크입니다. 지우지 마세요. */
export type WaveLink = {
  id: string;
  label: string;
  href: string;
};

export const waveLinks: WaveLink[] = [
  { id: "dorms-activity", label: "도름스 커뮤니티 나의 활동", href: "https://irenechey.vercel.app/" },
  { id: "meyo-lab", label: "미요Lab 미니홈피", href: "https://pcallpang.github.io/meyo-lab/" },
  { id: "n-lifescience", label: "n-lifescience 미니홈피", href: "https://n-lifescience.github.io/mini-homepage/" },
  { id: "ygywam", label: "ygywam 미니홈피", href: "https://ygywam.github.io/mini-homepage/" },
  { id: "sungandi", label: "sungandi 미니홈피", href: "https://sungandi86-max.github.io/sungandi-mini-homepage/" },
  { id: "ethics-lab", label: "ethics-lab 미니홈피", href: "https://moonflow410.github.io/ethics-lab/" }
];

/* 미니홈피 BGM 입니다. 유튜브 영상을 음원으로 씁니다.
   videoId 는 https://www.youtube.com/watch?v=abcd1234XYZ 에서 v= 뒤에 오는 값입니다.
   배열을 비우면 플레이어가 아예 표시되지 않습니다.

   여러 곡이 이어진 플레이리스트 영상이라면, 같은 videoId 를 쓰면서 startAt 에
   각 곡이 시작하는 지점을 초 단위로 적으세요. 제목을 누르면 그 지점부터 재생됩니다.
   startAt 은 secondsAt("3:21") 처럼 적으면 편합니다. */
export type BgmTrack = {
  id: string;
  title: string;
  artist?: string;
  videoId: string;
  /* 영상 안에서 이 곡이 시작하는 지점입니다. 초 단위이고, 생략하면 처음부터입니다. */
  startAt?: number;
};

/* "3:21" 이나 "1:02:30" 을 초로 바꿔 줍니다. */
export function secondsAt(timestamp: string): number {
  return timestamp
    .split(":")
    .map(Number)
    .reduce((total, part) => total * 60 + part, 0);
}

export const bgmTracks: BgmTrack[] = [
  { id: "rescene-pulse", title: "PULSE 앨범 전곡 듣기 (신곡)", artist: "리센느", videoId: "9v-C73LeC50" },
  { id: "pinball", title: "Pinball", artist: "리센느", videoId: "B8JJ8RNM-60" },
  { id: "newjeans-playlist", title: "뉴진스 플레이리스트", artist: "NewJeans", videoId: "f1WuPpDA5fo" },
  { id: "tuide-playlist", title: "튜이드 노래모음 (신곡 포함)", artist: "TUIDE", videoId: "krcxcaucdaY" },
  { id: "rescene-playlist", title: "리센느 노래모음 (신곡 포함)", artist: "RESCENE", videoId: "GkI610V-7mo" }
];

/* 홈 탭 아래쪽 한마디입니다. */
export type GuestbookEntry = {
  id: number;
  author: string;
  text: string;
  date: string;
};

export const guestbook: GuestbookEntry[] = [];
