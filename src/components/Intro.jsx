import useInView from "../hooks/useInView.js";

export default function Intro() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section className={`intro ${inView ? "is-visible" : ""}`} ref={ref}>
      <p>
        하나의 폰트 파일 안에 <span className="ax ax-wght">굵기</span>,{" "}
        <span className="ax ax-wdth">너비</span>, <span className="ax ax-slnt">기울기</span>가
        연속적인 축으로 담겨 있습니다. 가변 폰트는{" "}
        <span className="ax ax-opsz">숫자 하나로</span> 원하는 스타일을 만들고,{" "}
        <span className="ax ax-grad">화면과 맥락에 맞춰</span> 자연스럽게 변합니다.
      </p>
    </section>
  );
}
