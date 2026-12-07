import { useRef, useState } from "react";

const WORD = "Variable";
const SUB = "하나의 폰트, 무한한 스타일";

export default function Hero() {
  const letters = useRef([]);
  const [tracking, setTracking] = useState(false);
  const frame = useRef(0);

  const onMove = (e) => {
    const { clientX: x, clientY: y } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const reach = Math.max(window.innerWidth * 0.35, 220);
      letters.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
        const t = Math.max(0, 1 - d / reach);
        const wght = Math.round(100 + 900 * t);
        const wdth = Math.round(40 + 80 * t);
        el.style.fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}, "opsz" 144`;
      });
    });
    if (!tracking) setTracking(true);
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    letters.current.forEach((el) => el && (el.style.fontVariationSettings = ""));
    setTracking(false);
  };

  return (
    <header
      id="main"
      className={`hero ${tracking ? "is-tracking" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <p className="hero-eyebrow">Roboto Flex · Pretendard Variable</p>
      <h1 className="hero-title" aria-label={WORD}>
        {[...WORD].map((ch, i) => (
          <span
            key={i}
            ref={(el) => (letters.current[i] = el)}
            className="hero-letter"
            style={{ "--i": i }}
            aria-hidden="true"
          >
            {ch}
          </span>
        ))}
      </h1>
      <p className="hero-sub" aria-label={SUB}>
        {[...SUB].map((ch, i) => (
          <span key={i} style={{ "--i": i }} aria-hidden="true">
            {ch === " " ? " " : ch}
          </span>
        ))}
      </p>
      <p className="hero-hint">
        <span className="hint-mouse">마우스를 움직여 보세요</span>
        <span className="hint-touch">화면을 손가락으로 쓸어 보세요</span>
      </p>
    </header>
  );
}
