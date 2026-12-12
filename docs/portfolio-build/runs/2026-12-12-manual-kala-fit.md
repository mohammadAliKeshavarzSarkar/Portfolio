# December 12 · Fitting a catalog into an existing site

Manual implementation of [steps 02 and 03](../motion-plan.md) on `portfolio-ui-sprint` after the [direction study](2026-12-12-manual-motion-plan.md). The reference build is [e2079c4](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/e2079c4ee6f0ed53155f58acf760206b0cbc82c3). The public website has not changed.

[Downloadable comparison](../evidence/motion-plan/MAK-Kala-comparison.html) · [Draft PR 48](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/48) · [Live reference notes](../../reference-study/skills/06-interaction-choices.md)

On GitHub, choose **Download raw file** and open the saved HTML in a browser. Use **Compare both**, reset and try **Slow motion**. The comparison uses the two rendered rows and their styles with the scroll entrance disabled. The enlarged illustrations follow the computed transforms. The controls and enlargements belong to the review file only. Both project links lead to the published case.

![The former full-width rule and floating block above the new short accent and aligned block.](../evidence/motion-plan/kala-fit.jpg)

## What changed

Mohammad Ali [traced another developer’s code before adding a product catalog](../../professional-experience/README.md#bonyan-kala-chemie). In [the Home illustration](../../../experiments/bonyanx-annotation/src/gallery.css), the red block now moves down 44 SVG units into the existing grid. The other eight blocks keep their positions. The larger Work and previous-case illustrations retain their original responses for separate review.

Using the [MAK motion method](../brand-and-design.md#composition-and-motion), I held the endpoints and easing fixed and paused both CSS transitions at 160 ms, when the arrow finishes. At 1366 px, 1.30 CSS px of travel remained at 450 ms and 0.13 px at 220 ms. At 390 px, the gaps were 0.76 px and 0.08 px. I picked 220 ms to bring the two finishes close together without losing the last part of the movement.

Next I compared the moving line, no line and a fixed accent. At the same instant, the old rule had crossed 1,146 px on desktop and 327 px on the narrow screen. Removing it left most of the feedback at the far end of the row. The [new accent](../../../experiments/bonyanx-annotation/src/interactions.css) fades in over 160 ms at the left edge, matching the thumbnail width of 102.44 px or 60 px. All four secondary Home rows share the cue. On press it appears immediately. Keyboard focus keeps the full outline and reduced motion leaves the print still.

The action, return, project and [case preview](../../../experiments/bonyanx-annotation/src/case-navigation.css) arrows now use the same 70 ms press. The original Home press computed to 60 ms and the case arrow to 70 ms. This is a consistency choice. The primary action still points down, return points back and external links point out. The Compact switch keeps its independent state and timing.

## Cancellation and tests

Pressing a row and releasing outside could leave the previous illustration raised in Chromium because the link still held focus. On Home, keyboard focus now activates the art through `:focus-visible`. During a native drag in Firefox, the link retained `:active` after `dragend` even though the pointer had left. A fine-pointer rule now resets the art, accent and arrow when the pointer leaves a pressed row without visible focus. The [interaction suite](../../../experiments/bonyanx-annotation/tools/check-interactions.mjs) exercises that path, Tab, reduced motion and the separate Work behavior.

- From `experiments/bonyanx-annotation`, `npm run build:static` built eight pages. `npm run test:interactions` passed in Chromium 156, Firefox 159 and WebKit 27.2 on Linux. Use `BROWSER_ENGINE=firefox` or `BROWSER_ENGINE=webkit` for the alternate engines. Firefox used a disposable local profile and its content sandbox was disabled for the local test. WebKit used local runtime libraries.
- One earlier WebKit run reported a 64 px vertical difference during hover on the next-case link. Eight isolated checks across the reference and candidate using both direct pointer movement and Playwright hover showed steady bounds. The complete suite passed again. The original cause remains unconfirmed.
- On the first build, before the final Firefox cancellation rule, Chromium passed `npm run test:case-return` at 320, 390 and 1440 px, `npm run test:reflow` across 560 layout combinations and nine delayed-load checks. Sixteen axe scans at 390 and 1440 px reported no violations under the selected WCAG and best-practice rules. All 164 keyboard stops passed center-hit, size and visibility checks. With scripting off all 79 internal link destinations resolved. Rapid pointer reversals, forced-color focus, thumbnail widths and emulated touch entry and Back at 320, 390, 820 and 1366 px were also checked.
- The final static package contains 23 files with `index.html` at the root. All match the build byte for byte. `npm run test:release -- <local-site>/Portfolio/` verified all 27 local release URLs. The standalone comparison passed checks at 320, 390, 768 and 1366 px, including live reduced motion. Chromium confirmed that Inter was loaded.

## Motion cost

For each profile I alternated the reference and final build in three pairs. In each pass I centered the Home row, waited for fonts, then focused and blurred the link twice, changing state every 30 animation frames over 120 frame intervals. The phone profile used 4× CPU slowdown in Chromium. The desktop used native CPU speed. Combined JavaScript and CSS at gzip level 6 grew from 87,843 to 87,962 bytes, a 119-byte increase. No new runtime dependency or JavaScript interaction handler was added.

| Profile | p95 frame interval, previous / new | Intervals above 25 ms out of 360, previous / new | Longest interval, previous / new |
| --- | --- | --- | --- |
| 1366 × 850 | 16.8 / 16.7 ms | 1 / 1 | 83.4 / 50 ms |
| 390 × 844 | 16.7–16.8 / 16.7 ms | 3 / 0 | 33.4 / 16.8 ms |

No layout shifts were observed during the measured sequences. These short local runs cannot establish a speed improvement in the field.

## Next decision

Step 04 compares an immediate navigation underline with the existing animated one during scroll, keyboard navigation and Back. Leave the progress line, header height and section detection unchanged during that comparison. Ask a first-time visitor what the red block suggests before explaining it. Physical devices, spoken screen readers and reader interpretation remain unverified.
