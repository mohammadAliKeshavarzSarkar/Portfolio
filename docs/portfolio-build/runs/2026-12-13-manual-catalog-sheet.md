# December 13 · Poushesh Caspian on Home

Manual step 08 follows [BonyanX](2026-12-13-manual-bonyanx-orbit.md) at [ac2d87b](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/ac2d87bec4629d91fde5a6ebea2f21b98023dd2d). [PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) remains open for review. [Motion plan](../motion-plan.md) · [Interactive comparison](../evidence/motion-plan/MAK-catalog.html) · [Slowed replay](../evidence/motion-plan/MAK-catalog.gif) · [Home screenshot](../evidence/motion-plan/MAK-catalog.png)

## What to try

Use **Download raw file** on the HTML and open it locally. Compare Still, Print, Pivot and Slide at 240 ms. Keep Slide selected and change the timing to 450 ms. Hover or Tab to the project link, or use **Show finish** to hold the final pose. The two illustrations show the same movement at different sizes. The 7.8 s replay slows down the three moving options with a pause at each end. The controls and enlargement are only in the study. Its links lead to the published portfolio, which can be on an earlier revision.

## The brief and the cover

“Make a catalog easy to browse and update” replaces “Design a catalog that staff can maintain” in the Home summary and case introduction. The [project record](../../professional-experience/README.md#bonyan-poushesh-caspian) describes visitors looking through products and staff maintaining the catalog. The wording gives both groups a place in the brief without claiming a measured outcome.

I chose **Slide at 240 ms**. Print moved the two lines and red circle 14.4 SVG units down the cover, leaving 6.6 units of space below the circle. Pivot swung the cover through 14° and changed the direction of the text. Slide keeps the original 29° angle and 21 units below the circle. The cover starts 32 units out along its own edge and settles into the stack. The eight sheets behind it, the title and the summary stay put. At thumbnail size I found 450 ms long for the distance. This is a design judgment. A reader check is still open. After seeing the row, can someone name both jobs the catalog has to support?

The [MAK motion guidance](../brand-and-design.md#composition-and-motion) informed the fixed reference points and separate timing comparison. The [earlier reference study](../../reference-study/skills/06-interaction-choices.md) informed two choices. Keep a conventional keyboard link as in Pradyumna Vishwanath’s navigation and preserve the readable names and summaries across presentations as in the Yehor Herasymenko study.

## Behavior in the React build

- On Home, hover, keyboard focus or a press on a fine-pointer device seats the cover. Leaving reverses it. The thumbnail no longer tilts as a unit.
- On touchscreens with view timelines, the cover follows the row as it enters the viewport and reverses with scroll. One tap opens the case. The aligned pose is the default with reduced motion, forced colors or no touch timeline support.
- [ProjectArt](../../../experiments/bonyanx-annotation/src/ProjectArt.tsx) groups the front sheet with its print. [Gallery CSS](../../../experiments/bonyanx-annotation/src/gallery.css) moves the group without a new listener or animation loop. The Work gallery and BonyanX next-project preview keep the previous print movement until the step 11 comparison. The case byline stays static. The header underline, original MAK logos, Inter and palette are unchanged.

## Measurements against ac2d87b

Chromium on localhost. Each pass sampled 120 frame intervals. The order was previous, revised, revised, previous. At 1366 × 850, focus alternated between the catalog and BonyanX every 30 frames with scrolling suppressed. At 390 × 844, emulated touch scrolled the row into view and back out.

| View | Previous p95 in ms | Revised p95 in ms | Previous frames over 25 ms | Revised frames over 25 ms |
| --- | --- | --- | --- | --- |
| Desktop | 16.8, 16.8 | 16.8, 16.8 | 1, 0 | 2, 4 |
| Touch | 16.7, 16.7 | 16.8, 16.7 | 2, 0 | 0, 1 |

No layout shifts were observed during these sequences. Desktop had more long frames in this small sample. The measurements do not establish a speed improvement. Combined Home HTML, JS and CSS grew from 93,345 to 93,455 bytes compressed separately at gzip level 6.

## Verification


From `experiments/bonyanx-annotation`, run `npm run build:static`, then `node tools/check-catalog.mjs`. Set `BROWSER_ENGINE` to chromium, firefox or webkit with the Playwright engines installed. `CHROMIUM_BIN` can select a local Chromium executable.

- All three engines passed. The cover moved 7.45 CSS px at 1366 px and 4.35–4.37 px at 390 and 320 px. Both printed shapes followed the cover within 0.1 px. The eight rear sheets and row text kept identical bounds. Drag cancellation, Tab, Enter, Back focus, reduced motion, forward and reverse emulated touch scroll, single tap and the case return passed.
- A WebKit drag to the top edge initially scrolled the viewport. The cancellation check now exits through the side gutter at the same height. Firefox returned an empty computed transform for the byline group. The final check compares its screen transform with its parent and checks for active animations. Firefox required a temporary writable home and the local test profile’s content sandbox disabled after tab startup failed on the read-only user namespace. WebKit used the local library path.
- Chromium passed `npm run test:interactions`, `npm run test:case-return`, `npm run test:reflow` (560 layout combinations and ten delayed starts) and `npm run test:release` (27/27 local URLs). The static build produced eight pages. A separate local check at 390 and 1440 px found zero axe violations across 16 scans and no flagged stops in 166 Tab presses. All 80 internal link occurrences resolved against the static pages with scripts disabled.
- Additional Chromium checks covered forced colors, ability labels, the case link without JavaScript, the existing 14.4-unit print movement in Work and the next-project preview, and all four comparisons at 320, 390, 820 and 1366 px. The study also passed keyboard, timing, reduced motion and emulated touch checks.

These were browser rehearsals. Physical phones, screen readers and first-time readers remain untested. No public deployment. Next in [step 09](../motion-plan.md), compare the rotating coffee dial with one short sweep to a fixed tick. Keep the cup still and the one-day brief visible.
