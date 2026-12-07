export default function Slider({ label, tag, value, min, max, step = 1, onChange, unit = "" }) {
  const pct = ((value - min) / (max - min)) * 100;
  const id = `slider-${tag || label}`;
  return (
    <div className="slider">
      <label htmlFor={id}>
        <span>
          {label}
          {tag && <code>{tag}</code>}
        </span>
        <output htmlFor={id}>
          {Math.round(value * 10) / 10}
          {unit}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--pct": `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
