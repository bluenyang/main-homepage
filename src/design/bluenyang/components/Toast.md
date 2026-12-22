Toast is a short message that appears in the bottom right corner and leaves by itself. It is for failures and for effects the page cannot show; when the result is visible on the page, say nothing.

- One size: up to 384px wide, 12px 16px padding, a 16px corner, `surface` with `shadow-md`. A 20px icon, a title at weight 600, one line of text, then actions.
- Tones: neutral (`info` icon), `bn-toast--danger` (`circle-alert`), `bn-toast--success` (`circle-check`). The icon and the title carry the meaning.
- Toasts stack in `bn-toast-region` (fixed, 16px from the edges, newest at the bottom), three at most.
- A neutral or success toast stays 4 to 6 seconds and pauses while hovered or focused. An error toast stays until dismissed and offers one action ("Try again").
- The consumer provides the title (what happened) and one sentence (what to do), and `role="status"`, or `role="alert"` for an error.
- A message that belongs to a form field or a section is an Alert in the flow, not a toast.
