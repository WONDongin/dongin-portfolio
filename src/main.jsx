import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./style.css";
import ParticleCore from "./ParticleCore";
import CareerTimeline from "./CareerTimeline";
import { SignatureIntro, SkillDeck, ProjectStory } from "./ScrollStories";

gsap.registerPlugin(ScrollTrigger);
const projects = [
  {
    id: "crm",
    name: "DIHS CRM",
    category: "교육 상담 고객 관리",
    stack: "Java · Spring Boot · JPA · Next.js · PostgreSQL",
    summary: "한 번의 상담 신청이,\n끊기지 않는 고객 이력으로.",
    description:
      "상담 신청부터 담당자 배정, 상담 기록과 수강 전환까지. 관리자와 상담사가 하나의 고객 흐름을 이어가는 웹 애플리케이션입니다.",
    role: "관리자 기능 · 인증·권한 · 운영 자동화 · 조회 개선 · CI",
    repo: "https://github.com/WONDongin/project-crm",
    liveUrl: "https://dihs-crm.vercel.app/",
    technical: [
      [
        "고객 일괄 배정의 동시성·데이터 정합성",
        "PESSIMISTIC_WRITE로 사용자→고객 순서 및 ID 오름차순으로 잠금을 획득해 교착 가능성을 줄입니다. 미배정 상태를 재검증하고 충돌 시 409 Conflict 및 전체 롤백으로 부분 배정을 방지합니다. 접수 기록을 IN 조건으로 일괄 조회하고, 고객 변경·기록 연결·알림 생성을 하나의 트랜잭션으로 처리합니다.",
      ],
      [
        "역할과 담당 고객을 함께 검증",
        "JWT를 HttpOnly 쿠키로 전달하고 서버에서 관리자·상담사 권한을 구분했습니다. 상담사는 현재 담당 고객에게만 접근하고, 상담 기록 수정 시에는 작성자도 확인합니다.",
      ],
      [
        "자동 알림과 중복 처리 방지",
        "@Scheduled로 10분마다 미배정·미상담 고객을 탐지합니다. 조건에 맞는 고객 ID를 먼저 조회하고, 이벤트 키와 DB UNIQUE 제약으로 반복 실행 시 같은 알림이 생성되지 않도록 구현했습니다.",
      ],
    ],
  },
  {
    id: "zipbob",
    name: "집밥PICK",
    category: "메뉴 추천·레시피 탐색 앱",
    stack: "Java · Spring Boot · JPA · PostgreSQL · Flutter · Dart",
    summary: "오늘 뭐 먹지?\n고민을 한 끼로 바꾸는 앱.",
    description:
      "자취생의 메뉴 고민을 줄이는 레시피 탐색 앱입니다. 조건에 맞는 메뉴를 찾고, 레시피를 확인하고, 마음에 드는 메뉴를 저장합니다.",
    role: "회원 인증·개인 기록 API · 관리자 기능 · Flutter 화면·API 연동 · 테스트·CI",
    repo: "https://github.com/WONDongin/zipbob_app",
    videoUrl: "", // 유튜브 시연 영상 URL을 입력하세요.
    liveUrl: "https://zipbob-web.vercel.app",
    flow: ["조건 선택", "메뉴 추천", "레시피 확인", "즐겨찾기"],
    technical: [
      [
        "인증부터 회원 데이터까지",
        "JWT 로그인과 Refresh Token 갱신·폐기, 목적별 이메일 인증을 구현했습니다. 즐겨찾기와 최근 본 레시피는 로그인한 회원을 기준으로 조회·관리합니다.",
      ],
      [
        "메뉴 운영을 위한 관리자 기능",
        "메뉴 등록·수정과 이미지 업로드·교체, 공통코드 관리 및 통계 대시보드를 구현했습니다. Flutter 주요 화면을 API와 연결하고 회원 데이터 갱신을 처리했습니다.",
      ],
      [
        "앱 연동과 테스트로 예외 상황까지 확인",
        "동시 요청 시 토큰 재발급 중복을 방지하고, 주요 기능의 단위·통합 테스트를 작성했습니다. GitHub Actions로 빌드와 PostgreSQL 통합 테스트를 자동화했습니다.",
      ],
    ],
    proof: "회원 인증부터 개인 기록과 메뉴 운영까지 이어지는 서비스.",
    images: [],
  },
  {
    id: "shortsflow",
    name: "ShortsFlow AI",
    category: "쇼츠 제작 자동화",
    stack: "Python · FastAPI · React · PostgreSQL · n8n · FFmpeg · Whisper",
    repo: "https://github.com/WONDongin/shortsflow-ai",
    videoUrl: "https://www.youtube.com/watch?v=35-FUJ5Qymc",
    technical: [
      [
        "영상 UUID로 작업과 결과물 연결",
        "영상 메타데이터, 처리 상태, 결과 경로는 PostgreSQL에 저장하고 원본과 생성 파일은 로컬에서 관리합니다. 영상 UUID로 기존 작업과 결과를 다시 조회할 수 있습니다.",
      ],
      [
        "자막 시간을 기준으로 쇼츠 구간 편집",
        "Whisper로 음성을 전사하고, Mock 또는 GPT로 선택한 구간을 서버에서 검증합니다. FFmpeg로 구간을 자르고 클립 시작 시점에 맞춰 자막을 합성합니다.",
      ],
      [
        "n8n으로 영상 처리 순서 자동화",
        "웹훅으로 작업을 시작하고 음성 추출, 전사, 구간 분석, 렌더링을 순서대로 호출합니다. 화면에서 진행 상태와 완료·후보 없음·실패 결과를 확인할 수 있습니다.",
      ],
    ],
  },
];

function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
function ImageViewer({ image, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (image) {
      dialog.current.showModal();
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [image]);
  if (!image) return null;
  return (
    <dialog
      ref={dialog}
      className="viewer"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
      aria-label={image[1]}
    >
      <button className="viewer-close" onClick={onClose}>
        닫기 ×
      </button>
      <img src={image[0]} alt={image[1]} />
      <p>{image[1]}</p>
    </dialog>
  );
}
const roleItems = {
  shortsflow: [
    ["데이터 설계", "PostgreSQL 테이블 설계 · 영상 UUID 기반 작업·결과 조회"],
    ["영상 처리 API", "FastAPI · FFmpeg 음성·프레임 추출 및 쇼츠 렌더링"],
    ["편집 워크플로우", "n8n 웹훅 · Whisper 전사 · 쇼츠 구간 분석"],
    ["웹 화면·API 연동", "React 업로드 · 진행 상태 표시 · 결과물 다운로드"],
  ],
  crm: [
    [
      "관리자 기능·운영 자동화",
      "고객 일괄 배정 · 비관적 락 · 미상담 고객 자동 알림",
    ],
    ["인증·인가", "JWT 로그인 · 역할 및 담당 고객 기준 접근 제어"],
    ["고객 목록 조회", "검색·필터 · 서버 페이징 · @EntityGraph로 N+1 방지"],
    ["CI·배포", "GitHub Actions 테스트·빌드 · PostgreSQL 전환 · 운영 배포"],
  ],
  zipbob: [
    ["회원 인증", "JWT · Refresh Token · 이메일 인증"],
    ["회원 데이터", "즐겨찾기 · 최근 본 레시피 · 회원별 접근 제어"],
    ["관리자 기능", "메뉴·이미지·공통코드 관리 · 통계 대시보드"],
    ["앱 연동·자동 검증", "Flutter 주요 화면 · API 연동 · 테스트·CI"],
  ],
};
function RoleIcon({ index }) {
  const paths = [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 8v6 M17 11h6",
    "M12 3l8 4v6c0 5-8 9-8 9s-8-4-8-9V7z M8 12l3 3 5-6",
    "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0",
    "M3 3h18v14H3z M8 21h8 M12 17v4",
  ];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d={paths[index % 4]} />
    </svg>
  );
}
const shortsFlowScenes = [
  {
    title: "영상 업로드",
    heading: "MP4를 올리면\n자동 편집이 시작됩니다.",
    description:
      "영상 길이와 해상도를 확인하고, 발급한 영상 UUID로 편집 작업을 시작합니다.",
    stack: "React · FastAPI · FFprobe",
  },
  {
    title: "자막·구간 분석",
    heading: "음성에서 자막을 만들고\n쇼츠 구간을 찾습니다.",
    description:
      "Whisper가 음성을 전사하고, 시작·종료 시각이 있는 연속 자막을 바탕으로 편집 후보를 고릅니다.",
    stack: "n8n · Whisper · Mock/GPT",
  },
  {
    title: "결과 다운로드",
    heading: "선택한 구간을\n자막이 들어간 쇼츠로.",
    description:
      "원본 음성과 자막이 포함된 쇼츠를 렌더링하고, 편집 영상과 썸네일을 다운로드할 수 있게 했습니다.",
    stack: "FFmpeg · MP4 · JPG",
  },
];

const shortsFlowPreviewStyles = `
  .story-shortsflow { background: #131025; }
  .feature-preview-frame {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    position: relative;
    width: 100%;
  }
  .feature-preview-reference {
    min-width: 0;
    visibility: hidden;
    pointer-events: none;
  }
  .feature-preview-screen {
    position: absolute;
    inset: 0;
    min-width: 0;
    min-height: 0;
  }
  .story-shortsflow .feature-preview-screen > .shortsflow-preview,
  .story-shortsflow .feature-preview-screen > .crm-preview {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    overflow: auto;
    scrollbar-width: none;
  }
  .feature-preview-screen > .shortsflow-preview::-webkit-scrollbar,
  .feature-preview-screen > .crm-preview::-webkit-scrollbar {
    display: none;
  }
  .feature-preview-screen > .shortsflow-preview {
    display: flex;
    flex-direction: column;
  }
  .feature-preview-screen .shortsflow-preview__body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .story-shortsflow .shortsflow-preview {
    container-type: inline-size;
    background: radial-gradient(ellipse at 81% 23%, #241837, #0d0c14 63%);
    border: 1px solid #393044;
    border-radius: 14px;
    box-shadow: 0 24px 55px #0007;
    color: #f7f2ff;
    overflow: hidden;
    font-size: 12px;
  }
  .shortsflow-preview__bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid #33293e;
    padding: 10px 5%;
  }
  .shortsflow-preview__bar strong { font-size: clamp(11px, 2.5cqw, 19px); }
  .shortsflow-preview__bar span,
  .shortsflow-preview__hero span,
  .shortsflow-preview__hero em { color: #c8abff; }
  .shortsflow-preview__bar small { color: #c6b8d6; white-space: nowrap; }
  .shortsflow-preview__bar small i {
    background: #a3dfc2;
    border-radius: 50%;
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-right: 5px;
  }
  .shortsflow-preview__body { padding: 4% 5%; }
  .shortsflow-preview__hero {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    align-items: center;
    gap: 5%;
    margin-bottom: 4%;
  }
  .shortsflow-preview__hero strong {
    display: block;
    font-size: clamp(17px, 5.8cqw, 45px);
    font-weight: 900;
    line-height: 1.12;
    margin: 6px 0;
    letter-spacing: -.06em;
  }
  .shortsflow-preview__hero em { font-style: normal; }
  .shortsflow-preview__hero p,
  .shortsflow-preview__card p,
  .shortsflow-preview__result p {
    color: #c4b8d3;
    font-size: clamp(9px, 1.8cqw, 13px);
    line-height: 1.45;
    margin: 4px 0 0;
  }
  .shortsflow-preview__visual {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5%;
    border: 1px solid #75549a80;
    border-radius: 50%;
    padding: 11% 2%;
    transform: rotate(-8deg);
  }
  .shortsflow-preview__visual b {
    border: 1px solid #8c6cb5;
    border-radius: 8px;
    background: #21182f;
    color: #e6d4ff;
    padding: 8% 5%;
    font-size: clamp(8px, 1.6cqw, 12px);
    white-space: nowrap;
  }
  .shortsflow-preview__visual b:last-child { transform: rotate(16deg); }
  .shortsflow-preview__cards {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
    gap: 2.5%;
  }
  .shortsflow-preview__card {
    padding: 9px;
    border: 1px solid #493959;
    border-radius: 9px;
    background: #191522;
    min-width: 0;
  }
  .shortsflow-preview__card strong,
  .shortsflow-preview__result strong { font-size: clamp(10px, 2.05cqw, 15px); }
  .shortsflow-preview__field,
  .shortsflow-preview__action {
    display: block;
    padding: 6px 8px;
    margin-top: 6px;
    border: 1px solid #4c3a61;
    border-radius: 5px;
    font-size: clamp(9px, 1.75cqw, 12px);
  }
  .shortsflow-preview__field { color: #e3d4f4; background: #120f1c; }
  .shortsflow-preview__card:first-child .shortsflow-preview__field { border-style: dashed; }
  .shortsflow-preview__action {
    background: #c5a7ff;
    color: #1d112e;
    text-align: center;
    font-weight: 700;
  }
  .shortsflow-preview__result { border-top: 1px solid #493959; margin-top: 10px; padding-top: 8px; }
  .story-shortsflow .example-label { bottom: 12px; }
  @container (max-width: 400px) {
    .shortsflow-preview__hero p,
    .shortsflow-preview__card p { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .story-shortsflow .device-stage { min-height: 0; padding-block: 12px 30px; }
  }
`;

const shortsFlowPreviewSteps = [
  [
    "MP4 파일 선택",
    "업로드 및 자동 편집",
    "영상 UUID 입력",
    "영상을 업로드하거나 기존 작업을 조회하면 결과물이 표시됩니다.",
  ],
  [
    "음성 추출 · 자막 생성",
    "쇼츠 후보 구간 분석 중",
    "시작·종료 시각 확인",
    "00:05–00:08 · 자막 타임스탬프 예시",
  ],
  [
    "shorts.mp4 · thumbnail.jpg",
    "편집 영상 다운로드",
    "이전 작업 조회 가능",
    "편집 MP4와 썸네일 JPG 생성 완료",
  ],
];

function ShortsFlowPreview({ step }) {
  const [file, action, lookup, result] = shortsFlowPreviewSteps[step];

  return (
    <div className="shortsflow-preview" aria-label="ShortsFlow AI 화면 예시">
      <div className="shortsflow-preview__bar">
        <strong>
          ▣ ShortsFlow <span>AI</span>
        </strong>
        <small>
          <i aria-hidden="true" />
          백엔드 연결 정상
        </small>
      </div>
      <div className="shortsflow-preview__body">
        <div className="shortsflow-preview__hero">
          <div>
            <span>✧ 자동 쇼츠 편집</span>
            <strong>
              긴 영상의 순간을
              <br />
              <em>쇼츠로.</em>
            </strong>
            <p>MP4를 올리면 쇼츠 구간을 찾아 자막을 합성합니다.</p>
          </div>
          <div className="shortsflow-preview__visual" aria-hidden="true">
            <b>▣ 원본 영상</b>
            <span>→</span>
            <b>▷ 편집된 쇼츠</b>
          </div>
        </div>
        <div className="shortsflow-preview__cards">
          <div className="shortsflow-preview__card">
            <strong>↑ 영상 업로드</strong>
            <span className="shortsflow-preview__field">{file}</span>
            <span className="shortsflow-preview__action">{action}</span>
          </div>
          <div className="shortsflow-preview__card">
            <strong>⌕ 기존 작업 조회</strong>
            <p>영상 UUID로 이전 작업과 결과를 확인합니다.</p>
            <span className="shortsflow-preview__field">{lookup}</span>
          </div>
        </div>
        <div className="shortsflow-preview__result">
          <strong>↓ 결과물</strong>
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
}

const crmScenes = [
  {
    title: "고객 일괄 배정",
    heading: "여러 고객을 선택해\n한 상담사에게 배정합니다.",
    description:
      "미배정 고객을 최대 100명까지 한 번에 배정합니다.\n비관적 락으로 동시 요청을 제어하고, 충돌 시 전체 배정을 취소합니다.",
    stack: "JPA PESSIMISTIC_WRITE · @Transactional · PostgreSQL",
  },
  {
    title: "담당 고객 접근 제어",
    heading: "로그인한 상담사는\n자신의 담당 고객만 봅니다.",
    description:
      "로그인 후 서버가 역할과 현재 담당자를 확인합니다.\n담당자가 바뀌면 이전 상담사의 고객 접근도 제한됩니다.",
    stack: "Spring Security · JWT · HttpOnly Cookie",
  },
  {
    title: "미상담 고객 자동 알림",
    heading: "놓치기 쉬운 상담 업무를\n자동으로 확인합니다.",
    description:
      "24시간 이상 미배정 고객과 3일 이상 미상담 고객을 탐지합니다.\n스케줄러의 반복 실행에도 이벤트 키로 중복 알림을 방지합니다.",
    stack: "Spring Scheduler · Spring Data JPA · PostgreSQL",
  },
];

const crmPreviewStyles = `
  .crm-preview {
    container-type: inline-size;
    width: 100%;
    overflow: hidden;
    background: #f1f2f4;
    color: #172333;
    border: 1px solid #aabbd65c;
    border-radius: 14px;
    box-shadow: 0 18px 55px #0005;
    font-family: inherit;
    text-align: left;
    line-height: 1.45;
  }
  .crm-preview * { box-sizing: border-box; }
  .crm-preview__brand {
    display: inline-flex;
    align-items: center;
    gap: 0.46em;
    white-space: nowrap;
    font-size: 1.35em;
    font-weight: 650;
    letter-spacing: -.045em;
  }
  .crm-preview__brand b {
    display: inline-grid;
    place-items: center;
    width: 1.45em;
    height: 1.45em;
    background: #075af6;
    border-radius: .28em;
    color: white;
    font-weight: 900;
  }
  .crm-preview__brand em { color: #286be0; font-style: normal; }
  .crm-preview__top {
    display: flex;
    align-items: center;
    gap: 3%;
    background: #fff;
    font-size: clamp(7px, 1.65cqw, 12px);
    padding: 0 4%;
    border-bottom: 1px solid #e4e8ed;
    height: clamp(26px, 6.5cqw, 46px);
    white-space: nowrap;
  }
  .crm-preview__top nav {
    display: flex;
    align-items: stretch;
    gap: 2.3cqw;
    height: 100%;
    color: #647184;
  }
  .crm-preview__top nav span { display: grid; place-items: center; }
  .crm-preview__top nav .current {
    color: #172333;
    font-weight: 700;
    border-bottom: 2px solid #3281ed;
  }
  .crm-preview__identity { margin-left: auto; color: #43536a; }
  .crm-preview__body {
    padding: 2.5%;
    font-size: clamp(7px, 1.5cqw, 11px);
  }
  .crm-preview__title {
    display: block;
    font-size: 1.8em;
    font-weight: 750;
    letter-spacing: -.04em;
  }
  .crm-preview__description { color: #66768b; margin: .3em 0 .85em; }
  .crm-preview__panel {
    padding: 2%;
    border-radius: .8em;
    background: #fff;
  }
  .crm-preview__filters {
    display: grid;
    grid-template-columns: 1.55fr 1fr 1fr 1fr auto;
    gap: .65em;
    align-items: end;
    padding-bottom: .7em;
    border-bottom: 1px solid #e4e8ed;
  }
  .crm-preview__filter { display: grid; min-width: 0; gap: .3em; }
  .crm-preview__field {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .35em;
    min-width: 0;
    background: #fff;
    border: 1px solid #cfd5de;
    border-radius: .45em;
    color: #536176;
    padding: .45em .5em;
    white-space: nowrap;
  }
  .crm-preview__action {
    display: inline-grid;
    place-items: center;
    background: #1962d3;
    color: white;
    border-radius: .5em;
    padding: .55em .8em;
    font-weight: 700;
    white-space: nowrap;
  }
  .crm-preview__count {
    display: block;
    margin: .7em 0 .55em;
    font-weight: 700;
  }
  .crm-preview__batch {
    display: flex;
    align-items: center;
    gap: .65em;
    padding: .5em;
    border-radius: .5em;
    background: #edf3fc;
    color: #63748a;
    margin-bottom: .45em;
  }
  .crm-preview__batch strong { color: #1962d3; }
  .crm-preview__batch .crm-preview__field { margin-left: auto; }
  .crm-preview__table {
    width: 100%;
    border-collapse: collapse;
    color: #243246;
    font-size: .95em;
    table-layout: auto;
  }
  .crm-preview__table th,
  .crm-preview__table td {
    text-align: left;
    padding: .65em .35em;
    border-bottom: 1px solid #edf0f3;
    white-space: nowrap;
  }
  .crm-preview__table th { color: #637184; font-weight: 500; font-size: .94em; }
  .crm-preview__table td strong { font-weight: 750; }
  .crm-preview__table tr.selected { background: #f0f6ff; }
  .crm-preview__check {
    display: inline-grid;
    place-items: center;
    width: 1.3em;
    height: 1.3em;
    border: 1px solid #bbc6d4;
    border-radius: .18em;
    background: white;
    color: transparent;
  }
  .crm-preview__check.checked { background: #1962d3; border-color: #1962d3; color: white; }
  .crm-preview__status { color: #2366c4; font-weight: 650; }
  .crm-preview__pager { display: flex; justify-content: center; gap: .65em; margin-top: .65em; }
  .crm-preview__pager span { display: grid; place-items: center; min-width: 2em; padding: .4em; color: #526175; }
  .crm-preview__pager .current { background: #e9f1ff; color: #1962d3; border-radius: .4em; font-weight: 700; }
  .crm-preview__login {
    display: grid;
    grid-template-columns: minmax(0, 38fr) minmax(0, 62fr);
    min-height: 100%;
    font-size: clamp(8px, 1.8cqw, 13px);
    background: #fff;
  }
  .crm-preview__login-brand {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1em;
    padding: 9% 8%;
    color: #fff;
    background: linear-gradient(145deg, #0863fa, #1230b0);
  }
  .crm-preview__login-brand::before {
    content: "";
    position: absolute;
    z-index: -1;
    width: 180%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #ffffff0c;
    top: 13%;
    left: 45%;
  }
  .crm-preview__login-brand .crm-preview__brand em { color: inherit; }
  .crm-preview__login-brand .crm-preview__brand b { background: #ffffff24; }
  .crm-preview__login-brand strong {
    display: block;
    font-weight: 800;
    font-size: 1.85em;
    letter-spacing: -.045em;
    line-height: 1.45;
  }
  .crm-preview__login-brand p { margin: .9em 0 0; color: #e2eeff; font-size: .95em; }
  .crm-preview__login-brand small { color: #e2eeff; font-size: .8em; }
  .crm-preview__login-form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: .7em;
    padding: 7% 12%;
  }
  .crm-preview__login-form .crm-preview__title { font-size: 2em; }
  .crm-preview__login-form .crm-preview__description { margin: -.7em 0 .6em; }
  .crm-preview__login-form .crm-preview__field { padding: .65em .6em; }
  .crm-preview__login-form .crm-preview__action { margin-top: .35em; }
  .crm-preview__login-form small { color: #66768b; }
  .crm-preview__login-form .crm-preview__link { color: #1962d3; font-size: .9em; }
  .crm-preview__notifications {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    background: #f1f2f4;
  }
  .crm-preview__notifications .crm-preview__body {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .crm-preview__bell {
    position: relative;
    display: inline-flex;
    align-items: center;
    color: #43536a;
    margin-left: .3em;
  }
  .crm-preview__bell svg { width: 1.65em; height: 1.65em; }
  .crm-preview__bell i {
    position: absolute;
    right: 0;
    top: 0;
    width: .55em;
    height: .55em;
    border-radius: 50%;
    background: #1962d3;
    border: 1px solid white;
  }
  .crm-preview__notification-panel {
    align-self: flex-end;
    width: min(100%, 440px);
    border: 1px solid #e1e6ef;
    border-radius: .8em;
    background: #fff;
    box-shadow: 0 8px 24px #152e491a;
    padding: 1em;
  }
  .crm-preview__notification-heading,
  .crm-preview__notification-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .5em;
  }
  .crm-preview__notification-heading {
    padding: .2em .2em .7em;
    border-bottom: 1px solid #e8ecf1;
  }
  .crm-preview__notification-heading strong { font-size: 1.35em; }
  .crm-preview__notification-heading span,
  .crm-preview__notification-date { color: #758296; font-size: .9em; }
  .crm-preview__notification-item {
    position: relative;
    padding: .8em 1.8em .8em .4em;
    border-bottom: 1px solid #e8ecf1;
  }
  .crm-preview__notification-type {
    color: #1962d3;
    font-weight: 700;
    display: block;
    font-size: .95em;
  }
  .crm-preview__notification-message { display: block; margin: .35em 0; }
  .crm-preview__notification-remove {
    position: absolute;
    top: .8em;
    right: .25em;
    color: #758296;
  }
  .crm-preview__notification-footer { padding: .7em .2em .1em; color: #536176; }
  @container (max-width: 440px) {
    .crm-preview__top nav span:not(.current) { display: none; }
    .crm-preview__contact { display: none; }
    .crm-preview__filters { grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr)) auto; }
    .crm-preview__filters .crm-preview__field { overflow: hidden; }
    .crm-preview__login-form { padding: 10% 11%; }
    .crm-preview__login-brand { gap: 1.5em; }
  }
`;

function CrmBrand() {
  return (
    <span className="crm-preview__brand">
      <b>D</b>
      <span>
        DIHS <em>CRM</em>
      </span>
    </span>
  );
}

function CrmFilter({ label, value, select = false }) {
  return (
    <span className="crm-preview__filter">
      <span>{label}</span>
      <span className="crm-preview__field">
        {value}
        {select && <span aria-hidden="true">⌄</span>}
      </span>
    </span>
  );
}

const crmSampleCustomers = [
  ["김서연", "010-***-1234", "백엔드"],
  ["이준호", "010-***-5678", "프론트엔드"],
  ["박지민", "010-***-9012", "백엔드"],
  ["최유나", "010-***-3456", "백엔드"],
];

function CrmNotificationPreview() {
  const alerts = [
    [
      "미상담 고객",
      "김서연 고객의 상담 기록이 3일 이상 없습니다.",
      "2026-12-01 10:00",
    ],
    [
      "미배정 고객",
      "이준호 고객이 24시간 이상 미배정 상태입니다.",
      "2026-12-01 10:00",
    ],
    [
      "신규 상담 신청",
      "박지민 고객이 상담을 신청했습니다.",
      "2026-12-01 09:40",
    ],
  ];

  return (
    <div className="crm-preview" aria-label="DIHS CRM 관리자 알림 목록 예시">
      <div className="crm-preview__notifications">
        <div className="crm-preview__top">
          <CrmBrand />
          <nav aria-label="CRM 메뉴 예시">
            <span className="current">대시보드</span>
            <span>사용자 관리</span>
            <span>고객 관리</span>
          </nav>
          <span className="crm-preview__identity">관리자 · 로그아웃</span>
          <span className="crm-preview__bell" aria-label="읽지 않은 알림 있음">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
            </svg>
            <i aria-hidden="true" />
          </span>
        </div>
        <div className="crm-preview__body">
          <strong className="crm-preview__title">대시보드</strong>
          <p className="crm-preview__description">
            고객 상담 현황을 확인합니다.
          </p>
          <div className="crm-preview__notification-panel">
            <div className="crm-preview__notification-heading">
              <strong>알림</strong>
              <span>전체 {alerts.length}건</span>
            </div>
            {alerts.map(([type, message, date]) => (
              <div className="crm-preview__notification-item" key={message}>
                <span className="crm-preview__notification-type">{type}</span>
                <span className="crm-preview__notification-message">
                  {message}
                </span>
                <span className="crm-preview__notification-date">{date}</span>
                <span
                  className="crm-preview__notification-remove"
                  aria-hidden="true"
                >
                  ×
                </span>
              </div>
            ))}
            <div className="crm-preview__notification-footer">
              <span>이전　1 / 1　다음</span>
              <span>알림 전체 삭제</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CrmPreview({ step }) {
  if (step === 2) return <CrmNotificationPreview />;
  if (step === 1) {
    return (
      <div className="crm-preview" aria-label="DIHS CRM 로그인 화면 예시">
        <div className="crm-preview__login">
          <div className="crm-preview__login-brand">
            <CrmBrand />
            <div>
              <strong>
                상담의 시작부터,
                <br />
                다음 단계까지.
              </strong>
              <p>
                고객과의 대화에 집중하세요.
                <br />
                상담 관리는 DIHS CRM이 함께합니다.
              </p>
            </div>
            <small>교육 상담 고객 관리 시스템</small>
          </div>
          <div className="crm-preview__login-form">
            <strong className="crm-preview__title">로그인</strong>
            <p className="crm-preview__description">
              관리자·상담사 계정으로 시작하세요.
            </p>
            <CrmFilter label="이메일" value="consultant@example.com" />
            <CrmFilter label="비밀번호" value="••••••••" />
            <span className="crm-preview__action">로그인</span>
            <small>
              계정이 필요하거나 로그인이 어려우신가요?
              <br />
              시스템 관리자에게 문의해 주세요.
            </small>
            <span className="crm-preview__link">상담 신청하기 →</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="crm-preview" aria-label="고객 일괄 배정 화면 예시">
      <div className="crm-preview__top">
        <CrmBrand />
        <nav aria-label="CRM 메뉴 예시">
          <span>대시보드</span>
          <span>사용자 관리</span>
          <span className="current">고객 관리</span>
        </nav>
        <span className="crm-preview__identity">관리자 · 로그아웃</span>
      </div>
      <div className="crm-preview__body">
        <strong className="crm-preview__title">고객 관리</strong>
        <p className="crm-preview__description">
          전체 고객을 조회하고 담당 상담사를 배정합니다.
        </p>
        <div className="crm-preview__panel">
          <div className="crm-preview__filters">
            <CrmFilter label="이름·연락처" value="고객명 또는 연락처" />
            <CrmFilter label="상태" value="전체 상태" select />
            <CrmFilter label="관심 과정" value="전체 과정" select />
            <CrmFilter label="담당자" value="전체 담당자" select />
            <span className="crm-preview__action">검색</span>
          </div>
          <strong className="crm-preview__count">
            전체 72명 · 1 / 8 페이지 · 페이지당 10명
          </strong>
          <div className="crm-preview__batch">
            <span>
              <strong>2명</strong> 선택
            </span>
            <span className="crm-preview__field">
              김상담 상담사 <span aria-hidden="true">⌄</span>
            </span>
            <span className="crm-preview__action">일괄 배정</span>
          </div>
          <table className="crm-preview__table">
            <thead>
              <tr>
                <th>
                  <span className="crm-preview__check" aria-label="선택 안 함">
                    ✓
                  </span>
                </th>
                <th>고객명</th>
                <th className="crm-preview__contact">연락처</th>
                <th>관심 과정</th>
                <th>상태</th>
                <th>현재 담당자</th>
              </tr>
            </thead>
            <tbody>
              {crmSampleCustomers.map(([name, contact, course], index) => {
                const selected = index < 2;
                return (
                  <tr key={name} className={selected ? "selected" : undefined}>
                    <td>
                      <span
                        className={
                          "crm-preview__check" + (selected ? " checked" : "")
                        }
                        aria-label={selected ? "선택됨" : "선택 안 함"}
                      >
                        ✓
                      </span>
                    </td>
                    <td>
                      <strong>{name}</strong>
                    </td>
                    <td className="crm-preview__contact">{contact}</td>
                    <td>{course}</td>
                    <td className="crm-preview__status">신규 상담 신청</td>
                    <td>미지정</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="crm-preview__pager" aria-label="페이지 표시 예시">
            <span>‹</span>
            <span className="current">1</span>
            <span>2</span>
            <span>3</span>
            <span>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureStory({ crm = false }) {
  const scenes = crm ? crmScenes : shortsFlowScenes;
  const story = useRef(null);
  const sticky = useRef(null);
  const [step, setStep] = useState(0);
  const scene = scenes[step];
  const [firstLine, secondLine] = scene.heading.split("\n");

  useEffect(() => {
    const section = story.current;
    const panel = sticky.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = null;

    function updateStep() {
      frame = null;
      if (motion.matches) return;
      const distance = section.offsetHeight - panel.offsetHeight;
      if (distance <= 0) return;
      const progress = -section.getBoundingClientRect().top / distance;
      const index = Math.floor(progress * scenes.length);
      setStep(Math.max(0, Math.min(scenes.length - 1, index)));
    }

    function queueUpdate() {
      if (frame === null) frame = requestAnimationFrame(updateStep);
    }

    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    motion.addEventListener("change", queueUpdate);
    const observer = new ResizeObserver(queueUpdate);
    observer.observe(document.body);
    queueUpdate();
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      motion.removeEventListener("change", queueUpdate);
      observer.disconnect();
    };
  }, [scenes]);

  function selectStep(index) {
    setStep(index);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = story.current;
    const distance = section.offsetHeight - sticky.current.offsetHeight;
    if (distance <= 0) return;
    window.scrollTo({
      top:
        window.scrollY +
        section.getBoundingClientRect().top +
        (distance * (index + 0.5)) / scenes.length,
      behavior: "instant",
    });
  }

  return (
    <section
      ref={story}
      className="project-story story-shortsflow"
      aria-label={crm ? "DIHS CRM 주요 구현" : "ShortsFlow AI 사용 흐름"}
    >
      <style>{shortsFlowPreviewStyles}</style>
      {crm && <style>{crmPreviewStyles}</style>}
      <div ref={sticky} className="story-sticky frame">
        <div className="story-copy">
          <span className="story-kicker">
            0{step + 1} / {scene.title}
          </span>
          <h4>
            {firstLine}
            <br />
            {secondLine}
          </h4>
          <p>
            {scene.description.split("\n").map((line, index) => (
              <React.Fragment key={index}>
                {index > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
          <div className="story-tech">{scene.stack}</div>
          <div
            className="story-controls"
            role="group"
            aria-label="시연 단계 선택"
          >
            {scenes.map(({ title }, index) => (
              <button
                key={title}
                type="button"
                onClick={() => selectStep(index)}
                aria-pressed={step === index}
              >
                <span>0{index + 1}</span>
                {title}
                <i />
              </button>
            ))}
          </div>
          <small className="scroll-hint">스크롤로 다음 단계 보기 ↓</small>
        </div>
        <div className="device-stage">
          <span className="stage-word" aria-hidden="true">
            {crm ? "" : "EDIT."}
          </span>
          <div className={"device-tilt step-" + step}>
            <div className="feature-preview-frame">
              <div className="feature-preview-reference" aria-hidden="true">
                <ShortsFlowPreview step={0} />
              </div>
              <div className="feature-preview-screen">
                {crm ? (
                  <CrmPreview step={step} />
                ) : (
                  <ShortsFlowPreview step={step} />
                )}
              </div>
            </div>
          </div>
          <span className="example-label">
            {crm
              ? "DIHS CRM 화면 재현 · 샘플 데이터"
              : "기능 흐름을 설명하기 위한 예시 UI · 샘플 데이터"}
          </span>
        </div>
      </div>
    </section>
  );
}

function ProjectCards({ project: p }) {
  const ref = useRef(null);
  useEffect(() => {
    const items = ref.current.querySelectorAll(".airy-item");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("entered");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    items.forEach((e) => {
      e.classList.add("animate");
      observer.observe(e);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className="airy-details frame"
      ref={ref}
      aria-label={p.name + " 구현 상세"}
    >
      <header className="airy-heading">
        <h4>직접 만든 부분들</h4>
        <span>
          {p.name}
          {p.id !== "shortsflow" && " / 2인 협업"}
        </span>
      </header>
      <div className="airy-row">
        <h5>
          <small>01</small>담당 역할
        </h5>
        <div className="airy-roles">
          {roleItems[p.id].map(([title, body], i) => (
            <div
              className="airy-item"
              key={title}
              style={{ "--delay": i * 80 + "ms" }}
            >
              <RoleIcon index={i} />
              <h6>{title}</h6>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="airy-row">
        <h5>
          <small>02</small>구현 상세
        </h5>
        <div className="airy-implementation">
          {p.technical.map(([title, body], i) => (
            <div
              className="airy-item"
              key={title}
              style={{ "--delay": i * 80 + "ms" }}
            >
              <span className="airy-index">0{i + 1} —</span>
              <h6>{title}</h6>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="airy-destination airy-item">
        <h5>
          <small>03</small>프로젝트 바로가기
        </h5>
        <div>
          <h6>{p.name}</h6>
          <span className="deploy-status">
            {p.liveUrl ? (
              <>
                서비스 운영 중
                <br />
                프론트 Vercel · 백엔드 Render · DB Neon
                {p.id === "zipbob" && " · 메일 Brevo"}
              </>
            ) : (
              "유튜브를 통해 주요 기능 시연 영상을 확인하세요."
            )}
          </span>
        </div>
        <div className="destination-actions">
          {!p.liveUrl &&
            (p.videoUrl ? (
              <ExternalLink href={p.videoUrl}>시연 영상 ↗</ExternalLink>
            ) : (
              <button type="button" disabled title="시연 영상 준비 중">
                시연 영상 ↗
              </button>
            ))}
          {p.liveUrl && (
            <ExternalLink href={p.liveUrl}>라이브 서비스 ↗</ExternalLink>
          )}
          <ExternalLink href={p.repo}>GitHub ↗</ExternalLink>
        </div>
      </div>
    </section>
  );
}
function SoftCursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const move = (e) => {
      el.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      el.classList.add("visible");
      document.documentElement.classList.add("custom-cursor");
      el.classList.toggle("hovering", !!e.target.closest("a,button,summary"));
    };
    const hide = () => {
      el.classList.remove("visible");
      document.documentElement.classList.remove("custom-cursor");
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      hide();
    };
  }, []);
  return (
    <div ref={ref} className="soft-cursor" aria-hidden="true">
      <i />
    </div>
  );
}
function App() {
  const app = useRef(null),
    [image, setImage] = useState(null),
    [menu, setMenu] = useState(false);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-title > span", {
          y: 70,
          opacity: 0,
          duration: 1.25,
          stagger: 0.12,
          ease: "power4.out",
          clearProps: "opacity",
        });
        gsap.from(".hero-meta > *", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.25,
          clearProps: "all",
        });
        gsap.from(".hero-core canvas", {
          scale: 0.8,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out",
          clearProps: "opacity",
        });
        const desktop = window.matchMedia("(min-width: 701px)").matches;
        if (desktop) {
          const story = gsap.timeline({
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "+=130%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          story
            .to(
              ".hero-word-left",
              {
                x: () => -window.innerWidth * 0.18,
                opacity: 0,
                duration: 1,
                ease: "power2.inOut",
              },
              0,
            )
            .to(
              ".hero-word-right",
              {
                x: () => window.innerWidth * 0.18,
                opacity: 0,
                duration: 1,
                ease: "power2.inOut",
              },
              0,
            )
            .to(".hero-core", { scale: 1.8, duration: 1.5, ease: "none" }, 0)
            .to(
              ".hero-core",
              { filter: "blur(7px)", opacity: 0.32, duration: 0.55 },
              0.5,
            )
            .fromTo(
              ".hero-message",
              { autoAlpha: 0, y: 30 },
              { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" },
              0.65,
            )
            .to(".hero-meta", { opacity: 0, y: 24, duration: 0.4 }, 0.7);
        }
        gsap.utils.toArray(".reveal").forEach((el) =>
          gsap.from(el, {
            y: 38,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            clearProps: "all",
          }),
        );
        gsap.utils.toArray(".image-main img").forEach((el) =>
          gsap.fromTo(
            el,
            { scale: 1.035 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          ),
        );
      }, app);
      return () => ctx.revert();
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);
  return (
    <div ref={app}>
      <SignatureIntro />
      <SoftCursor />
      <a className="skip" href="#work">
        프로젝트로 건너뛰기
      </a>
      <header className="site-header frame">
        <a href="#top" className="brand" aria-label="원동인 홈">
          Dongin<span className="brand-period">.</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={menu}
          aria-controls="navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "닫기" : "메뉴"}
        </button>
        <nav
          id="navigation"
          className={menu ? "is-open" : ""}
          aria-label="주 메뉴"
        >
          <a href="#work" onClick={() => setMenu(false)}>
            프로젝트
          </a>
          <a href="#about" onClick={() => setMenu(false)}>
            소개
          </a>
          <a href="#contact" onClick={() => setMenu(false)}>
            연락
          </a>
          <ExternalLink href="https://github.com/WONDongin">
            GitHub
          </ExternalLink>
        </nav>
      </header>
      <main>
        <section id="top" className="hero frame" aria-labelledby="hero-title">
          <div className="hero-core">
            <ParticleCore />
          </div>
          <div className="hero-stage">
            <h1
              id="hero-title"
              className="hero-title sr-only"
              aria-label="Backend developer"
            >
              <span className="hero-word-left">BACK</span>
              <span className="hero-word-right">END.</span>
            </h1>
            <div className="hero-message">
              <h2>
                화면 너머,
                <br />
                서버까지
              </h2>
              <p>
                사용자의 요청이 데이터에 닿기까지,
                <br />그 사이의 흐름을 설계합니다.
              </p>
            </div>
          </div>
          <div className="hero-meta">
            <div>
              <p className="identity">
                원동인 <span>Java & Spring Boot 백엔드 개발자</span>
              </p>
              <p className="hero-description">
                웹 퍼블리싱 실무에서 출발해, 사용자 화면과 서버의 데이터 흐름을
                함께 이해하며 개발합니다.
              </p>
            </div>
          </div>
        </section>
        <SkillDeck />
        <section id="work" className="work" aria-labelledby="work-title">
          <div className="work-heading frame">
            <div className="code-art" aria-hidden="true">
              <span>{"{"}</span>
              <div className="code-sheet sheet-one">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="code-sheet sheet-two">
                <i />
                <i />
                <i />
                <i />
              </div>
              <span>{"}"}</span>
            </div>
            <span className="work-eyebrow reveal">PROJECT ARCHIVE / 2026</span>
            <h2 id="work-title" className="reveal">
              Selected
              <br />
              <em>work</em>
            </h2>
            <p className="reveal">
              사용자의 흐름을 만들고,
              <br />그 뒤의 로직을 설계했습니다.
            </p>
          </div>
          <div className="work-tools frame">
            <nav aria-label="프로젝트 바로가기" className="project-nav">
              {projects.map((p) => (
                <a href={"#" + p.id} key={p.id}>
                  {p.name}
                </a>
              ))}
            </nav>
          </div>
          {projects.map((p, index) => {
            return (
              <article
                id={p.id}
                className={"project project-" + p.id}
                key={p.id}
                aria-labelledby={p.id + "-title"}
              >
                <div className="project-heading frame">
                  <span className="chapter-number reveal">
                    0{index + 1}
                    <small> / PROJECT</small>
                  </span>
                  <h3 className="reveal" id={p.id + "-title"}>
                    {p.name}
                  </h3>
                  <div className="reveal">
                    <p>{p.category}</p>
                    <p className="stack">{p.stack}</p>
                  </div>
                  <ExternalLink href={p.repo} className="source-link reveal">
                    소스 보기{" "}
                    <span className="sr-only">{p.name} GitHub 새 창</span>
                  </ExternalLink>
                </div>
                {p.id !== "zipbob" ? (
                  <FeatureStory crm={p.id === "crm"} />
                ) : (
                  <ProjectStory project={p} />
                )}
                <ProjectCards project={p} onImage={setImage} />
              </article>
            );
          })}
        </section>
        <CareerTimeline />
        <section
          id="contact"
          className="contact frame"
          aria-labelledby="contact-title"
        >
          <div className="contact-top reveal">
            <a href="#top">맨 위로 ↑</a>
          </div>
          <div className="contact-layout">
            <div className="contact-intro reveal">
              <h2 id="contact-title">
                만들고,
                <br />
                기록하고, 계속 나아갑니다.
              </h2>
              <p>
                화면을 이해하고 서버를 만드는 개발자.
                <br />
                구현한 코드와 고민한 과정은 GitHub와 블로그에 담았습니다.
              </p>
              <div className="contact-signature contact-info">
                <a href="tel:01052418860">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                  010-5241-8860
                </a>

                <a href="mailto:dev.doding@gmail.com">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  dev.doding@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-destinations">
              <ExternalLink
                href="https://github.com/WONDongin"
                className="destination reveal"
              >
                <div>
                  <small>CODE & PROJECTS</small>
                  <h3>GitHub</h3>
                  <p>프로젝트 소스와 구현 과정</p>
                </div>
                <span aria-hidden="true">↗</span>
              </ExternalLink>
              <ExternalLink
                href="https://dongin97.tistory.com/"
                className="destination reveal"
              >
                <div>
                  <small>BLOG & LEARNING</small>
                  <h3>Coding Dongin</h3>
                  <p>개발하며 마주한 문제와 해결 기록</p>
                </div>
                <span aria-hidden="true">↗</span>
              </ExternalLink>
              <ExternalLink
                href="https://www.youtube.com/@Dongin_Dev"
                className="destination reveal"
              >
                <div>
                  <small>VIDEOS & DEMOS</small>
                  <h3>Dongin Dev</h3>
                  <p>직접 만든 프로젝트의 주요 기능 시연</p>
                </div>
                <span aria-hidden="true">↗</span>
              </ExternalLink>
            </div>
          </div>
          <footer>
            <a className="footer-wordmark" href="#top">
              Dongin.
            </a>
            <p>화면 너머, 서버까지</p>
            <span>PORTFOLIO / 2026</span>
          </footer>
        </section>
      </main>
      <ImageViewer image={image} onClose={() => setImage(null)} />
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
