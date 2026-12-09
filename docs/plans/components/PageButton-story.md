---
kind: component
component: PageButton
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=2495-3328
facts_complete: true
open_questions: 0
---

# PageButton Default Story Update — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: PageButton Default 스토리를 업데이트하여 전체 인터랙션 시퀀스 보여주기
- 기존 PageButton 컴포넌트는 변경하지 않음 (스토리만 업데이트)
- Hover/Pressed 스타일 추가 (승인됨: subtle darkening)

## 2. CSS 변경 (PageButton.css)

### 추가할 스타일:
```css
/* Hover state */
.ds-page-button__page:hover:not(.ds-page-button__page--active) {
  background: #C2C2C2;
}

/* Pressed state */
.ds-page-button__page:active:not(.ds-page-button__page--active) {
  background: #B0B0B0;
}

/* Chevron hover/pressed */
.ds-page-button__chevron:hover:not(.ds-page-button__chevron--disabled) {
  background: #C2C2C2;
}

.ds-page-button__chevron:active:not(.ds-page-button__chevron--disabled) {
  background: #B0B0B0;
}
```

## 3. 스토리 변경 (PageButton.stories.tsx)

### Default 스토리 업데이트:
- 로컬 상태로 `currentPage` 관리
- `onPageChange` 콜백이 상태를 업데이트하도록 연결
- 전체 인터랙션 시퀀스를 보여주는 play 함수:
  1. 초기 상태 확인 (page 1 selected, left arrow disabled)
  2. Page 2에 hover (hover style 확인)
  3. Page 2를 누르고 있음 (pressed style 확인)
  4. Page 2에서 떼면 (selected 상태로 변경, left arrow enabled)
  5. Left arrow를 누르고 있음 (pressed style 확인)
  6. Left arrow에서 떼면 (page 1로 돌아가고, left arrow disabled)

## 4. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Hover style | #C2C2C2 background |
| Pressed style | #B0B0B0 background |
| Selected style | #D5DFDD background (existing) |
| Disabled style | opacity 0.5 (existing) |
| Story sequence | Full interaction demonstrated |
