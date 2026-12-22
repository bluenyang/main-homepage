Dialog is a panel over the page for one task that needs an answer or a closer look: a confirm, a project's details, a diagram. It is the native `<dialog>`, opened with `showModal()`.

| Size | Class | Width | Use |
| --- | --- | --- | --- |
| sm | `bn-modal bn-modal--sm` | 448px (`modal-sm`) | Confirm and notice. |
| md | `bn-modal` | 672px (`modal-md`) | Details of a project, a skill, an experience. |
| lg | `bn-modal bn-modal--lg` | 896px (`modal-lg`) | A diagram or a wide table. |

- Parts: `bn-modal__head` (title in `heading-md`, an optional `bn-modal__meta` line, a close IconButton at the right), `bn-modal__body` (scrolls when long; 14/22 text), `bn-modal__foot` (right-aligned buttons, 8px apart, at least 96px wide, the main action last).
- Height caps at 85% of the screen; the head and foot stay put while the body scrolls. Under 640px it becomes a sheet fixed to the bottom edge with only its top corners rounded.
- It opens over 420ms, scaling from 96%. Escape, the close button and a click on the scrim close it; focus returns to the trigger.
- The consumer provides an `id`, a title that is the question or the subject ("Delete this draft?"), and a trigger with `data-bn-modal-open="<id>"`. Buttons that dismiss carry `data-bn-modal-close`.
- A dialog counts as its own view: it may hold one filled button. A destructive confirm uses `bn-btn--danger` and names the thing ("Delete draft"), with the safe choice in `outline`.
- Never open a dialog from a dialog. `bn-modal--inline` sets one in the flow for documentation.
