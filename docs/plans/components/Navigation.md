---
kind: component
component: Navigation
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=235-2441
facts_complete: true
open_questions: 0
---

# Navigation — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 235:2441 Navigation 구현 (3 variants)
- Figma 파일·노드: rz5aQl9JETEj791u5h0fEM / 235:2441
- 의존성: Logo (8:192), Login (8:194) — 별도 계획

## 2. 컴포넌트의 역할

Airbnb 네비게이션 바. 3가지 변형:
- **Main Navigation** (953×80): 홈페이지 — Logo + 검색바 + 로그인 영역
- **Stays Navigation** (399×48): 컴팩트 검색바
- **Expanded Stays Navigation** (743×80): 확장된 검색바

## 3. Figma 변형 목록

| 변형 | 크기 | 구성 |
|---|---|---|
| Main Navigation | 953×80 | Logo + 검색바 (Anywhere/Any week/Add guests) + Become a Host + Globe + Menu |
| Stays Navigation | 399×48 | 검색바만 (Anywhere/Any week/Add guests) + 검색 아이콘 |
| Expanded Stays Navigation | 743×80 | Where + Check-in + Check-out + Who + 검색 버튼 |

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| 배경 | #FFFFFF | var(--color-shade-01) |
| 테두리 (Main) | #D5DFDD | var(--color-neutral-03) |
| 테두리 (Stays) | #E7EEED | var(--color-surface) |
| 테두리 (Expanded) | #D3D3D3 | var(--color-border) |
| 검색바 테두리 | #E7EEED | var(--color-surface) |
| 기본 텍스트 | #213338 | var(--color-shade-02) |
| 보조 텍스트 | #5E5E5E | 없음 — inline 사용 |
| Become a Host gradient | #263C42 → #1C3035 | var(--color-primary-02) → var(--color-shade-02) |

## 5. 공개 API

| prop | type | default | description |
|---|---|---|---|
| variant | "main" \| "stays" \| "expanded" | "main" | 네비게이션变형 |
| className | string | — | 추가 CSS 클래스 |

## 6. 파일

| File | Change |
|---|---|
| src/components/Navigation/Navigation.tsx | New — 3 variants |
| src/components/Navigation/Navigation.css | New — styles |
| src/components/Navigation/Navigation.stories.tsx | New — 3 stories |
| src/components/Navigation/index.ts | Barrel export |

## 7. Q&A

| 질문 | 답변 |
|---|---|
| Search button gap | 8px (text와 search button 사이 gap) |

## 8. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Main Navigation | 953×80, Logo + 검색바 + 로그인 영역 |
| Stays Navigation | 399×48, 컴팩트 검색바 |
| Expanded Navigation | 743×80, 확장된 검색 필드 |
