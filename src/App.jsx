import { useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Intro from "./components/Intro.jsx";
import Axes from "./components/Axes.jsx";
import Playground from "./components/Playground.jsx";
import Examples from "./components/Examples.jsx";
import Footer from "./components/Footer.jsx";

export const SECTIONS = [
  { id: "main", label: "Main" },
  { id: "axes", label: "Axes" },
  { id: "playground", label: "Playground" },
  { id: "examples", label: "Examples" },
];

export default function App() {
  const [active, setActive] = useState("main");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav sections={SECTIONS} active={active} />
      <main>
        <Hero />
        <Intro />
        <Axes />
        <Playground />
        <Examples />
      </main>
      <Footer />
    </>
  );
}
