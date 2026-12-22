# AGENTS.md

## Design

- UI를 만들거나 고치기 전에 `src/design/bluenyang/DESIGN.md`를 읽는다.
- 색·크기·서체는 토큰(유틸리티 클래스나 CSS 변수)만 쓴다. hex 값이나 임의 크기를 쓰지 않는다.
- 컴포넌트는 `src/design/bluenyang/components/<Name>.md`의 클래스와 크기표를 따른다.
- `src/design/bluenyang/` 안의 파일은 고치지 않는다. 바꿀 것이 있으면 design-system 저장소에서 고친 뒤 `pnpm ds export bluenyang --to <이 저장소>/src/design`으로 다시 내보낸다.
