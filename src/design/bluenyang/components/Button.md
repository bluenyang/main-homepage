Button starts an action. The default is the ink fill (`primary`); the page has one of those per view, and everything else is `outline`, `soft` or `ghost`.

| Variant | Class | Use |
| --- | --- | --- |
| Primary | `bn-btn` | The one main action of a view or a dialog. |
| Accent | `bn-btn--accent` | A main action that should carry the blue signal, such as Subscribe. Never beside a primary. |
| Outline | `bn-btn--outline` | Secondary, cancel, close, external links. |
| Soft | `bn-btn--soft` | Low-emphasis action on `background` or `surface`. |
| Ghost | `bn-btn--ghost` | Toolbar and inline actions; the base of every icon button. |
| Danger | `bn-btn--danger` | Confirming something that cannot be undone. |
| Danger ghost | `bn-btn--danger-ghost` | Delete inside a row or a footer. |

| Size | Class | Height | Padding | Label | Icon |
| --- | --- | --- | --- | --- | --- |
| xs | `bn-btn--xs` | 28px (`control-xs`) | 12px | 12/16 600 | 16px |
| sm | `bn-btn--sm` | 32px (`control-sm`) | 16px | 14/20 600 | 16px |
| md | (default) | 40px (`control-md`) | 20px | 14/20 600 | 20px |
| lg | `bn-btn--lg` | 48px (`control-lg`) | 24px | 16/24 600 | 20px |
| xl | `bn-btn--xl` | 56px (`control-xl`) | 32px | 16/24 600 | 24px |

- The consumer provides the label (a verb: "Read the post", not "Click here"), an optional Lucide icon before or after it, and `type` on every `<button>`.
- Width comes from the label. `bn-btn--block` fills the container; use it on phones and in one-field forms.
- A page uses at most two sizes, at least 8px apart: md with lg, or sm with md. xl is for the single action of a landing hero.
- xs and sm keep a 44px hit area through an invisible inset; leave 8px between neighbours.
- States: hover steps the fill, press drops 1px, focus shows the 2px `ring`, disabled is 55% opacity with `disabled` or `aria-disabled="true"`, loading is `aria-busy="true"` (a spinner appears before the label, which stays readable).
- An arrow is an icon element beside the label, never a character typed into it.
