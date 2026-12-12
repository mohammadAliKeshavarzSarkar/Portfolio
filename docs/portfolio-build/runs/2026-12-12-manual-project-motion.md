# December 12 · A portrait and a visual index for five projects

[Home](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/) · [All projects](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/work/index.html) · [Compact view](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/work/index.html?layout=grid) · [Static ZIP](https://mohammadalikeshavarzsarkar.github.io/Portfolio/downloads/MAK-portfolio-a9a7429.zip)

## Design review

I started from [the prior motion study](2026-12-12-manual-motion-review.md) and the build merged in [PR 45](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/45). The [new study](../../reference-study/skills/05-project-motion.md) records live observations of Cody Brown, Baptiste Bouault and Andrey Ubeyvolk, with links to the Awwwards entries, MAK guidance and the earlier portfolio research.

- On a fresh Home visit, the two name lines enter 70 ms apart. A 700 ms diagonal cut introduces the approved editorial portrait. The portrait links to About and returns focus on Back. The introduction skips fragment arrivals, history traversals and reduced motion. A late React mount skips a completed entrance.
- [Five original illustrations](../../../experiments/bonyanx-annotation/src/ProjectArt.tsx) identify the same briefs on Home, in the directory and beside the case roles. They are decorative. No client screenshots, claims, SVG logo edits, new fonts or animation dependencies were added.
- On wide, tall screens the visible project controls the illustration. The mouse can select a different summary and a visible keyboard target takes priority during scrolling. The number and caption keep the connection clear when two summaries share the screen. Native scrolling stays available throughout. With reduced motion or without scripting the illustrations stay with each summary.
- The first phone gallery required considerably more travel. Compact view preserves the summaries and case links while hiding the art. At 390 × 844 the final directory required 2,465 CSS px to scroll to the bottom with illustrations and 811 in Compact view. At 1366 × 850 those figures were 1,515 and 504. The switch updates the URL and preserves the choice through case links. It appears only once the app can operate it.

## Browser observations

From `experiments/bonyanx-annotation`, the static build generated eight pages. Tests used Playwright on Linux. Touch and phone sizes were emulated. WebKit used the local library path and Firefox used a temporary profile with its content sandbox disabled for local testing.

- With the font delayed by 400 ms at 1366 px, the original fallback wrapped the name and shifted the portrait. Switching the name fallback to Arial and capping the display size kept the name to two lines. The observed layout shift sum fell from 0.0412 to 0.0038. Inter remains the primary font at weight 750 for the name. The Paper, Ink and Signal palette and the original monograms remain in place.
- The last illustration initially stayed on the fourth project at the end of the page. The gallery now handles the end explicitly. It also uses the centre of the focused link to accommodate fractional pixels at the viewport edge.
- The interaction suite covered hover, reverse scrolling, five keyboard selections, switching reduced motion live, the portrait link, a Compact view case round trip and subsequent keyboard input. Chromium 156, Firefox 159 and WebKit 27.2 passed.
- Browser history testing exposed two separate edge cases in the optional contribution jump. Re-entering an identical address could drop the origin index. An immediate Back could also arrive before the first fragment event. Saving the index with the link and numbering new history entries earlier addresses both conditions. The suite includes regression checks for both.
- Chromium passed nine delayed-load checks and 560 reflow combinations. Sixteen axe scans across eight routes at 390 and 1440 px found no violations under the selected WCAG A, AA and best-practice rules. All 162 keyboard stops met the tested 24 px minimum, cleared the header and passed centre hit testing. With JavaScript disabled, eight headings and 78 internal link destinations were available. These geometry and axe checks preceded the history-only corrections.

## Measured cost

Three alternating pairs of local Chromium sweeps compared the previous preview with the new layouts. Each run scrolled down and back over 90 animation frames. The phone test used 4× CPU slowdown and desktop used native CPU. These figures describe local callback intervals. The pages cover different distances and these measurements predate the history-only corrections.

| Route | Width | Previous p95 | New p95 | Intervals above 25 ms out of 270, previous / new |
| --- | --- | --- | --- | --- |
| Home | 390 | 16.7–16.8 ms | 16.7–16.8 ms | 3 / 3 |
| All projects | 390 | 16.7–16.8 ms | 16.7–16.8 ms | 2 / 1 |
| Home | 1366 | 16.7–16.8 ms | 16.8 ms | 1 / 0 |
| All projects | 1366 | 16.7–16.8 ms | 16.7–16.8 ms | 0 / 5 |

The five longer intervals in the desktop gallery warrant a check on physical hardware. The largest layout shift sum in the new sweeps was 0.00199. Home now requests an existing responsive WebP portrait. At 1× and 390 px the file was 10,022 bytes.

## Delivery and limits

The [final source](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/a9a74296cad5dd8b2c9606ee0e55dee62f835eb3) adds 3,662 bytes of JavaScript and CSS combined after gzip at level 6 compared with the previous preview. The full Chromium case-return suite passed on the local static server at 320, 390 and 1440 px. A separate 1440 px loop recorded one missed return among 24 contribution jumps before the event-order correction and zero among 24 afterward.

The [GitHub Pages deployment](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/9d8791ef5387118c68b4c7ab36a59cebf2692cc8) updates the preview under `/Portfolio/motion/`. The root site and Wasmer were left unchanged. `npm run test:release` matched all 27 public URLs to the build. The downloaded ZIP matched the 23-file local archive byte for byte and passed its integrity check.

On the public preview, Chromium opened Poushesh Caspian at 390 px with touch and reduced motion, and Kala Chemie at 1366 px with animation enabled. Back restored the source row on each route and the next Tab from Contact reached LinkedIn. Both widths preserved Compact view through ToolGostar. The desktop gallery cycled through all five entries and back to the second. Neither route logged a page error or failed HTTP response.

These are scripted rehearsals. No first-time reader sessions, physical-device tests or spoken screen-reader checks were conducted. Next, ask a reader to identify a collaboration example and return to it in both views. Use the result to decide which view should open first on small screens.
