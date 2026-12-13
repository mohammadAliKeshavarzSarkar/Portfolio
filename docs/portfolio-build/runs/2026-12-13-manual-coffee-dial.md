# December 13 · Ghahveh Khavarmiane on Home

Manual step 09 follows the [catalog cover](2026-12-13-manual-catalog-sheet.md). [PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) merged before this pass. Its merge commit and sprint commit [40bc2b1](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/40bc2b1201e5b719f2b64d5a24e68adddee0a643) had identical trees. I used the latter for the comparison.

[Motion plan](../motion-plan.md) · [Interactive comparison](../evidence/motion-plan/MAK-dial.html) · [Slow replay](../evidence/motion-plan/MAK-dial.gif) · [Home screenshot](../evidence/motion-plan/MAK-dial.png)

## What to try

On GitHub choose **Download raw file** on the comparison HTML and open it locally. Try Still, Dial, 15° and 30° at the same speed. Then leave 30° selected and change the duration. Hover or Tab to the project link, or choose **Show finish** to hold the final pose. The two illustrations show the same movement at different sizes. The controls and enlarged view belong to the comparison. The links go to the published portfolio, which can be on an earlier revision.

## Why this gesture

The [professional record](../../professional-experience/README.md#bonyan-ghahveh-khavarmiane) describes a coffee cup manufacturer, a one-day deadline and the decision to prioritize essential pages. The introduction now reads “Design and build a coffee cup maker’s site in one day.” It connects the cup to the client and puts the constraint in the text. The illustration is original portfolio artwork. It makes no claim about how the client website looked.

I chose **30° in 200 ms**. At the end of the earlier 28° dial rotation, one set of hour marks almost replaced the next. With the dial held still, a Signal triangle can move from 11 to the stronger mark at 12. The 15° version starts between hour marks. Larger sweeps brought the pointer too close to the cup rim. At the 60 px thumbnail size, the 30° movement gave the triangle room to travel while keeping both endpoints clear. I preferred the shorter timing because it finishes close to the link arrow. The pointer stops and never counts down.

This follows the [MAK motion exercise](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-motion/SKILL.md) of fixing an anchor and comparing one variable at a time. The 15° and 30° trials hold the illustration, timing and easing constant. The [earlier Awwwards study](../../reference-study/skills/05-project-motion.md#what-transferred) informed the stable frame and the pairing of an image with its caption. The 45° edges echo the monogram. The source logos, Inter, Paper, Ink, Signal and header underline are unchanged.

## Implementation

- [ProjectArt](../../../experiments/bonyanx-annotation/src/ProjectArt.tsx) adds one decorative SVG path. [Gallery CSS](../../../experiments/bonyanx-annotation/src/gallery.css) shows it on Home. The cup and 48 ticks hold still, including during entry. No new script, timer or animation library runs the gesture.
- Hover or keyboard focus on a fine-pointer device turns the triangle clockwise. Moving away reverses the transition from its current position. On supported touchscreens, entering the viewport drives the sweep in either direction. A single tap opens the case immediately.
- Reduced motion, forced colors and touch without view timelines keep the pointer at 12. Work and the Kala Chemie next-project link retain the earlier dial motion pending the comparison across all five projects in step 11. The case byline stays static.

## Browser checks


Run `npm run build:static` in `experiments/bonyanx-annotation`, then `node tools/check-dial.mjs` with `BROWSER_ENGINE` set to chromium, firefox or webkit. `CHROMIUM_BIN` can select an installed Chromium. [The dial check](../../../experiments/bonyanx-annotation/tools/check-dial.mjs) measures each tick at both ends using its SVG transform. An earlier check inferred the endpoint from a rectangle around a vertical line and failed in Firefox.

- All three engines measured 14.80 CSS px of tip travel at 1366 px and 8.67 px at 390 and 320 px. The tip finished centered under the top tick within 0.1 px. The 48 marks, cup, heading, summary and link kept their positions. Drag cancellation, Tab, Enter, Back focus, reduced motion and a single tap into the case and back passed.
- With emulated touch at 390 × 844, the triangle was between −9.36° and −9.57° halfway through entry and reached 0° once the row was visible. Reversing the scroll to halfway reproduced each engine’s earlier angle. The existing catalog checks also passed in Chromium after the shared touch rule changed.
- A separate Chromium test stretched the transition for sampling. Thirty interrupted focus changes reversed from the current angle. Clicking the link with the transition paused at 30% and again at 50% opened the case directly. Forced colors, reduced-motion touch, the ability-first heading, script-free navigation and the earlier 28° dial rotation in Work and the Kala Chemie preview passed. The offline study passed at 320, 390, 820 and 1366 px. Its 7.8 s replay samples all three moving options with pauses.
- Delaying Inter in Chromium kept the row’s width and height unchanged at 320 × 640, 390 × 844, 844 × 390, 820 × 1180 and 1366 × 850. The title used weight 650 and the summary 400. Total page layout shift during font checks ranged from 0 to 0.00136. All five profiles could open the case and return to the focused link.
- The eight-page build passed `npm run test:case-return`, `npm run test:reflow` (560 layout combinations plus 10 delayed starts) and `npm run test:release` against all 27 local release URLs. The ZIP matched the build, including 118 local references in markup and CSS. At 390 and 1440 px, 16 Chromium axe scans reported zero violations and 166 Tab presses raised no visibility or focus flags. All 80 internal links resolved against the static pages with scripts disabled.
- The full `test:interactions` suite passed in Chromium 156, WebKit 27.2 and Firefox 159. The first concurrent WebKit run failed the existing portrait entrance timing and layer assertion. The same test passed in isolation without edits. The entrance can already have finished when React mounts after 610 ms. The precise cause of that first failure was not established. WebKit used the local library path. Firefox used a disposable profile with its content sandbox disabled for local-only testing because of the read-only user namespace.

## Local cost

Compared with 40bc2b1, the Home HTML, JS and CSS grew from 93,455 to 93,618 bytes when compressed separately at gzip level 6. The offline study, replay and screenshot are outside the website package. The upload ZIP was tested with its index at the root.

Each Chromium pass on localhost sampled 120 frame intervals with other browser checks stopped. Three pairs alternated the order of the two builds. Desktop focus moved between the coffee case and BonyanX every 30 frames without scrolling. The emulated touch profile scrolled the row into view and out again.

| Profile | Build | p95 in ms, three runs | Frames over 25 ms per run | Longest frame in ms | Largest shift sum |
| --- | --- | --- | --- | --- | --- |
| Desktop 1366 × 850 | Previous | 16.7, 16.8, 16.7 | 1, 1, 0 | 83.3 | 0 |
| Desktop 1366 × 850 | Revised | 16.8, 16.7, 16.8 | 2, 1, 2 | 66.7 | 0 |
| Touch 390 × 844 | Previous | 16.7, 16.7, 16.8 | 2, 0, 0 | 66.8 | 0 |
| Touch 390 × 844 | Revised | 16.8, 16.8, 16.8 | 1, 0, 1 | 50.0 | 0 |

The revised desktop build had five frames over 25 ms across 360 intervals, compared with two previously. The three touch passes totaled two per build. All measured sequences had zero layout shifts. The small number of long frames warranted a second comparison with only the pointer movement disabled.

Three more desktop pairs on the revised build recorded one long frame with the sweep enabled (83.3 ms) and three with the pointer held at 12 (maximum 50.0 ms). The p95 stayed between 16.7 and 16.8 ms. The higher count did not repeat. These local runs establish neither a speed gain nor a consistent slowdown.

## Decision and limits

Keep the short sweep on Home for review. These are engineering checks and a design judgment. A physical phone, a spoken screen reader and first-time readers remain untested. Ask a reader what the deadline applied to and which decisions Mohammad Ali made. If the triangle feels like a timer, keep it still. No deployment.

Next, compare the moving rules beside the fixed T in ToolGostar with a version in which they settle on a shared left edge. Keep all actual text still.
