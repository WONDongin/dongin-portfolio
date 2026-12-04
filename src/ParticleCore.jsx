import React, { useEffect, useRef } from "react";

export const TECHNOLOGIES = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "JPA",
  "QueryDSL",
  "MySQL",
  "PostgreSQL",
  "AWS",
  "Jenkins",
  "GitHub Actions",
  "JavaScript",
  "React",
  "TypeScript",
  "Next.js",
  "JSP",
  "Flutter",
  "Dart",
  "Git",
  "Jira",
  "IntelliJ IDEA",
  "VS Code",
  "DBeaver",
];
// 한 궤도에 배치할 기술 그룹
const GROUPS = [
  ["Java", "Spring Boot", "Spring Security", "JPA", "QueryDSL"],
  ["MySQL", "PostgreSQL", "AWS", "Jenkins", "GitHub Actions"],
  ["JavaScript", "React", "TypeScript", "Next.js", "JSP"],
  ["Flutter", "Dart", "Git", "Jira"],
  ["IntelliJ IDEA", "VS Code", "DBeaver"],
];
// 그룹별 궤도 기울기·반경·회전 속도
const ORBITS = GROUPS.map((names, i) => ({
  names,
  tilt: [0.25, -0.43, 0.79, -1.05, 1.5][i],
  flatten: [0.34, 0.42, 0.48, 0.39, 0.32][i],
  radius: [1.15, 1.24, 1.12, 1.18, 1.26][i],
  speed: [0.19, -0.145, 0.12, -0.17, 0.095][i],
}));
// 캔버스에 파티클 구체와 기술 궤도 표시
export default function ParticleCore() {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    let width = 0,
      height = 0,
      frame = 0,
      visible = true,
      disposed = false,
      last = 0,
      clock = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)"),
      pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    // 작은 화면에서는 구체 입자 수 줄임
    const count = innerWidth < 700 ? 1500 : 3600;
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count,
        theta = i * 2.399963229728653,
        r = Math.sqrt(1 - y * y);
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        phase: i * 0.083,
        band: i % 3,
      };
    });
    // 캔버스 크기와 픽셀 배율 갱신
    function resize() {
      const box = el.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(clock);
    }
    // 포인터 위치를 반영해 파티클과 기술 라벨 그리기
    function draw(ms) {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;
      const t = ms * 0.00016,
        angle = t + pointer.x * 0.18,
        tilt = 0.24 + pointer.y * 0.12,
        ca = Math.cos(angle),
        sa = Math.sin(angle),
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const compact = width < 700,
        radius = Math.min(width * (compact ? 0.29 : 0.32), height * 0.34),
        cx = width * 0.5,
        cy = height * 0.5;
      ctx.globalCompositeOperation = "lighter";
      for (const p of points) {
        const wave =
            1 +
            0.115 * Math.sin(p.y * 5 + t * 3) +
            0.065 * Math.cos(p.phase + t * 2),
          px = (p.x * ca - p.z * sa) * wave,
          pz = (p.x * sa + p.z * ca) * wave;
        const py = p.y * ct - pz * st,
          z = p.y * st + pz * ct,
          perspective = 3.4 / (3.4 - z),
          x = cx + px * radius * perspective,
          y = cy + py * radius * perspective;
        const ridge = Math.pow(
            Math.max(0, Math.sin(p.y * 7 + Math.atan2(p.x, p.z) * 2 + t * 2)),
            8,
          ),
          front = (z + 1.5) / 2.5,
          alpha = Math.min(0.7, 0.08 + front * 0.24 + ridge * 0.3),
          size = (0.4 + front * 0.48 + ridge * 0.55) * perspective;
        ctx.fillStyle =
          p.band === 0
            ? `rgba(139,102,255,${alpha})`
            : p.band === 1
              ? `rgba(184,156,255,${alpha})`
              : `rgba(88,125,255,${alpha * 0.8})`;
        ctx.fillRect(x, y, size, size);
      }
      // 궤도 각도를 화면 좌표와 깊이로 변환
      function project(orbit, a) {
        const rx = Math.cos(a) * orbit.radius,
          ry = Math.sin(a) * orbit.flatten * orbit.radius,
          spin = orbit.tilt + pointer.x * 0.05;
        return {
          x: cx + (rx * Math.cos(spin) - ry * Math.sin(spin)) * radius,
          y: cy + (rx * Math.sin(spin) + ry * Math.cos(spin)) * radius,
          z: Math.sin(a),
        };
      }
      const stars = [];
      ORBITS.forEach((orbit, band) => {
        for (let j = 0; j < 260; j++) {
          const p = project(orbit, (j / 260) * Math.PI * 2);
          ctx.fillStyle = `rgba(181,155,255,${0.18 + (p.z + 1) * 0.14})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 0.6 + (p.z + 1) * 0.15, 0, Math.PI * 2);
          ctx.fill();
        }
        orbit.names.forEach((name, i) => {
          const phase =
            (i / orbit.names.length) * Math.PI * 2 +
            band * 0.87 +
            (i % 2) * 0.23;
          stars.push({
            ...project(orbit, phase + ms * 0.0001 * orbit.speed),
            name,
            index: TECHNOLOGIES.indexOf(name),
            phase,
          });
        });
      });
      // Draw back-to-front; labels stay upright while the stars orbit.
      const labels = [];
      stars
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const depth = (p.z + 1) / 2,
            alpha = 0.45 + depth * 0.55,
            core = (compact ? 1.5 : 2.1) + depth * (compact ? 1.1 : 1.7),
            halo = core * 5;
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, halo);
          glow.addColorStop(0, `rgba(255,255,255,${alpha * 0.8})`);
          glow.addColorStop(0.2, `rgba(244,240,255,${alpha * 0.4})`);
          glow.addColorStop(0.5, `rgba(204,187,255,${alpha * 0.13})`);
          glow.addColorStop(1, "rgba(200,180,255,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(p.x - halo, p.y - halo, halo * 2, halo * 2);
          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, core, 0, Math.PI * 2);
          ctx.fill();
          // A tiny soft cross is reserved for the brightest foreground stars.
          if (depth > 0.75) {
            ctx.strokeStyle = `rgba(246,241,255,${alpha * 0.35})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(p.x - core * 2.6, p.y);
            ctx.lineTo(p.x + core * 2.6, p.y);
            ctx.moveTo(p.x, p.y - core * 2.6);
            ctx.lineTo(p.x, p.y + core * 2.6);
            ctx.stroke();
          }
          if (compact && p.index >= 14) return;
          const font = (compact ? 10 : 12) + depth * (compact ? 1 : 2);
          ctx.font = `${p.index < 5 ? 400 : 300} ${font}px "S-Core Dream", sans-serif`;
          const tw = ctx.measureText(p.name).width,
            gap = core + 9;
          // 겹치지 않는 기술 라벨 위치 탐색
          const candidates = [
            { x: p.x + gap, y: p.y - font * 0.65 },
            { x: p.x - tw - gap, y: p.y - font * 0.65 },
            { x: p.x - tw / 2, y: p.y - font - 12 },
            { x: p.x - tw / 2, y: p.y + 10 },
          ];
          let box;
          for (const candidate of candidates) {
            const b = {
              x: Math.max(8, Math.min(width - tw - 8, candidate.x)),
              y: Math.max(8, Math.min(height - font - 8, candidate.y)),
              w: tw,
              h: font + 5,
            };
            if (
              !labels.some(
                (o) =>
                  b.x < o.x + o.w + 9 &&
                  b.x + b.w + 9 > o.x &&
                  b.y < o.y + o.h + 6 &&
                  b.y + b.h + 6 > o.y,
              )
            ) {
              box = b;
              break;
            }
          }
          if (!box) return;
          labels.push(box);
          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = `rgba(248,247,255,${0.6 + depth * 0.4})`;
          ctx.textBaseline = "top";
          ctx.shadowColor = "#070709";
          ctx.shadowBlur = 5;
          ctx.fillText(p.name, box.x, box.y);
          ctx.shadowBlur = 0;
          ctx.globalCompositeOperation = "lighter";
        });
      ctx.globalCompositeOperation = "source-over";
    }
    // 캔버스가 보이고 문서가 활성 상태일 때만 그리기
    function tick(ms) {
      if (disposed) return;
      if (visible && !document.hidden) {
        if (last && ms - last < 100) clock += ms - last;
        draw(clock);
      }
      last = ms;
      frame = requestAnimationFrame(tick);
    }
    function move(e) {
      pointer.tx = (e.clientX / innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / innerHeight - 0.5) * 2;
    }
    // 모션 감소 설정에 따라 연속 재생 제어
    function setup() {
      cancelAnimationFrame(frame);
      last = 0;
      draw(clock);
      if (!motion.matches) frame = requestAnimationFrame(tick);
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(el);
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
      },
      { rootMargin: "100px" },
    );
    observer.observe(el);
    document.fonts.ready.then(() => {
      if (!disposed) draw(clock);
    });
    window.addEventListener("pointermove", move, { passive: true });
    motion.addEventListener("change", setup);
    resize();
    setup();
    // 캔버스 프레임·감시자·이벤트 해제
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      motion.removeEventListener("change", setup);
    };
  }, []);
  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className="particle-canvas" />
      <ul className="sr-only" aria-label="사용 기술">
        {TECHNOLOGIES.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  );
}
