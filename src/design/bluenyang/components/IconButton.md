IconButton is a round button that holds one icon and no visible label. It is a Button with `bn-btn--icon`, so every variant and size applies.

| Size | Class | Button | Icon | Where |
| --- | --- | --- | --- | --- |
| xs | `bn-btn--icon bn-btn--xs` | 28px | 16px | Inside a code block header or a chip row. |
| sm | `bn-btn--icon bn-btn--sm` | 32px | 16px | Carousel arrows, pagination, table rows. |
| md | `bn-btn--icon` | 40px | 20px | Header and drawer buttons, dialog close. |
| lg | `bn-btn--icon bn-btn--lg` | 48px | 20px | Phone toolbars. |
| xl | `bn-btn--icon bn-btn--xl` | 56px | 24px | A floating action such as back to top. |

- The consumer provides one Lucide icon and an `aria-label` that names the action ("Close", "Open menu"). An icon button without a name is a bug.
- `ghost` is the default look in chrome (header, dialogs). Use `outline` when the button sits alone on `background` and must read as a control.
- Any size under 44px keeps a 44px hit area; keep 8px between two icon buttons.
- Add a Tooltip when the icon is not one of menu, close, search or the arrows.
