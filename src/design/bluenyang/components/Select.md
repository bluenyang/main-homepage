Select picks one option from a list. With a mouse or trackpad it opens a dropdown drawn in the system's own style; on a phone or tablet it stays the native control, which opens the system picker.

| Size | Classes | Field height | Option row |
| --- | --- | --- | --- |
| sm | `bn-select bn-select--sm` + `bn-input bn-input--sm` | 32px | 14/22, 6px 8px |
| md | `bn-select` + `bn-input` | 40px | 14/22, 8px 12px |
| lg | `bn-select bn-select--lg` + `bn-input bn-input--lg` | 48px | 16/24, 12px |

- Markup is always the native control: `<span class="bn-select"><select class="bn-input">…</select><svg class="bn-icon">chevron-down</svg></span>`, inside a `bn-field` with a label. Nothing else is written by hand.
- On `(hover: hover) and (pointer: fine)` the script adds `is-enhanced`, keeps the `<select>` in the form as the value holder, and draws a `bn-select__button` (`role="combobox"`) and a `bn-select__list` (`role="listbox"`) of `bn-select__option` rows. `change` still fires on the `<select>`.
- The list is `surface` with `shadow-md` and a 12px corner, as wide as the field or wider, at most seven rows tall before it scrolls, 4px under the field. It opens upward when there is no room below.
- The chosen option is `accent` with a check; the row under the pointer or the arrow keys is `well`.
- Keyboard: Enter, Space or the down arrow opens; up and down move; Home and End jump; typing a letter jumps to a match; Enter chooses; Escape closes and returns focus.
- `data-bn-native` on the wrapper keeps the native control everywhere. Without the script it is native too, so the field always works.
- The consumer provides the options in a sensible order and a label. An option with an empty `value` shows as a placeholder in `muted`.
- Two to four options that fit in view are a SegmentedControl or radios. Actions and links are a HoverMenu. A date is a DatePicker.
