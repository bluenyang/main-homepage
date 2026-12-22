DatePicker picks one day. With a mouse or trackpad it opens a month calendar drawn in the system's own style; on a phone or tablet it stays `<input type="date">`, which opens the system picker.

| Size | Classes | Field height | Day cell | Calendar width |
| --- | --- | --- | --- | --- |
| sm | `bn-date bn-date--sm` + `bn-input bn-input--sm` | 32px | 32px | 248px |
| md | `bn-date` + `bn-input` | 40px | 40px | 304px |
| lg | `bn-date bn-date--lg` + `bn-input bn-input--lg` | 48px | 48px | 360px |

- Markup is always the native control: `<span class="bn-date"><input class="bn-input" type="date"><svg class="bn-icon">calendar</svg></span>`, inside a `bn-field` with a label. The value is always `YYYY-MM-DD`.
- On `(hover: hover) and (pointer: fine)` the script adds `is-enhanced`, keeps the input in the form, and draws a `bn-date__button` that shows the date in words and a `bn-date__panel`: a head with the month and two arrow buttons, a seven-column `bn-date__grid` of `bn-date__day` buttons, and a foot with Today and Clear. `change` still fires on the input.
- Today has a hairline ring (`border-strong`); the chosen day is the `accent` fill; days outside `min` and `max` are dimmed to 55% and cannot be chosen. Weekends take no colour.
- Month and weekday names follow the nearest `lang` attribute (`2026년 12월` under `lang="ko"`). The week starts on Sunday; `data-week-start="1"` starts it on Monday.
- Keyboard: the down arrow or Enter opens; arrows move by day and by week; Page Up and Page Down change the month; Home and End go to the ends of the week; Enter chooses; Escape closes and returns focus.
- `data-bn-native` keeps the native control everywhere, and so does a missing script. Clear is left out when the input is `required`.
- The consumer provides a label, and `min`, `max` and `value` on the input where they apply.
- For a known date far in the past, such as a birthday, three Selects or a typed field are quicker than paging through months.
