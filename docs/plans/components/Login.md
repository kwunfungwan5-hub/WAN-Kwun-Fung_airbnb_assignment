---
kind: component
component: Login
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=8-194
facts_complete: true
open_questions: 0
---

# Login — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 8:194 Login controls 구현 (Navigation 우측)
- Figma 파일·노드: rz5aQl9JETEj791u5h0fEM / 8:194
- 크기: 전체 Login 영역 272×56 (Become a Host 120×56 + Globe 56×56 + Menu 96×56)

## 2. 컴포넌트의 역할

Navigation 우측의 로그인/메뉴 영역. 3개 요소:
1. "Become a Host" — gradient text (#263C42 → #1C3035), Open Sans Bold 16px
2. Globe icon — 56×56, Figma asset imgFrame20
3. Menu button — 96×56, white bg, border #E7E7E7, rounded 72px, hamburger + avatar

## 3. Figma 자산

| Asset | URL | 사용 |
|---|---|---|
| imgFrame20 (Globe) | localhost:3845/assets/cf9a1eda...svg | Globe icon |
| imgFrame17 (Hamburger) | localhost:3845/assets/ee4c46f0...svg | Menu hamburger lines |
| imgGroup3 (Avatar base) | localhost:3845/assets/fe0cd395...svg | User avatar |
| imgEllipse8 (Notification) | localhost:3845/assets/5189c728...svg | Notification dot |
| imgGroup5 (Avatar mask) | localhost:3845/assets/d652e8e7...svg | Avatar mask |
| imgGroup6 (Avatar photo) | localhost:3845/assets/fd64d932...svg | Avatar photo |

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Become a Host gradient | #263C42 → #1C3035 | primary-02 + shade-02 (gradient) |
| Menu border | #E7E7E7 | 없음 — 새 토큰 필요 |
| Avatar bg | white | shade-01 |

## 5. 공개 API

| prop | type | default | description |
|---|---|---|---|
| onMenuClick | () => void | — | Menu button click handler |
| className | string | — | 추가 CSS 클래스 |

## 6. 파일

| File | Change |
|---|---|
| src/components/Login/Login.tsx | New |
| src/components/Login/Login.css | New |
| src/components/Login/Login.stories.tsx | New |
| src/components/Login/index.ts | Barrel export |
| src/components/Login/assets/*.svg | Figma에서 다운로드 |

## 7. Q&A

| 질문 | 선택지 | 답변 |
|---|---|---|
| Menu border #E7E7E7 토큰 매핑? | 새 토큰 추가 / 기존 neutral-04 (#D3D3D3) 사용 | neutral-04 사용 (chosen in chat) |

## 8. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Become a Host | Gradient text visible |
| Globe icon | 56×56, correct SVG |
| Menu button | 96×56, border, hamburger + avatar |
