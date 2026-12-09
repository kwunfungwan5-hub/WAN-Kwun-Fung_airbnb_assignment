---
kind: component
component: LeftRight
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=2495-3257
facts_complete: true
open_questions: 0
---

# LeftRight (Navigation Arrows) — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 2495:3257 Left and Right 구현
- 새로운 독립 컴포넌트 (간단한 좌우 네비게이션)
- PageButton과 유사하지만 페이지 번호 없음

## 2. 컴포넌트의 역할

간단한 좌우 네비게이션 컨트롤. 이전/다음 버튼만 제공.

## 3. Figma 구조

```
LeftRight (112×40)
├── Container: white bg, border #D3D3D3, rounded 32px, padding 8px 16px, gap 32px, drop shadow
├── Left button: 32×32, bg #D5DFDD, rounded 16px
│   └── Chevron icon: white stroke (#FAF9F6)
└── Right button: 32×32, bg white, rounded 16px
    └── Chevron icon: gradient stroke (#263C42→#1C3035)
```

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Container border | #D3D3D3 | var(--color-border) |
| Left button bg | #D5DFDD | var(--color-surface-raised) |
| Left icon stroke | #FAF9F6 | var(--color-neutral-01) |
| Right icon gradient | #263C42→#1C3035 | var(--color-primary-02)→var(--color-shade-02) |

## 5. 공개 API

| prop | type | default | description |
|---|---|---|---|
| onLeftClick | () => void | — | Left button click handler |
| onRightClick | () => void | — | Right button click handler |
| leftDisabled | boolean | false | Disable left button |
| rightDisabled | boolean | false | Disable right button |
| className | string | — | 추가 CSS 클래스 |

## 6. 파일

| File | Change |
|---|---|
| src/components/LeftRight/LeftRight.tsx | New component |
| src/components/LeftRight/LeftRight.css | New styles |
| src/components/LeftRight/LeftRight.stories.tsx | New stories |
| src/components/LeftRight/index.ts | Barrel export |
| src/components/LeftRight/assets/* | Download SVG assets |

## 7. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Container size | 112×40 |
| Left button | 32×32, #D5DFDD bg, white icon |
| Right button | 32×32, white bg, gradient icon |
| Gap between buttons | 32px |
| Border radius | 32px container, 16px buttons |
