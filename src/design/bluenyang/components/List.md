List sets items of one kind as rows parted by hairlines: projects, posts, schools. It is the default way to show a set; cards are for when each item needs its own frame.

| Size | Class | Row padding | Title |
| --- | --- | --- | --- |
| sm | `bn-list bn-list--sm` | 12px | 16/24 600 |
| md | `bn-list` | 20px | 18/26 600 |
| lg | `bn-list bn-list--lg` | 24px | 18/26 600 |

- A row is `bn-list__main` (title, then one or two lines of `bn-list__text`) and an optional `bn-list__meta` at the right: a period, a date, a count, in tabular numerals.
- The first row has no rule above it and the last none below, so the list sits flush in its section.
- The consumer provides the rows; a row may hold one link or one button, usually the title.
- Under 640px the meta drops under the title instead of squeezing it.
