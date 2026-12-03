import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./style.css";
import ParticleCore from "./ParticleCore";
import CareerTimeline from "./CareerTimeline";
import { SignatureIntro, SkillDeck, ProjectStory } from "./ScrollStories";

gsap.registerPlugin(ScrollTrigger);
const crmImplementationStyles = `
.crm-detail-section {
  margin-bottom: clamp(66px, 9vw, 130px);
  scroll-margin-top: 36px;
}

.crm-detail-section > h5 {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: clamp(24px, 4vw, 46px);
}

.crm-detail-section > h5 small { margin: 0; }
.crm-detail-list, .crm-lock-lanes, .crm-event-runs { list-style: none; margin: 0; padding: 0; }
.crm-detail-list { display: grid; gap: clamp(14px, 2vw, 24px); }

.crm-detail-case {
  --ink: #f8efff;
  --muted: #d3bddf;
  --accent: #dcc8f2;
  --rule: #725d82;
  --surface: #271d36;
  --gradient: linear-gradient(135deg, #1c172b, #332449);
  display: grid;
  gap: clamp(24px, 3.2vw, 38px);
  padding: clamp(23px, 4vw, 54px);
  min-width: 0;
  background-color: var(--surface);
  background-image: var(--gradient);
  color: var(--ink);
}

.crm-detail-case:nth-child(2) {
  --gradient: linear-gradient(135deg, #241a35, #3d2b54);
}

.crm-detail-case:nth-child(3) {
  --gradient: linear-gradient(135deg, #251b34, #342347);
}

.crm-detail-copy {
  display: grid;
  grid-template-columns: minmax(0, 1.23fr) minmax(0, 0.94fr);
  align-items: center;
  gap: clamp(15px, 4vw, 40px);
}

.crm-detail-title > span { display: block; color: var(--accent); font-size: 12px; letter-spacing: 0.15em; }
.crm-detail-title b { margin-right: 8px; font-variant-numeric: tabular-nums; }
.airy-details .crm-detail-title h6 {
  margin: 24px 0 0;
  color: var(--ink);
  font-size: clamp(26px, 3.2vw, 45px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 1.38;
  word-break: keep-all;
}

.airy-details .crm-detail-case:nth-child(3) .crm-detail-title h6 { margin-top: 28px; }

.crm-heading-note {
  position: relative;
  border-inline-start: 1px solid var(--rule);
  padding-inline-start: 15px;
}
.crm-heading-note::before {
  position: absolute;
  inset: 7px auto auto -3px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  content: "";
}
.crm-heading-note > span { display: block; margin-bottom: 4px; color: var(--accent); font-size: 13px; }
.airy-details .crm-detail-summary {
  max-width: 100%;
  margin: 0 0 2px;
  color: var(--muted);
  font-size: clamp(13px, 1.18vw, 16px);
  line-height: 1.6;
  word-break: keep-all;
}

.crm-detail-diagram { min-width: 0; margin: 0; }
.crm-detail-diagram figcaption { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

.crm-diagram-assignment { --lock-gap: clamp(24px, 3vw, 42px); }

.crm-lock-axis {
  position: relative;
  display: flex;
  justify-content: space-between;
  margin: 0 0 8px calc(clamp(62px, 7vw, 95px) + var(--lock-gap));
  padding-bottom: 8px;
  border-bottom: 1px solid var(--rule);
  color: var(--muted);
  font-size: 12px;
}

.crm-lock-signal { display: block; position: absolute; inset: auto 0 -1px; height: 1px; background: var(--rule); transform-origin: left; }
.crm-lock-lanes { display: grid; gap: 13px; }
.crm-lock-lane { display: grid; grid-template-columns: clamp(62px, 7vw, 95px) repeat(5, minmax(0, 1fr)); align-items: stretch; gap: var(--lock-gap); }
.crm-lane-label { align-self: center; font-size: 15px; }
.crm-lock-phase {
  position: relative;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 2px;
  min-height: 56px;
  padding: 7px 10px;
  text-align: center;
  background: #443554;
  color: var(--ink);
  font-size: clamp(12px, 1.2vw, 15px);
  font-weight: 650;
  line-height: 1.35;
  word-break: keep-all;
}

.crm-lock-phase:not(:last-child)::after {
  position: absolute;
  top: 50%;
  left: 100%;
  width: var(--lock-gap);
  transform: translateY(-50%);
  color: var(--accent);
  content: "→";
  font-size: clamp(14px, 1.55vw, 21px);
  font-weight: 400;
  line-height: 1;
}
.crm-lock-phase > span, .crm-lock-phase small { white-space: nowrap; }
.crm-lock-phase small { font-size: 11px; font-weight: 500; }
.crm-lock-phase.crm-lock-wait { grid-column: span 3; color: var(--muted); background: transparent; outline: 1px dashed #a48cb7; outline-offset: -1px; }
.crm-lock-phase.crm-lock-saved { color: #f8efff; background: #5b4372; }
.crm-lock-phase.crm-lock-conflict { color: #f7e8ff; background: #644674; }

.crm-auth-flow {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: clamp(14px, 2.1vw, 28px);
  padding: 0;
  margin: 0;
  list-style: none;
}

.zipbob-detail-flow { grid-template-columns: repeat(4, minmax(0, 1fr)); }

.crm-auth-step {
  position: relative;
  display: grid;
  align-content: start;
  gap: 7px;
  min-width: 0;
  padding: clamp(12px, 1.6vw, 20px);
  border: 1px solid var(--rule);
  background: #21192f;
}

.crm-diagram-access .crm-auth-step:nth-child(4),
.zipbob-detail-flow .crm-auth-step:nth-child(3) {
  border-color: #b596cd;
  background: #453257;
}

.crm-auth-step:not(:last-child)::after {
  position: absolute;
  top: 50%;
  left: 100%;
  width: clamp(14px, 2.1vw, 28px);
  transform: translateY(-50%);
  color: var(--accent);
  text-align: center;
  content: "→";
}

.crm-auth-step > span { color: var(--accent); font-size: 12px; }
.crm-auth-step strong { font-size: clamp(13px, 1.2vw, 17px); line-height: 1.35; }
.airy-details .crm-auth-step p { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.5; }

.crm-auth-outcome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-top: 15px;
  color: var(--muted);
  font-size: 13px;
}

.crm-auth-outcome strong {
  padding: 4px 9px;
  border: 1px solid var(--rule);
  color: var(--ink);
  font-size: inherit;
  font-weight: 600;
}

.crm-auth-outcome strong:last-child {
  border-color: #a287bb;
  background: #453257;
}

@media (max-width: 760px) {
  .crm-auth-flow { grid-template-columns: 1fr; gap: 18px; }
  .crm-auth-step:not(:last-child)::after {
    top: 100%;
    left: 50%;
    width: auto;
    transform: translateX(-50%) rotate(90deg);
  }
}

.crm-event-ledger { display: grid; grid-template-columns: minmax(0, 1fr) minmax(104px, max-content); align-items: end; gap: clamp(14px, 4vw, 52px); max-width: 1060px; margin-inline: auto; }
.crm-event-history { min-width: 0; }
.crm-key-breakdown {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 2.05fr);
  margin: 0 0 17px;
  padding: 14px 0 13px;
  border: 1px solid #655771;
  border-radius: 5px;
  background: #332741;
  color: #fff;
}
.crm-key-breakdown > div { display: grid; justify-items: center; gap: 5px; min-width: 0; padding: 0 8px; text-align: center; }
.crm-key-breakdown dt { font-size: 12px; color: #ded1e6; }
.crm-key-breakdown dd { display: grid; justify-items: center; gap: 4px; min-width: 0; margin: 0; }
.crm-key-breakdown code { display: inline-block; padding: 3px 7px; border-radius: 3px; background: #473655; color: #f4e7ff; font: clamp(11px, 1.1vw, 15px)/1.3 ui-monospace, monospace !important; overflow-wrap: anywhere; }
.crm-event-runs { border-top: 1px solid var(--rule); }
.crm-event-run { display: grid; grid-template-columns: clamp(60px, 10vw, 120px) minmax(0,1fr) auto; align-items: center; gap: 7px; min-height: 40px; padding-block: 7px; border-bottom: 1px solid var(--rule); font-size: clamp(12px, 1.15vw, 14px); }
.crm-event-run code { color: #efe0ff; font-size: clamp(11px, 1.2vw, 15px); overflow-wrap: anywhere; }
.crm-event-run > strong { color: #e5d2f6; font-weight: 500; }
.crm-event-total { display: grid; align-content: center; gap: 6px; min-height: 80px; border-inline-start: 1px solid var(--rule); padding-inline-start: clamp(10px, 2vw, 24px); color: var(--accent); white-space: nowrap; line-height: 1; }
.crm-event-total > span { font-size: 13px; }
.crm-event-count { font-size: clamp(43px, 7vw, 76px); font-weight: 700; font-variant-numeric: tabular-nums; }
.crm-event-total small { margin-left: 2px; font-size: 15px; }

@media (max-width: 720px) {
  .crm-detail-copy { grid-template-columns: 1fr; }
  .crm-lock-axis { margin-left: 0; }
  .crm-diagram-assignment { --lock-gap: 15px; }
  .crm-lock-lane { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--lock-gap); }
  .crm-lane-label { grid-column: 1 / -1; }
  .crm-lock-phase { padding-inline: 5px; }
  .crm-lock-conflict > span { font-size: 11px; }
  .crm-lock-phase.crm-lock-wait { grid-column: auto; }
}

@media (max-width: 440px) {
  .crm-event-run { grid-template-columns: minmax(0,1fr) auto; }
  .crm-event-run code { grid-row: 2; grid-column: 1 / -1; }
  .crm-event-run > strong { grid-column: 2; grid-row: 1; }
  .crm-event-ledger { grid-template-columns: minmax(0,1fr) auto; }
  .crm-key-breakdown { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 8px; }
  .crm-key-breakdown > div:last-child { grid-column: 1 / -1; padding-top: 5px; }
  .crm-key-breakdown code { font-size: 10px !important; }
}

.crm-event-count { display: inline-block; }

#shortsflow-implementation .shorts-detail-mono {
  font-family: ui-monospace, Consolas, monospace;
  font-variant-numeric: tabular-nums;
}
.shorts-detail-track,
.shorts-detail-file {
  display: grid;
  align-items: center;
  gap: 12px;
  padding-block: 10px;
  border-top: 1px solid var(--rule);
}
.shorts-detail-track { grid-template-columns: 130px minmax(0, 1fr) max-content; }
.shorts-detail-track:last-child,
.shorts-detail-file:last-child { border-bottom: 1px solid var(--rule); }
.shorts-detail-track strong { display: block; font-size: 14px; font-weight: 550; }
.shorts-detail-track small,
.shorts-detail-track em,
.shorts-detail-track span,
.shorts-detail-time-meta { color: var(--muted); font-size: 12px; font-style: normal; }
.shorts-detail-source, .shorts-detail-frame { display: flex; align-items: center; gap: 11px; flex-wrap: wrap; }
.shorts-detail-source svg { width: 20px; height: 20px; color: var(--accent); }
.shorts-detail-frame .shorts-detail-still { width: 64px; aspect-ratio: 16 / 9; border: 1px solid var(--rule); }
.shorts-detail-still { display: block; height: auto; width: 100%; }
.shorts-detail-wave { display: block; width: 100%; height: 34px; background: #1a1425; stroke: #c9a6ef; stroke-width: 1.7; }
.shorts-detail-axis { position: relative; margin-top: 24px; height: 97px; border-top: 1px solid var(--rule); }
.shorts-detail-ticks { position: absolute; inset: -21px 0 auto; color: var(--muted); font-size: 11px; }
.shorts-detail-ticks span { position: absolute; left: var(--tick); transform: translateX(-50%); white-space: nowrap; }
.shorts-detail-ticks span:first-child { transform: none; }
.shorts-detail-ticks span:last-child { transform: translateX(-100%); }
.shorts-detail-selection { position: absolute; top: -1px; left: 33.3333%; width: 25%; height: 87px; border-inline: 1px solid #d4b7f0; background: #b891df30; }
.shorts-detail-selection::before,
.shorts-detail-selection::after { position: absolute; content: ""; width: 5px; height: 9px; top: -4px; background: #dfc3fb; }
.shorts-detail-selection::before { left: -3px; }
.shorts-detail-selection::after { right: -3px; }
.shorts-detail-selection span { display: block; margin: 8px 9px; white-space: nowrap; font-size: 11px; }
.shorts-detail-cues { position: absolute; inset: 37px 0 auto; display: grid; grid-template-columns: 5fr 8fr 7fr 7fr 8fr 10fr 8fr 7fr; gap: 3px; }
.shorts-detail-cues span { min-width: 0; display: grid; place-items: center; height: 35px; background: #463754; color: var(--muted); font-size: 11px; white-space: nowrap; overflow: hidden; }
.shorts-detail-cues .shorts-detail-chosen { background: #d6bcee; color: #2c1b3e; font-weight: 650; }
.shorts-detail-time-meta { display: flex; justify-content: space-between; gap: 12px; }
.shorts-detail-time-meta strong { color: var(--ink); font-weight: 550; }
.shorts-detail-exports { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 36%); gap: clamp(16px, 4vw, 40px); align-items: center; }
.shorts-detail-files > span { display: block; color: var(--muted); font-size: 12px; margin-bottom: 8px; }
.shorts-detail-files dl, .shorts-detail-files dd { margin: 0; }
.shorts-detail-file { grid-template-columns: 52px 1fr; font-size: 13px; }
.shorts-detail-file dt { color: var(--accent); }
.shorts-detail-file dd { color: var(--muted); }
.shorts-detail-screen { position: relative; border: 1px solid var(--rule); overflow: hidden; }
.shorts-detail-screen::after { content: ""; position: absolute; inset: 46% 0 0; background: linear-gradient(transparent, #1b142acb); }
.shorts-detail-subtitle { position: absolute; inset: auto 5% 9%; text-align: center; color: #fff9ff; z-index: 1; font-size: clamp(10px, 1vw, 14px); font-weight: 650; }
.shorts-detail-preview-meta { display: flex; justify-content: space-between; gap: 8px; margin-top: 6px; color: var(--muted); font-size: 10px; }
@media (max-width: 600px) {
  .shorts-detail-track { grid-template-columns: minmax(0, 1fr) auto; gap: 6px 8px; }
  .shorts-detail-track > :nth-child(2) { grid-column: 1 / -1; grid-row: 2; }
  .shorts-detail-track > em { grid-column: 2; grid-row: 1; text-align: right; }
  .shorts-detail-exports { grid-template-columns: minmax(0, 1fr); }
  .shorts-detail-cues span { font-size: 9px; }
}
@media (max-width: 390px) {
  .shorts-detail-selection span { margin-inline: 4px; font-size: 9px; }
  .shorts-detail-ticks span:nth-child(even) { display: none; }
}
`;

const notificationKeyParts = [
  ["미상담 알림", "overdue"],
  ["배정 알림 ID", "42"],
  ["미상담 기준 시각", "2026-12-01T09:30:15"],
];
const eventKey = notificationKeyParts.map(([, value]) => value).join(":");

const crmImplementationCases = [
  {
    title: "같은 고객, 한 번만 배정.",
    category: "고객 일괄 배정",
    technical: "비관적 락 · 고객 ID 오름차순 · 409 롤백",
    description: "고객 ID순으로 잠가 데드락 위험을 줄입니다.",
    diagram: AssignmentDiagram,
  },
  {
    title: "JWT 인증부터 고객 접근 제어까지",
    category: "인증·인가",
    technical: "JWT · HttpOnly Cookie · Spring Security",
    description: "토큰과 계정 상태를 검증하고 담당 고객만 조회합니다.",
    diagram: AccessDiagram,
  },
  {
    title: "두 번 감지해도 저장은 한 번",
    category: "자동 알림",
    technical: "스케줄러 · 이벤트 키 · DB UNIQUE",
    description: "수신자별로 같은 알림은 한 건만 저장합니다.",
    diagram: NotificationDiagram,
  },
];

function Workflow({ caption, variant, animate, children }) {
  const figure = useRef(null);

  useLayoutEffect(() => {
    const element = figure.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.out" },
      });
      const reset = animate(timeline, gsap.utils.selector(element));
      const observer = new IntersectionObserver(
        (entries) => {
          if (
            !entries.some(
              (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5,
            )
          )
            return;
          observer.disconnect();
          timeline.play(0);
        },
        { threshold: 0.5 },
      );
      observer.observe(element);
      return () => {
        observer.disconnect();
        reset?.();
      };
    });

    return () => media.revert();
  }, [animate]);

  return (
    <figure
      className={`crm-detail-diagram crm-diagram-${variant}`}
      ref={figure}
    >
      <figcaption>{caption}</figcaption>
      {children}
    </figure>
  );
}

function animateAssignment(timeline, select) {
  const [lock, check, commit, wait, recheck, conflict] =
    select(".crm-lock-phase");
  const signal = select(".crm-lock-signal");
  gsap.set([lock, check, commit, wait, recheck, conflict], {
    autoAlpha: 0,
    y: 6,
  });
  gsap.set(signal, { scaleX: 0 });

  timeline
    .to(signal, { scaleX: 1, duration: 1.95, ease: "none" }, 0.12)
    .to([lock, wait], { autoAlpha: 1, y: 0, duration: 0.26 }, 0.12)
    .to(check, { autoAlpha: 1, y: 0, duration: 0.28 }, 0.47)
    .to(commit, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.87)
    .to(recheck, { autoAlpha: 1, y: 0, duration: 0.28 }, 1.33)
    .to(conflict, { autoAlpha: 1, y: 0, duration: 0.32 }, 1.72);
}

function AssignmentDiagram() {
  return (
    <Workflow
      caption="동시에 들어온 배정 요청의 처리 순서"
      variant="assignment"
      animate={animateAssignment}
    >
      <div className="crm-lock-axis" aria-hidden="true">
        <span>동시 요청</span>
        <span>시간 흐름 →</span>
        <i className="crm-lock-signal" />
      </div>
      <ol className="crm-lock-lanes">
        <li className="crm-lock-lane">
          <strong className="crm-lane-label">요청 A</strong>
          <span className="crm-lock-phase">잠금 획득</span>
          <span className="crm-lock-phase">미배정 확인</span>
          <strong className="crm-lock-phase crm-lock-saved">
            <span>배정 저장</span>
            <small>잠금 해제</small>
          </strong>
        </li>
        <li className="crm-lock-lane">
          <strong className="crm-lane-label">요청 B</strong>
          <span className="crm-lock-phase crm-lock-wait">잠금 대기</span>
          <span className="crm-lock-phase">해제 후 상태 재확인</span>
          <strong className="crm-lock-phase crm-lock-conflict">
            <span>409 Conflict</span>
            <small>전체 롤백</small>
          </strong>
        </li>
      </ol>
    </Workflow>
  );
}

const crmAuthSteps = [
  {
    title: "로그인 · JWT 발급",
    detail: "로그인 성공 시 서버에서 액세스 토큰 발급",
  },
  {
    title: "HttpOnly 쿠키 저장",
    detail: "브라우저가 응답의 accessToken 쿠키 저장",
  },
  { title: "API 요청", detail: "브라우저가 요청에 accessToken 쿠키 포함" },
  {
    title: "JwtFilter 검증",
    detail: "JWT 서명·만료와 DB의 계정 상태·역할·인증 버전 확인",
  },
  {
    title: "고객 접근 권한 확인",
    detail: "상담사 역할과 현재 담당 고객 여부 확인",
  },
];

function animateStepFlow(timeline, select) {
  const steps = select(".crm-auth-step");
  const outcome = select(".crm-auth-outcome");
  gsap.set([...steps, ...outcome], { autoAlpha: 0, y: 6 });

  timeline
    .to(steps, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.17 }, 0.15)
    .to(outcome, { autoAlpha: 1, y: 0, duration: 0.28 }, 1.15);
}

function AccessDiagram() {
  return (
    <Workflow
      caption="로그인부터 담당 고객 조회까지"
      variant="access"
      animate={animateStepFlow}
    >
      <ol className="crm-auth-flow">
        {crmAuthSteps.map(({ title, detail }, index) => (
          <li className="crm-auth-step" key={title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{title}</strong>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <div className="crm-auth-outcome">
        <span>담당자 변경 후 같은 고객 조회</span>
        <strong>이전 상담사 A · 403</strong>
        <strong>현재 상담사 B · 조회 허용</strong>
      </div>
    </Workflow>
  );
}

function animateNotifications(timeline, select) {
  const [first, next] = select(".crm-event-run");
  const [count] = select(".crm-event-count");
  const saved = () => {
    count.textContent = "1";
  };
  count.textContent = "0";
  gsap.set([first, next], { autoAlpha: 0, y: 7 });

  timeline
    .to(first, { autoAlpha: 1, y: 0, duration: 0.42 }, 0.32)
    .call(saved, [], 0.74)
    .fromTo(
      count,
      { yPercent: 15, opacity: 0.72 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.28,
        immediateRender: false,
      },
      0.74,
    )
    .to(next, { autoAlpha: 1, y: 0, duration: 0.42 }, 1.34);
  return saved;
}

function NotificationDiagram() {
  return (
    <Workflow
      caption="같은 이벤트 키로 두 번 실행한 결과"
      variant="notification"
      animate={animateNotifications}
    >
      <div className="crm-event-ledger">
        <div className="crm-event-history">
          <dl className="crm-key-breakdown">
            {notificationKeyParts.map(([label, value]) => (
              <div key={value}>
                <dt>{label}</dt>
                <dd>
                  <code>{value}</code>
                </dd>
              </div>
            ))}
          </dl>
          <ol className="crm-event-runs">
            <li className="crm-event-run">
              <span>첫 실행</span>
              <code>{eventKey}</code>
              <strong>저장</strong>
            </li>
            <li className="crm-event-run">
              <span>다음 실행</span>
              <code>{eventKey}</code>
              <strong>중복 차단</strong>
            </li>
          </ol>
        </div>
        <div className="crm-event-total">
          <span>최종 알림</span>
          <strong aria-label="1건">
            <b className="crm-event-count" aria-hidden="true">
              1
            </b>
            <small aria-hidden="true">건</small>
          </strong>
        </div>
      </div>
    </Workflow>
  );
}

const zipbobImplementationCases = [
  {
    title: "만료된 토큰을 갱신해 로그인 유지",
    category: "로그인·세션 관리",
    technical: "Access Token · Refresh Token · 자동 재요청",
    description:
      "Access Token이 만료되면 유효한 Refresh Token으로 자동 갱신합니다.",
    steps: [
      { title: "로그인", detail: "Access Token과 Refresh Token 발급" },
      {
        title: "저장된 세션 복원",
        detail: "앱을 다시 열면 저장된 토큰으로 회원 정보 조회",
      },
      {
        title: "토큰 갱신",
        detail:
          "Access Token 만료로 401이 오면 유효한 Refresh Token으로 두 토큰 교체",
      },
      {
        title: "API 재요청",
        detail: "새 Access Token으로 실패한 요청을 한 번 다시 시도",
      },
    ],
    outcome:
      "Refresh Token이 만료되면 재로그인이 필요합니다. 로그아웃 시 기기의 두 토큰을 삭제하고 서버에 Refresh Token 폐기를 요청합니다.",
  },
  {
    title: "메뉴 이미지 교체와 파일 정리",
    category: "관리자 이미지 업로드",
    technical: "MultipartFile · PNG 변환 · 트랜잭션",
    description: "이미지 파일과 DB의 메뉴 이미지 정보를 함께 관리합니다.",
    steps: [
      {
        title: "이미지 접수",
        detail: "관리자가 메뉴 등록·수정 화면에서 이미지 첨부",
      },
      {
        title: "PNG 변환",
        detail: "이미지를 검증·변환하고 새 파일명으로 저장",
      },
      {
        title: "DB 반영",
        detail: "메뉴에 새 이미지를 연결하고 교체 시 이전 이미지 정보 비활성화",
      },
      {
        title: "파일 정리",
        detail: "커밋 후 교체된 파일 정리 · 롤백 시 새 파일 삭제",
      },
    ],
    outcome: "DB 롤백 시 기존 이미지 파일을 유지합니다.",
  },
  {
    title: "기능 검증부터 CI까지 자동화",
    category: "단위·통합 테스트",
    technical: "JUnit · PostgreSQL · GitHub Actions",
    description: "PR에서 빌드와 PostgreSQL 통합 테스트를 자동 실행합니다.",
    steps: [
      {
        title: "기능 단위 테스트",
        detail: "토큰 갱신·폐기와 즐겨찾기 로직 검증",
      },
      {
        title: "DB 준비",
        detail: "CI용 PostgreSQL 컨테이너를 띄우고 스키마 적용",
      },
      {
        title: "통합 테스트",
        detail: "동시 토큰 갱신과 메뉴 이미지 교체·롤백 검증",
      },
      {
        title: "CI 결과 확인",
        detail: "GitHub Actions에서 빌드·테스트를 실행하고 보고서 보관",
      },
    ],
    outcome: "PR과 main·dev 브랜치 푸시에서 같은 검증 절차를 실행합니다.",
  },
];

function ZipbobImplementationDiagram({ caption, steps, outcome }) {
  return (
    <Workflow caption={caption} variant="zipbob" animate={animateStepFlow}>
      <ol className="crm-auth-flow zipbob-detail-flow">
        {steps.map(({ title, detail }, index) => (
          <li className="crm-auth-step" key={title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{title}</strong>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <div className="crm-auth-outcome">{outcome}</div>
    </Workflow>
  );
}

const shortsDetailWave = Array.from({ length: 166 }, (_, index) => {
  const envelope = 0.25 + 0.75 * Math.abs(Math.sin(index * 0.112 + 0.9));
  const modulation = 0.19 + 0.81 * Math.abs(Math.sin(index * 2.411));
  const height = 2 + 36 * envelope * modulation;
  return `M${index * 5 + 2} ${22 - height / 2}v${height}`;
}).join(" ");

function ShortsDetailStill({ name }) {
  const sky = `shorts-detail-sky-${name}`;
  const lake = `shorts-detail-lake-${name}`;
  const sun = `shorts-detail-sun-${name}`;

  return (
    <svg
      className="shorts-detail-still"
      viewBox="0 0 224 126"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor="#171427" />
          <stop offset="1" stopColor="#574367" />
        </linearGradient>
        <linearGradient id={lake} x2="0" y2="1">
          <stop stopColor="#745583" />
          <stop offset="1" stopColor="#1d182d" />
        </linearGradient>
        <radialGradient id={sun}>
          <stop stopColor="#ffe1ce" />
          <stop offset="1" stopColor="#c5a3ce" />
        </radialGradient>
      </defs>
      <path fill={`url(#${sky})`} d="M0 0h224v126H0z" />
      <circle cx="145" cy="42" r="28" fill={`url(#${sun})`} />
      <path
        d="M0 79 48 41 71 56 97 53 121 72 158 54 180 49 224 70v56H0Z"
        fill="#3d3253"
      />
      <path
        d="M0 84 46 63 73 74 111 80 154 63 177 70 224 56v70H0Z"
        fill="#2b233d"
      />
      <path d="M0 90h224v36H0z" fill={`url(#${lake})`} />
      <path
        d="M105 93h81m-55 6h35m-53 4h76m-45 8h32m-53 6h38m-100-18h29m-52 16h38m117 7h23"
        fill="none"
        stroke="#ba9ab9"
        strokeOpacity=".45"
      />
      <path d="M0 102q36 13 62 24H0zm224-5q-30 13-55 29h55z" fill="#231c34" />
    </svg>
  );
}

function animateShortsTracks(timeline, select) {
  timeline.from(select(".shorts-detail-wave"), {
    clipPath: "inset(0 100% 0 0)",
    duration: 0.6,
  });
}

function animateShortsCut(timeline, select) {
  timeline.from(select(".shorts-detail-selection, .shorts-detail-chosen"), {
    opacity: 0.28,
    duration: 0.55,
  });
}

function animateShortsExport(timeline, select) {
  timeline.from(select(".shorts-detail-file, .shorts-detail-subtitle"), {
    opacity: 0.25,
    duration: 0.35,
    stagger: 0.12,
  });
}

function ShortsTracksDiagram() {
  return (
    <Workflow
      caption="원본 영상, 음성, 대표 프레임을 트랙별로 표시"
      variant="shorts-tracks"
      animate={animateShortsTracks}
    >
      <div className="shorts-detail-track">
        <div>
          <strong>원본 영상</strong>
          <small className="shorts-detail-mono">VIDEO</small>
        </div>
        <div className="shorts-detail-source">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m10 9 5 3-5 3z" />
          </svg>
          <code className="shorts-detail-mono">sample.mp4</code>
          <span>예시 원본</span>
        </div>
        <em>메타데이터 조회</em>
      </div>
      <div className="shorts-detail-track">
        <div>
          <strong>음성</strong>
          <small className="shorts-detail-mono">AUDIO</small>
        </div>
        <svg
          className="shorts-detail-wave"
          viewBox="0 0 830 44"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={shortsDetailWave} />
        </svg>
        <em>자막 추출에 사용</em>
      </div>
      <div className="shorts-detail-track">
        <div>
          <strong>대표 프레임</strong>
          <small className="shorts-detail-mono">FRAME</small>
        </div>
        <div className="shorts-detail-frame">
          <ShortsDetailStill name="frame" />
          <span>원본에서 한 장 캡처</span>
        </div>
        <em>썸네일에 사용</em>
      </div>
    </Workflow>
  );
}

const shortsDetailTicks = [
  "00:00",
  "00:10",
  "00:20",
  "00:30",
  "00:40",
  "00:50",
  "01:00",
];

function ShortsCutDiagram() {
  return (
    <Workflow
      caption="예시 영상에서 20초부터 35초까지 연속 자막 두 구간 선택"
      variant="shorts-cut"
      animate={animateShortsCut}
    >
      <div className="shorts-detail-axis" aria-hidden="true">
        <div className="shorts-detail-ticks shorts-detail-mono">
          {shortsDetailTicks.map((time, index) => (
            <span key={time} style={{ "--tick": `${(index * 100) / 6}%` }}>
              {time}
            </span>
          ))}
        </div>
        <div className="shorts-detail-selection">
          <span className="shorts-detail-mono">00:20–00:35</span>
        </div>
        <div className="shorts-detail-cues">
          {Array.from({ length: 8 }, (_, index) => (
            <span
              key={index}
              className={
                index === 3 || index === 4 ? "shorts-detail-chosen" : undefined
              }
            >
              자막 0{index + 1}
            </span>
          ))}
        </div>
      </div>
      <div className="shorts-detail-time-meta">
        <span>예시 원본 1분 · 자막 04–05 선택</span>
        <strong>선택 구간 15초</strong>
      </div>
    </Workflow>
  );
}

function ShortsExportDiagram() {
  return (
    <Workflow
      caption="MP4 영상과 JPG 썸네일 출력 및 결과 화면 예시"
      variant="shorts-export"
      animate={animateShortsExport}
    >
      <div className="shorts-detail-exports">
        <div className="shorts-detail-files">
          <span>다운로드 파일</span>
          <dl>
            <div className="shorts-detail-file">
              <dt className="shorts-detail-mono">MP4</dt>
              <dd>자막을 입힌 쇼츠 영상</dd>
            </div>
            <div className="shorts-detail-file">
              <dt className="shorts-detail-mono">JPG</dt>
              <dd>문구를 넣은 썸네일</dd>
            </div>
          </dl>
        </div>
        <div>
          <div className="shorts-detail-screen">
            <ShortsDetailStill name="export" />
            <span className="shorts-detail-subtitle">
              오늘의 마지막 장면을 담았습니다.
            </span>
          </div>
          <div className="shorts-detail-preview-meta">
            <span>결과 화면 예시</span>
            <span className="shorts-detail-mono">00:03 / 00:15</span>
          </div>
        </div>
      </div>
    </Workflow>
  );
}

const shortsflowImplementationCases = [
  {
    category: "영상 전처리",
    title: "원본에서 음성과 프레임을 꺼냅니다.",
    technical: "FastAPI · FFprobe · FFmpeg",
    description:
      "업로드한 영상의 정보를 읽고 음성과 썸네일용 프레임을 추출합니다.",
    diagram: ShortsTracksDiagram,
  },
  {
    category: "자막 분석 · 구간 선택",
    title: "자막 타임코드로 컷을 정합니다.",
    technical: "Whisper · Mock / GPT",
    description: "타임스탬프가 붙은 자막에서 연속된 구간 하나를 고릅니다.",
    diagram: ShortsCutDiagram,
  },
  {
    category: "영상 렌더링",
    title: "선택한 구간을 쇼츠로 내보냅니다.",
    technical: "FFmpeg · MP4 · JPG",
    description: "원본 음성을 살리고, 자른 영상 기준으로 자막 시간을 맞춥니다.",
    diagram: ShortsExportDiagram,
  },
];

function ProjectImplementation({ projectId, cases }) {
  return (
    <div className="crm-detail-section" id={`${projectId}-implementation`}>
      <h5>
        <small>02</small>구현 상세
      </h5>
      <ol className="crm-detail-list">
        {cases.map(
          (
            {
              title,
              category,
              technical,
              description,
              diagram: Diagram,
              steps,
              outcome,
            },
            index,
          ) => (
            <li className="crm-detail-case" key={category}>
              <div className="crm-detail-copy">
                <div className="crm-detail-title">
                  <span>
                    <b aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </b>
                    {category}
                  </span>
                  <h6>{title}</h6>
                </div>
                <div className="crm-heading-note">
                  <span>{technical}</span>
                  <p className="crm-detail-summary">{description}</p>
                </div>
              </div>
              {Diagram ? (
                <Diagram />
              ) : (
                <ZipbobImplementationDiagram
                  caption={title}
                  steps={steps}
                  outcome={outcome}
                />
              )}
            </li>
          ),
        )}
      </ol>
    </div>
  );
}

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
      {p.id === "shortsflow" ? (
        <ProjectImplementation
          projectId={p.id}
          cases={shortsflowImplementationCases}
        />
      ) : p.id === "crm" ? (
        <ProjectImplementation
          projectId={p.id}
          cases={crmImplementationCases}
        />
      ) : p.id === "zipbob" ? (
        <ProjectImplementation
          projectId={p.id}
          cases={zipbobImplementationCases}
        />
      ) : (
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
      )}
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
      <style>{crmImplementationStyles}</style>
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
