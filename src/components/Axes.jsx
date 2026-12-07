import { useState } from "react";
import { AXES, DEFAULTS, toFVS } from "../data/axes.js";

export default function Axes() {
  const [open, setOpen] = useState(null);

  return (
    <section id="axes" className="axes">
      <div className="section-head">
        <h2>Axes</h2>
        <p>
          Roboto Flex에는 13개의 축이 있어요. 그중 자주 쓰는 6개를 골랐어요. 줄에 마우스를
          올리거나 눌러 보세요.
        </p>
      </div>
      <ul className="axes-list">
        {AXES.map((a) => {
          const isOpen = open === a.tag;
          const fvs = toFVS({ ...DEFAULTS, wght: 300, [a.tag]: isOpen ? a.max : a.min, ...(a.tag === "slnt" && { slnt: isOpen ? a.min : 0 }) });
          return (
            <li key={a.tag}>
              <button
                className={`axis-row ${isOpen ? "is-open" : ""}`}
                onMouseEnter={() => setOpen(a.tag)}
                onMouseLeave={() => setOpen(null)}
                onFocus={() => setOpen(a.tag)}
                onBlur={() => setOpen(null)}
                onClick={() => setOpen(isOpen ? null : a.tag)}
                aria-expanded={isOpen}
              >
                <span className="axis-tag">{a.tag}</span>
                <span className="axis-name" style={{ fontVariationSettings: fvs }}>
                  {a.name}
                </span>
                <span className="axis-meta">
                  <strong>{a.ko}</strong>
                  <span>{a.desc}</span>
                  <code>
                    {a.min} – {a.max}
                  </code>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
