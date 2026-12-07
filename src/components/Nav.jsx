import { useState } from "react";

export default function Nav({ sections, active }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <nav className="nav">
      <a href="#main" className="nav-logo">
        Axis<span>Variable Font Playground</span>
      </a>
      <ul className="nav-links">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "is-active" : ""}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="테마 전환">
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
