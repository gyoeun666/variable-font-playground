// Roboto Flex 축 정보 (OFL-1.1)
export const AXES = [
  { tag: "wght", name: "Weight", ko: "굵기", min: 100, max: 1000, step: 1, def: 400,
    desc: "획의 두께. 가장 익숙한 축이에요." },
  { tag: "wdth", name: "Width", ko: "너비", min: 25, max: 151, step: 1, def: 100,
    desc: "글자 폭. 좁은 공간에 더 많은 글자를 담을 수 있어요." },
  { tag: "slnt", name: "Slant", ko: "기울기", min: -10, max: 0, step: 0.1, def: 0,
    desc: "글자를 기울여요. 별도의 이탤릭 파일이 필요 없어요." },
  { tag: "GRAD", name: "Grade", ko: "그레이드", min: -200, max: 150, step: 1, def: 0,
    desc: "글자 폭은 그대로 두고 획의 무게만 바꿔요. 줄바꿈이 바뀌지 않아요." },
  { tag: "opsz", name: "Optical Size", ko: "광학 크기", min: 8, max: 144, step: 1, def: 96,
    desc: "작은 글씨는 넉넉하게, 큰 글씨는 섬세하게 형태를 조정해요." },
  { tag: "XTRA", name: "Counter Width", ko: "속공간 너비", min: 323, max: 603, step: 1, def: 468,
    desc: "글자 속 빈 공간의 너비. 디자인 인상을 크게 바꾸는 파라메트릭 축이에요." },
];

export const DEFAULTS = Object.fromEntries(AXES.map((a) => [a.tag, a.def]));

export const PRESETS = [
  { label: "Regular", values: { ...DEFAULTS } },
  { label: "Thin Condensed", values: { ...DEFAULTS, wght: 100, wdth: 25, opsz: 144 } },
  { label: "Black Extended", values: { ...DEFAULTS, wght: 1000, wdth: 151, opsz: 144 } },
  { label: "Italic", values: { ...DEFAULTS, wght: 500, slnt: -10 } },
  { label: "Display", values: { ...DEFAULTS, wght: 800, wdth: 70, opsz: 144, XTRA: 560 } },
  { label: "Small Text", values: { ...DEFAULTS, opsz: 8, GRAD: 40 } },
];

export const toFVS = (values) =>
  AXES.map((a) => `"${a.tag}" ${Math.round(values[a.tag] * 10) / 10}`).join(", ");
