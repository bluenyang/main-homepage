Spinner shows that something is loading when its shape is not known yet: a button mid-request, a search that is running.

| Size | Class | Diameter | Use |
| --- | --- | --- | --- |
| sm | `bn-spinner bn-spinner--sm` | 16px | Beside a line of text; inside sm controls. |
| md | `bn-spinner` | 20px | Default. |
| lg | `bn-spinner bn-spinner--lg` | 24px | A loading panel. |
| xl | `bn-spinner bn-spinner--xl` | 32px | A whole page, once. |

- A ring in `well-strong` with one `accent` quarter, turning every 800ms. Under reduced motion it stands still, so always pair it with words.
- Show it only after 300ms of waiting, and keep it at least 300ms once shown. Past two seconds add a label ("Loading posts…").
- A button loads through `aria-busy="true"`, which draws its own spinner before the label.
- The consumer provides `role="status"` and an `aria-label`, or a visible label beside it.
- Where the layout of the content is known (a list, a card), use Skeleton instead.
