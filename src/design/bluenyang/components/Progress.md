Progress shows how far a task has come as a bar that fills from the left.

| Size | Class | Height |
| --- | --- | --- |
| sm | `bn-progress bn-progress--sm` | 4px (`track-sm`). A reading-progress bar under the header. |
| md | `bn-progress` | 8px (`track-md`). Default. |
| lg | `bn-progress bn-progress--lg` | 12px (`track-lg`). The one progress of a view. |

- The fill is `accent` on a `well-strong` track. Set the value as a number from 0 to 1 in `--_v` on `bn-progress__bar`; it moves by `transform`, never by width.
- `bn-progress-row` puts a label and the percentage (tabular numerals) above the bar. Show a number whenever one is known.
- `bn-progress--indeterminate` slides a short bar across when the length is unknown; under reduced motion it rests as a dimmed full bar.
- The consumer provides `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and a label.
- Only real progress. Never animate a bar to look busy.
