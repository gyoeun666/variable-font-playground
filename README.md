# Axis — Variable Font Playground

🔗 https://gyoeun666.github.io/variable-font-playground/

가변 폰트(Variable Font)의 축을 직접 움직여 보는 인터랙티브 웹페이지입니다.

## 실행

```bash
npm install
npm run dev
```

## 사용 폰트 (모두 SIL Open Font License 1.1, 상업적 사용 무료)

| 폰트 | 용도 | 축 | 패키지 |
|---|---|---|---|
| [Roboto Flex](https://github.com/googlefonts/roboto-flex) | 영문·숫자 | wght, wdth, slnt, GRAD, opsz, XTRA 외 | `@fontsource-variable/roboto-flex` |
| [Pretendard](https://github.com/orioncactus/pretendard) | 한글 | wght | `pretendard` |

## 구성

- **Main** — 커서 근처 글자가 굵고 넓어지는 히어로
- **Axes** — 6개 축 설명과 호버 애니메이션
- **Playground** — 텍스트 입력, 축 슬라이더, 프리셋, 랜덤, CSS 코드 복사
- **Examples** — 메신저 가독성 조절, 다크 모드 그레이드 보정, 광학 크기 비교
- 라이트/다크 테마, 반응형, `prefers-reduced-motion` 대응
