# December 13 · BonyanX on Home

Manual step 07 after [How I work](2026-12-13-manual-how-i-work.md) at [a3f7718](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/a3f7718). [Draft PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) · [Motion plan](../motion-plan.md) · [Interactive comparison](../evidence/motion-plan/MAK-orbit.html) · [Slowed replay](../evidence/motion-plan/MAK-orbit.gif) · [Home screenshot](../evidence/motion-plan/MAK-orbit.png)

## What to try

On GitHub choose **Download raw file** for the HTML, then open it locally. Switch between Still, All rings and One point. Hover the case link, switch the hover target to Service panel and try the same movement again. **Show finish** gives a direct comparison by keyboard or tap. The enlarged illustration, switches and replay belong only to the study. The links lead to the published portfolio, which can be on an earlier revision. The 6.5 second GIF samples the browser transitions at roughly half speed with pauses.

## Choice for review

The earlier Home rotated all 22 rings when the pointer crossed the article, even over the text. In the comparison the three versions share the updated copy and illustration. Still keeps every shape in place. Turning all the rings makes the pattern conspicuous. Turning one point gives it a destination. The white point lines up with the red marker beside **Example use**. The red center and orbit lines stay fixed relative to the card, including during entry.

I chose the case link as the trigger. In the separate service panel trial the illustration responded over noninteractive text. That could suggest the whole panel opens the case. This is a design judgment awaiting reader feedback. The service wording stays visible and selectable throughout.

| Input on Home | Response |
| --- | --- |
| Fine pointer over the case link or keyboard focus on desktop | Turn the satellite over 280 ms with cubic-bezier(.22,.68,.28,1). Release reverses it. |
| Narrow or stacked layout | From its starting angle of about −44°, the turn changes from 64° to 67° on smaller side-by-side layouts and 136° with the example below. These are approximate directions at normal text sizes. |
| Coarse pointer without hover | Use the middle half of the article’s entry into view. Scroll back to reverse. The link works at any point. Where view timelines are unavailable, the aligned position remains. |
| Reduced motion or forced colors | Show the aligned position immediately. Keep native navigation and visible focus. |

[Gallery CSS](../../../experiments/bonyanx-annotation/src/gallery.css) handles the effect without an event listener or animation loop. The [existing SVG illustration](../../../experiments/bonyanx-annotation/src/ProjectArt.tsx) gains a class on its outer point. A slightly larger white point and a dark edge keep it visible among the rings on Home. The directory retains its earlier treatment pending step 11. The case byline and original MAK logos stay static.

## Evidence and wording

The [BonyanX record](../../professional-experience/README.md#bonyanx) supports website design and front-end work. [Home](../../../experiments/bonyanx-annotation/src/main.tsx) now says “I helped design and build a website that explains BonyanX’s services.” This fit two lines at both 320 and 390 px. The dark panel identifies a company service and labels the English paraphrase. The illustration is editorial. Personal responsibility for the AI service or the specific example has never been established.

I revisited [Pradyumna Vishwanath’s Awwwards entry](https://www.awwwards.com/sites/pradyumna-vishwanath) and [portfolio](https://www.pradyumna-design.com/) in headless Chromium at 1366 × 850. Both returned 200 on an isolated public-page retry after Chromium rejected the local certificate chain. Tab reached Work. Enter revealed a list marked “12 projects” and left focus on Work. That supports keeping a direct keyboard route alongside the illustration. See the [earlier assessment](../../reference-study/skills/06-interaction-choices.md#pradyumna-vishwanath) and [MAK guidance](../brand-and-design.md#composition-and-motion).

## Browser rehearsals

All commands ran in `experiments/bonyanx-annotation` with the static files served locally under `/Portfolio/`.

- `npm run build:static` generated eight pages. The first candidate passed the Chromium interaction, case return and reflow suites, including 560 layout combinations and 10 delayed starts. The initial WebKit check found a stationary point on hover. Replacing the nested negative selector with separate positive hover and focus selectors fixed it.
- After rebuilding, [`node tools/check-orbit.mjs`](../../../experiments/bonyanx-annotation/tools/check-orbit.mjs) passed in Chromium and WebKit. At 320, 390, 688, 689, 768 and 1366 px the final angle was within 3° of the example marker. The hub, ring transform and link bounds held. Keyboard navigation, Back, touch scrolling in both directions, tap and reduced motion passed. Chromium also passed forced colors, the unchanged directory rotation, the case byline and case navigation with JavaScript off.
- On the final build, 16 Chromium axe scans across all eight pages at 390 and 1440 px reported no violations in the selected WCAG A/AA and best-practice rules. The keyboard sweep reached 166 visible stops. All 80 internal destinations resolved in the static markup. `npm run test:release` matched all 27 URLs. The ZIP passed its integrity check.
- The comparison passed all three start and end states at 320, 390, 820 and 1366 px. Both pointer targets, Tab, reduced motion and an emulated touch on Show finish worked.

## Cost

Home HTML, JavaScript and CSS grew from 93,153 to 93,345 bytes combined, measured individually with gzip level 6. For each viewport, local Chromium ran the prior and final builds twice each in prior, final, final, prior order. Each pass measured 120 animation frame intervals. Desktop alternated focus between Selected work and the case link every 30 frames. Touch emulation scrolled through the card and back.

| Viewport | Prior p95 in ms | Final p95 in ms | Intervals above 25 ms, prior / final |
| --- | --- | --- | --- |
| 1366 × 850 | 16.7, 16.7 | 16.7, 16.7 | 2 / 1 |
| 390 × 844 | 16.7, 16.7 | 16.7, 16.8 | 0 / 2 |

No layout shifts were observed during the sequences. These local results support no claim of faster performance. Firefox, physical phones, assistive technology and first-time readers remain untested this pass. No public deployment.

**Next decision.** Ask a reader what Mohammad Ali did on the website and which service belongs to BonyanX. In step 08 compare a single Poushesh Caspian catalog sheet settling into alignment with the current moving marks.
