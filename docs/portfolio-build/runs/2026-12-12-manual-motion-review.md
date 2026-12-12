# December 12 · Scrolling and interaction review

[Try the motion preview](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/) · [Compare the existing site](https://mohammadalikeshavarzsarkar.github.io/Portfolio/) · [Download the verified static ZIP](https://mohammadalikeshavarzsarkar.github.io/Portfolio/downloads/MAK-portfolio-6142c30.zip)

## What changed

Starting with the [merged portrait build](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/355b38f), I reviewed the public Home, the existing motion studies and the MAK learning, grid, hierarchy and motion guides. The [new study](../../reference-study/skills/04-reading-navigation.md) records live observations of Raha Salimi, Tom de Koning and Brittany Chiang, the limits of the Dennis Snellenberg check and the reasons for dropping a page crossfade.

[Implementation 6142c30](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/6142c30b9da74b6fbd9492e45661fc8c1d205e16) uses a sticky header on all eight routes when it occupies at most one fifth of the viewport. It releases the reading area when text wraps or the screen is short. Home marks Selected work when it reaches the reading area, and About marks Contact as it enters. Only deliberate Home jumps request native smooth scrolling. Tab, Back and reduced-motion jumps retain immediate positioning.

A Signal line tracks document progress in supporting browsers. Short rules and a small heading movement introduce sections. The BonyanX service example draws its existing mark while the wording stays still. The four supporting Home rows now link through their descriptions as well as their titles. Arrow direction distinguishes a jump, a new page, a return and an external link. The changes retain Inter, Paper, Ink, Signal, the original SVGs and the approved About portrait, with no additional dependencies or portrait requests on Home.

## Checks

- From `experiments/bonyanx-annotation`, `CHROMIUM_BIN=/usr/bin/chromium npm run build:static` prerendered eight pages. `npm run test:interactions` covered progress in both directions, heading clearance, hover, Back, resized navigation and reduced-motion touch through Contact. Chromium 156, Firefox 159 and WebKit 27.2 passed. The alternate engines used local Linux Playwright builds with a writable temporary profile, WebKit libraries supplied through the library path, and Firefox’s content sandbox disabled for local fixtures.
- `npm run test:case-return` exercised all five cases, optional routes and Back/Forward at 320, 390 and 1440 CSS px. The test now verifies the center of a link is hittable before sampling the origin. A covered shortcut had caused Playwright to scroll as part of the tap. The same return-position checks remain in place. All three engines passed the full suite on the local static server. One Chromium run timed out on Back from the optional BonyanX contribution jump at 1440 px. A full rerun and 22 of 22 focused repetitions passed, as did 22 of 22 on the baseline. The intermittent timeout remains unexplained. The jump is still opt-in.
- `npm run test:reflow` passed 560 combinations across 28 routes, five widths, two root text sizes and two spacing settings, plus eight delayed-bundle checks. This caught a diagonal arrow extending 3 px beyond its link at 320 px. A small end inset resolved it. A separate forced-colors check verified the focused project arrow takes the system link color. On Ink, the inverse mark and Contact selection remained visible.
- Sixteen Chromium axe scans across all eight pages at 390 and 1440 px returned no violations in the selected WCAG A/AA and best-practice rules. All 158 Tab stops matched the focus-visible selector, cleared the header, met 24 × 24 px and passed center hit testing. With scripting disabled, all eight main headings and 77 internal link destinations passed.
- At 1366 × 850, the How I work rule measured approximately 0%, 50% and 100% across its entry range. The heading moved from 14 through 7 to 0 px. Reversing to 25% returned it to 10.5 px. With reduced motion both transforms were absent. On Home the Selected work heading landed 28 px below the header at 320, 390 and 1366 px.

## Local cost

Three alternating pairs per viewport compared the merged build with the new effects using a 90-frame Home sweep down and back. These are Chromium animation-frame callback intervals. They do not establish physical display speed or field performance.

| Local viewport | Baseline p95 | Motion p95 | Intervals over 25 ms, baseline / motion |
| --- | --- | --- | --- |
| 390 × 844, 4× CPU slowdown | 16.7–16.8 ms | 16.7–16.8 ms | 1 / 1 of 270 |
| 1366 × 850, native CPU | 16.7–16.8 ms | 16.7–16.8 ms | 0 / 0 of 270 |

The largest observed layout shift sum for the motion runs was 0.00081. Combined JS and CSS grew by 1,189 bytes with gzip level 6. The timing comparison preceded a forced-colors-only correction to the row arrow.

## Delivery

[Pages deployment 8951d54](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/8951d5467d44f0d50889e52e42af2fc406981936) adds the standalone preview and a 23-file upload archive. The root release and Wasmer are unchanged. The preview retains the existing Wasmer canonical and sharing URLs. `npm run test:release -- https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/` matched all 27 public responses. The downloaded ZIP passed integrity checks and matched the staged file byte for byte.

In Chromium on the public preview, emulated touch with reduced motion opened Poushesh Caspian at 390 px. Desktop opened Kala Chemie at 1366 px. Back restored the originating row in both cases. Contact focused its heading and the next Tab reached LinkedIn. Neither run logged page errors or failed HTTP responses.

These were scripted rehearsals. Physical devices, spoken screen-reader output and first-time reader comprehension remain unverified. Next, compare the [three reader tasks](../journey-and-content.md#first-time-reader-pilot-on-the-live-portfolio) on the current site and the preview before choosing the default release.
