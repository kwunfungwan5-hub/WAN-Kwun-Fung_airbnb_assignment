---
kind: component
component: Logo
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=8-192
facts_complete: true
open_questions: 0
---

# Logo — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 8:192 Logo 구현 (Navigation 내부에서 사용)
- Figma 파일·노드: rz5aQl9JETEj791u5h0fEM / 8:192
- 크기: 102×32

## 2. 컴포넌트의 역할

Airbnb 로고 이미지. Navigation 컴포넌트 내부에서 사용된다.

## 3. Figma 자산

- Logo: PNG 이미지 (102×32), Figma asset `imgLogo`
- URL: `http://localhost:3845/assets/37640204d9db35f46d0e258b7b07ac83a5018eeb.png`

## 4. 공개 API

| prop | type | default | description |
|---|---|---|---|
| className | string | — | 추가 CSS 클래스 |

## 5. 파일

| File | Change |
|---|---|
| src/components/Logo/Logo.tsx | New — img 태그로 로고 표시 |
| src/components/Logo/Logo.stories.tsx | Default story |
| src/components/Logo/index.ts | Barrel export |
| src/components/Logo/assets/logo.png | Figma에서 다운로드 |

## 6. Q&A

- 없음
