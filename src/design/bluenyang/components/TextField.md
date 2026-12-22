TextField is a labelled input: a visible label above, the control, and one reserved line under it for a hint or an error.

| Size | Class | Height | Text | Pairs with |
| --- | --- | --- | --- | --- |
| sm | `bn-input bn-input--sm` | 32px (`control-sm`) | 14/20 | sm buttons, filters, table toolbars. |
| md | `bn-input` | 40px (`control-md`) | 16/24 | md buttons. The default. |
| lg | `bn-input bn-input--lg` | 48px (`control-lg`) | 16/24 | lg buttons; forms on phones. |

| Width | Class | Use |
| --- | --- | --- |
| 160px | `bn-field bn-field--sm` | A year, a count. |
| 240px | `bn-field bn-field--md` | A name, a city. |
| 320px | `bn-field bn-field--lg` | An email, a URL, a one-field form. |
| Full | `bn-field` | Stacked forms and textareas. |

- Parts: `bn-field` wraps a `bn-field__label` (a real `<label for>`), the `bn-input`, and a `bn-field__hint` line that keeps its height when empty. `<textarea class="bn-input">` starts at 96px and resizes downward only.
- States: hover deepens the edge, focus shows the inset 2px `ring`, error is `aria-invalid="true"` with a `danger` edge and the hint replaced by `is-error` text with an icon, disabled is 55% on `well`.
- The edge is `border-strong` (3:1) and never changes width. The field sits on `surface` in both themes.
- The consumer provides `id`, `name`, `autocomplete`, the right `type` and `inputmode`, and a label. A placeholder shows a format, never the label, and is set in `muted` so it stays readable (4.5:1) while still lighter than a typed value.
- An error says what is wrong and how to fix it, in one sentence, tied to the input with `aria-describedby`. Validate on blur, then on every keystroke.
- An input matches the height of the button beside it.
