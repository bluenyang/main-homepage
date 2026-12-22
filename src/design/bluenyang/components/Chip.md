Chip is a small outlined pill you can click: a tag that filters, a skill that opens its detail, a link out.

| Size | Class | Height | Label |
| --- | --- | --- | --- |
| sm | `bn-chip bn-chip--sm` | 24px | 12/16 |
| md | `bn-chip` | 28px | 12/16 |
| lg | `bn-chip bn-chip--lg` | 32px | 14/20 |

- A chip is an `<a>` or a `<button type="button">`. As a filter it carries `aria-pressed`; pressed takes `accent-soft`.
- The consumer provides a short label and, for a link out, a trailing 16px icon.
- Every size keeps a 44px hit area and chips sit 8px apart, so a wrapped list stays tappable.
- Hover turns the edge and the label `accent`. Chips never take the ink fill.
- For a label that does nothing, use Badge.
