Card is a bordered `surface` for content that stands on its own or can be clicked as a whole: a project, a post, a contact row. Most content needs no card at all; reach for whitespace, then a hairline, then a Well, then this.

| Size | Class | Padding | Radius |
| --- | --- | --- | --- |
| sm | `bn-card bn-card--sm` | 16px | 12px (`radius-lg`) |
| md | `bn-card` | 24px | 16px (`radius-xl`) |
| lg | `bn-card bn-card--lg` | 40px | 16px (`radius-xl`) |

| Variant | Class | Use |
| --- | --- | --- |
| Interactive | `bn-card--interactive` | The whole card is one link or button; the border turns `accent` on hover. |
| Raised | `bn-card--raised` | `shadow-sm` instead of the border. One per view. |
| Flush | `bn-card--flush` | No padding; for `bn-card__media` on top with a `bn-card__body` under it. |
| Well | `bn-well` (`--sm`, `--lg`) | No border, `well` fill; supporting or grouped content. |

- The consumer provides the content. Parts on offer: `bn-card__media` (16:9), `bn-card__body`, `bn-card__title`, `bn-card__text`, `bn-card__meta`.
- A card has a border or a shadow, never both, and never sits inside another card. Inside a card use a Well or a hairline.
- An interactive card is a single `<a>` or `<button>`; do not put other links inside it.
- Cards in a grid share one size and equal height.
