Tabs switch between panels of one subject without leaving the page. The selected tab is `foreground` with a 2px `accent` line; the rest are `muted`.

| Size | Class | Height | Label | Gap |
| --- | --- | --- | --- | --- |
| sm | `bn-tabs bn-tabs--sm` | 32px | 12/16 600 | 16px |
| md | `bn-tabs` | 40px | 14/20 600 | 24px |
| lg | `bn-tabs bn-tabs--lg` | 48px | 16/24 600 | 32px |

- Markup: `role="tablist"` with `bn-tab` buttons (`role="tab"`, `aria-selected`, `aria-controls`) and one `bn-tabpanel` per tab. The script handles click and the left and right arrow keys.
- The consumer provides two to six labels in sentence case and the panels.
- The row scrolls sideways rather than wrapping.
- Use Tabs for peer views of one thing. For a filter use SegmentedControl; for sections of a long page use SectionPills.
