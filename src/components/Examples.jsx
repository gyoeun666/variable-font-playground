import { useState } from "react";
import Slider from "./Slider.jsx";

const MESSAGES = [
  { from: "them", text: "오늘 회의 몇 시였죠?" },
  { from: "me", text: "3시요! 자료는 미리 공유할게요." },
  { from: "them", text: "글씨가 작으면 아래 슬라이더로 키워 보세요." },
  { from: "me", text: "Weight도 같이 바꿀 수 있어요." },
];

const GRADE_TEXT =
  "Light text on a dark screen looks heavier. Grade evens it out without moving a single line break.";

export default function Examples() {
  const [size, setSize] = useState(16);
  const [weight, setWeight] = useState(450);
  const [gradeFix, setGradeFix] = useState(true);

  return (
    <section id="examples" className="examples">
      <div className="section-head">
        <h2>Examples</h2>
        <p>가변 폰트가 실제 화면에서 어떻게 쓰이는지 살펴보세요.</p>
      </div>

      <div className="ex-grid">
        <article className="ex-card">
          <header>
            <h3>읽기 편한 메신저</h3>
            <p>사용자가 고른 크기와 굵기를 폰트 파일 하나로 매끄럽게 반영해요.</p>
          </header>
          <div className="chat">
            {MESSAGES.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`} style={{ fontSize: size, fontWeight: weight }}>
                {m.text}
              </div>
            ))}
          </div>
          <Slider label="글자 크기" min={13} max={24} step={0.5} value={size} onChange={setSize} unit="px" />
          <Slider label="글자 굵기" min={200} max={900} step={10} value={weight} onChange={setWeight} />
        </article>

        <article className="ex-card">
          <header>
            <h3>다크 모드 그레이드 보정</h3>
            <p>어두운 배경의 밝은 글자는 더 굵어 보여요. GRAD 축으로 줄바꿈 변화 없이 무게만 맞춰요.</p>
          </header>
          <div className="phones">
            <div className="phone light">
              <p>{GRADE_TEXT}</p>
            </div>
            <div className="phone dark">
              <p style={{ fontVariationSettings: `"GRAD" ${gradeFix ? -60 : 0}` }}>{GRADE_TEXT}</p>
            </div>
          </div>
          <label className="switch">
            <input type="checkbox" checked={gradeFix} onChange={(e) => setGradeFix(e.target.checked)} />
            <span />
            그레이드 보정 {gradeFix ? "켜짐 (GRAD −60)" : "꺼짐"}
          </label>
        </article>

        <article className="ex-card wide">
          <header>
            <h3>광학 크기</h3>
            <p>같은 크기라도 opsz 값에 따라 획 대비와 자간이 달라져요. 작은 글씨에 맞춘 형태는 더 튼튼하고 넉넉해요.</p>
          </header>
          <div className="opsz-compare">
            <div>
              <code>opsz 8</code>
              <p style={{ fontVariationSettings: '"opsz" 8' }}>Hamburgefonstiv</p>
            </div>
            <div>
              <code>opsz 144</code>
              <p style={{ fontVariationSettings: '"opsz" 144' }}>Hamburgefonstiv</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
