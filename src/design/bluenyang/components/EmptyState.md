EmptyState fills a list, a search result or a panel that has nothing to show, and says what to do next.

| Size | Class | Icon | Title | Padding |
| --- | --- | --- | --- | --- |
| sm | `bn-empty bn-empty--sm` | 32px | 16/24 600 | 24px. Inside a card or a drawer. |
| md | `bn-empty` | 48px | 18/26 600 | 40px. A page or a main panel. |

- At most 448px wide: a `faint` Lucide icon, a title that names what is empty, one line on why or what to try, and one outline button.
- Left-aligned by default, icon included, so it lines up with the heading and the list it replaces. Add `bn-empty--center` when it stands alone in the middle of a card or a panel with nothing to line up with.
- The consumer provides the three lines and the action. Write it for this case: "No posts match “homelb”" beats "No results".
- 해요체 in Korean, plain sentences in English, no exclamation marks, no "Oops".
- The small Mascot may replace the icon on a 404 page only.
- An error is not an empty state: show an Alert with a retry.
