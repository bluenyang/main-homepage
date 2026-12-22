Icon is a Lucide glyph: a 24px grid, 2px round strokes, no fill, drawn in `currentColor` so it takes the colour of the text beside it.

| Size | Class | Token | Stroke | Use |
| --- | --- | --- | --- | --- |
| xs | `bn-icon bn-icon--xs` | 12px (`icon-xs`) | 2 | Inside a badge or a caption. |
| sm | `bn-icon bn-icon--sm` | 16px (`icon-sm`) | 2 | xs and sm controls, menu items, `body-sm` text. |
| md | `bn-icon` | 20px (`icon-md`) | 2 | Default: md and lg controls, alerts, the theme toggle. |
| lg | `bn-icon bn-icon--lg` | 24px (`icon-lg`) | 2 | Header and drawer buttons, list rows. |
| xl | `bn-icon bn-icon--xl` | 32px (`icon-xl`) | 1.75 | Footer social links. |
| 2xl | `bn-icon bn-icon--2xl` | 48px (`icon-2xl`) | 1.5 | Empty states. |

- In a product, use Iconify (`@iconify/vue`) with the `lucide:` set: `<Icon icon="lucide:menu" class="bn-icon bn-icon--lg" />`. The files under `assets/Icons` are the same glyphs for reference.
- Brand marks (GitHub, Instagram, LinkedIn) are filled and come from `mdi:` or `simple-icons:`. The theme toggle uses `akar-icons:sun-fill` and `akar-icons:moon-fill`. Nothing else is filled.
- An icon beside a label is decoration: `aria-hidden="true"`. An icon alone is a control or a status and needs a name (`aria-label` on the button, or visually hidden text).
- Icon to label gap: 6px at xs and sm, 8px from md up. Never scale an icon between the sizes above.
- No emoji as icons, and one icon family per row.
