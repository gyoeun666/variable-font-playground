import { useState } from "react";
import Slider from "./Slider.jsx";
import { AXES, DEFAULTS, PRESETS, toFVS } from "../data/axes.js";

const SAMPLE = "Variable 가변 폰트 2026";

export default function Playground() {
  const [text, setText] = useState(SAMPLE);
  const [values, setValues] = useState(DEFAULTS);
  const [size, setSize] = useState(120);
  const [copied, setCopied] = useState(false);

  const setAxis = (tag) => (v) => setValues((prev) => ({ ...prev, [tag]: v }));

  const randomize = () =>
    setValues(
      Object.fromEntries(
        AXES.map((a) => {
          const v = a.min + Math.random() * (a.max - a.min);
          return [a.tag, Math.round(v / a.step) * a.step];
        })
      )
    );

  const fvs = toFVS(values);
  const css = `font-family: "Roboto Flex", "Pretendard Variable", sans-serif;
font-size: ${size}px;
font-variation-settings: ${fvs};`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const activePreset = PRESETS.find((p) =>
    AXES.every((a) => p.values[a.tag] === values[a.tag])
  )?.label;

  return (
    <section id="playground" className="playground">
      <div className="section-head">
        <h2>Playground</h2>
        <p>
          글자를 직접 입력하고 축을 움직여 보세요. 영문과 숫자는 Roboto Flex의 6개 축이 모두
          적용되고, 한글은 Pretendard의 <b>Weight</b> 축을 따라가요.
        </p>
      </div>

      <div className="pg-presets" role="group" aria-label="프리셋">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            className={activePreset === p.label ? "is-active" : ""}
            onClick={() => setValues(p.values)}
          >
            {p.label}
          </button>
        ))}
        <button className="ghost" onClick={randomize}>
          Random
        </button>
      </div>

      <div className="pg-stage">
        <textarea
          className="pg-preview"
          value={text}
          rows={2}
          spellCheck={false}
          onChange={(e) => setText(e.target.value)}
          aria-label="미리보기 텍스트"
          style={{
            fontVariationSettings: fvs,
            fontWeight: values.wght,
            fontSize: `clamp(28px, ${(size / 1440) * 100}vw, ${size}px)`,
          }}
        />
      </div>

      <div className="pg-controls">
        <div className="pg-sliders">
          {AXES.map((a) => (
            <Slider
              key={a.tag}
              label={a.name}
              tag={a.tag}
              min={a.min}
              max={a.max}
              step={a.step}
              value={values[a.tag]}
              onChange={setAxis(a.tag)}
            />
          ))}
          <Slider label="Size" min={24} max={240} value={size} onChange={setSize} unit="px" />
        </div>

        <div className="pg-code">
          <div className="pg-code-head">
            <span>CSS</span>
            <button onClick={copy}>{copied ? "복사됨" : "복사"}</button>
          </div>
          <pre>
            <code>{css}</code>
          </pre>
          <button className="ghost reset" onClick={() => { setValues(DEFAULTS); setSize(120); setText(SAMPLE); }}>
            초기화
          </button>
        </div>
      </div>
    </section>
  );
}
