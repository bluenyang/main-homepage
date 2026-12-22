SearchField is a text input with a leading search icon, for finding posts and projects.

| Size | Class on the input | Height | Shape |
| --- | --- | --- | --- |
| sm | `bn-input bn-input--sm bn-input--pill` | 32px | Pill. In a toolbar or a header. |
| md | `bn-input bn-input--pill` | 40px | Pill. The default. |
| lg | `bn-input bn-input--lg bn-input--pill` | 48px | Pill. On a search page. |

- Markup: a `<label class="bn-input-wrap">` holding a visually hidden label, the 20px `search` icon and the input. An optional `bn-kbd` at the right shows the shortcut key.
- Use the pill when the field stands alone. Beside a button, drop `bn-input--pill` so the field reads as a field and the button as the action.
- The consumer provides `type="search"`, a `name`, a placeholder that says what is searched ("Search posts"), and a wrapping `role="search"` form.
- Width is 240 to 320px (`bn-field--md`, `bn-field--lg`); full width on phones.
- Wait 250ms after typing stops before searching, and announce the number of results once.
