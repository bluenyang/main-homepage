Switch turns a setting on or off and applies it at once, with no Save button.

| Size | Class | Track | Knob |
| --- | --- | --- | --- |
| sm | `bn-switch bn-switch--sm` | 32 x 20px | 16px |
| md | `bn-switch` | 40 x 24px | 20px |
| lg | `bn-switch bn-switch--lg` | 48 x 28px | 24px |

- Markup: `<label class="bn-switch"><input type="checkbox" role="switch">Label</label>`. It is a checkbox with the same keyboard contract.
- Off is a `border-strong` track; on is `accent`. The knob slides over 220ms by `transform`.
- The consumer provides a label that names the setting, not the state ("Follow the pointer", not "On").
- If the change needs a confirm or a submit, use a Checkbox instead.
