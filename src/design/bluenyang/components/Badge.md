Badge is a small pill that labels a thing: a state, a kind, a technology. It is not clickable; a clickable pill is a Chip.

| Size | Class | Height | Label |
| --- | --- | --- | --- |
| sm | `bn-badge bn-badge--sm` | 20px | 12/16 600 |
| md | `bn-badge` | 24px | 12/16 600 |
| lg | `bn-badge bn-badge--lg` | 28px | 14/20 600 |

| Tone | Class | Use |
| --- | --- | --- |
| Neutral | (default) | A kind or a count. |
| Accent | `bn-badge--accent` | The one a reader should notice: the current tag, a role. |
| Bell | `bn-badge--bell` | "New" or "Featured". At most one per list. |
| Success, warning, danger | `bn-badge--success` and so on | A state. The word carries it; colour only supports. |
| Outline | `bn-badge--outline` | A quiet list of many (a tech stack). |

- The consumer provides one or two words in sentence case, and optionally a 12px icon before them.
- No tracked capitals, no dot before the label.
- A row of badges uses one size and wraps with an 8px gap.
