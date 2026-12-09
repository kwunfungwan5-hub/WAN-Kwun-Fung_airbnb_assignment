---
kind: component
component: Callouts
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=424-10809
facts_complete: true
open_questions: 0
---

# Callouts — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 424:10809 Callouts 구현
- 새로운 독립 컴포넌트
- 예약 취소 알림 카드

## 2. 컴포넌트의 역할

예약 상태 알림 카드. 취소된 예약 정보를 표시:
- 썸네일 이미지
- 상태 텍스트 (Canceled - 빨간색)
- 숙소 이름
- 예약 코드

## 3. Figma 구조

```
Callouts (416×120)
├── Container: white bg, border #D5DFDD, rounded 24px, drop shadow, padding 8px
└── Inner layout: flex row, gap 16px
    ├── Image: 160×104, rounded 16px
    └── Content: flex column, gap 4px
        ├── Title: "Canceled" - 20px, #C13515 (danger)
        ├── Subtitle: "tiny house, tiny farm" - 16px, #213338
        └── Reservation code: "Reservation code: XMPQKAPZ6D" - 16px, #213338
```

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Container bg | #FFFFFF | var(--color-shade-01) |
| Container border | #D5DFDD | var(--color-neutral-03) |
| Title (Canceled) | #C13515 | var(--color-danger) |
| Subtitle/Code | #213338 | var(--color-shade-02) |

## 5. 텍스트 스타일

| 요소 | Font | Size | Weight | Line-height | Color |
|---|---|---|---|---|---|
| Title | Open Sans | 20px | Regular (400) | 24px | #C13515 |
| Subtitle | Open Sans | 16px | Regular (400) | 24px | #213338 |
| Code | Open Sans | 16px | Regular (400) | normal | #213338 |

## 6. 공개 API

| prop | type | default | description |
|---|---|---|---|
| image | string | required | Thumbnail image URL |
| status | string | required | Status text (e.g. "Canceled") |
| propertyName | string | required | Property name |
| reservationCode | string | required | Reservation code |
| className | string | — | 추가 CSS 클래스 |

## 7. 파일

| File | Change |
|---|---|
| src/components/Callouts/Callouts.tsx | New component |
| src/components/Callouts/Callouts.css | New styles |
| src/components/Callouts/Callouts.stories.tsx | New stories |
| src/components/Callouts/index.ts | Barrel export |
| src/components/Callouts/assets/* | Download image asset |

## 8. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Container size | 416×120 |
| Image size | 160×104 |
| Title color | #C13515 (danger) |
| Border | #D5DFDD |
| Drop shadow | 8px 8px 16px rgba(33,51,56,0.1) |
