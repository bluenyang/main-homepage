Header is a rounded bar that floats 16px below the top edge, capped at `content-xl`. Its frosted surface uses a 24px backdrop blur and a reflection fading down from the top edge. The surface tint goes from 42% at the top of the page to 50% (`glass`) after 8px of scroll, when it also takes a stronger hairline and `shadow-md`. The fill is solid when backdrop blur is unavailable or reduced transparency is requested.

| Size | Class | Bar height | Wordmark | Nav links |
| --- | --- | --- | --- | --- |
| sm | `bn-header bn-header--sm` | 48px (`header-height-sm`) | 20/28 | `bn-nav--sm` 16/24 |
| md | `bn-header` | 56px (`header-height`) | 24/32 | `bn-nav` 18/28 |
| lg | `bn-header bn-header--lg` | 64px (`header-height-lg`) | 24/32 | `bn-nav` 18/28 |

- Three slots, left to right: `bn-header__start` (menu button under 1024px, then the wordmark, which links home), `bn-header__nav` (shown from 1024px), `bn-header__end` (the ThemeToggle, at most one more icon button).
- The consumer provides the nav items (five or fewer; a group becomes a HoverMenu) and marks the current page with `aria-current="page"`.
- Add `data-bn-header` to get the scrolled state from the script, or toggle `is-scrolled` yourself.
- The header is fixed, so the page starts with `padding-top: var(--space-28)` (`bn-page`) and sections take `scroll-margin-top: var(--space-28)` (`bn-section`).
- Nav links are one weight in every state. The current page is `accent`; nothing in the bar takes a filled button.
- `bn-header--inline` puts the bar in the flow for a preview or an embed.
