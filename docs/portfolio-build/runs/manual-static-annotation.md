# Manual run · Static BonyanX annotation

## Objective

Create the control version for the scroll experiment. A visitor should be able to understand the role, find BonyanX, recognize the service example, and open the case. The manual run continues the [kickoff](manual-kickoff.md) and sits outside the hourly schedule.

## Implementation

- Built a React and TypeScript experiment at [experiments/bonyanx-annotation](../../../experiments/bonyanx-annotation/). Home and the case each have a direct URL.
- Used the supplied MAK monogram, Inter, and Paper, Ink, and Signal. Put the annotation beside the project at wide widths and beneath it on phones. The same text appears on both pages in a shared component.
- Paraphrased the [public services entry](https://bonyanx.com/#services). The service still needs a shareable image and precise individual attribution before it becomes a full authored case.
- The first browser pass exposed intermittent Back restoration on the client-rendered page. It now stores and restores the Home scroll position through that tab's history entry. Visual inspection also exposed an unavailable arrow glyph, so the case link uses its text label alone.

## Verification

Run `npm ci` and `npm run build` inside the experiment. Serve the resulting `dist` directory with a static server. Open Home and follow the case link with the keyboard. Check that the services heading receives focus and Browser Back returns to the previous reading position. Open the case fragment directly to repeat the heading focus check.

TypeScript and the Vite production build passed. A headless Chromium smoke check on the built output confirmed that Inter and the logo load, the skip link moves focus to main, the case fragment focuses its heading, the annotations are visible, and both layouts have no horizontal overflow. The checks recorded no page errors or failed HTTP requests.

| Width | Motion preference | Home scroll before opening and after Browser Back |
| --- | --- | --- |
| 320 CSS px | Default | 80 → 80 CSS px |
| 390 CSS px | Reduced | 80 → 80 CSS px |
| 1440 CSS px | Default | 115 → 115 CSS px |

[Phone screenshot](../evidence/static-annotation/home-390.png) · [Desktop screenshot](../evidence/static-annotation/home-1440.png)

The build reports 70.59 kB gzip for the script and 1.60 kB gzip for CSS. These are bundle measurements, separate from runtime performance. Physical touch, screen readers, other browser engines, and a reader comparison remain open.

## Next run

Add the scroll-linked treatment with the same layout, text, and link destination. Keep the static treatment under reduced motion. Compare annotation visibility, keyboard flow, reverse scrolling, and frame cost before selecting a default.
