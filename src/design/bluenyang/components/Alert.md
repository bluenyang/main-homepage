Alert is a short message set in the flow of the page: a note inside an article, the result of a form, a warning above a guide.

| Size | Class | Padding | Text |
| --- | --- | --- | --- |
| sm | `bn-alert bn-alert--sm` | 8px 12px | 12/18, one line |
| md | `bn-alert` | 16px | 14/22 |
| lg | `bn-alert bn-alert--lg` | 24px | 16/26 |

| Tone | Class | Icon |
| --- | --- | --- |
| Neutral | (default) | `info` |
| Info | `bn-alert--info` | `info` |
| Note | `bn-alert--note` | `star` |
| Success | `bn-alert--success` | `circle-check` |
| Warning | `bn-alert--warning` | `triangle-alert` |
| Danger | `bn-alert--danger` | `circle-alert` |

- Every tone has its icon and a title that says what happened; colour is never the only signal.
- The consumer provides the title (two or three words) and one or two sentences: what happened, then what to do.
- Errors that come from an action use `role="alert"`; everything else is `role="note"` or `role="status"`.
- No border stripe down the side, no close button on an alert that reports an error.
- For a message that appears over the page and leaves, use Toast.
