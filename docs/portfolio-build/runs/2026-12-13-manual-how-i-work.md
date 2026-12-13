# December 13 · How I work

Manual step 06 on `portfolio-ui-sprint` after [the initials study](2026-12-13-manual-initials.md) at [6e7438e](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/6e7438e). [Draft PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) · [Motion plan](../motion-plan.md) · [Download the comparison](../evidence/motion-plan/MAK-approach.html)

![The How I work section with a link to Kala Chemie and the example beneath it](../evidence/motion-plan/MAK-approach.png)

## The decision

Keep the title in place while the reader moves from the portrait to a specific example. The rule stays still here too. The slash in the code symbol moves down and left into a pair of fixed brackets. It reaches its final size over the first 22% of the symbol’s path through the viewport. Scrolling back reverses the motion. The complete symbol is the default for reduced motion, forced colors and browsers without the required timeline support. The link, paragraphs and brackets stay in place relative to the section. No JavaScript runs the effect.

The [earlier study of Glinto](../../reference-study/skills/03-section-transition-patterns.md#glinto-maintain-a-reading-anchor) informed the decision to keep type still. The [MAK guidance](../brand-and-design.md#composition-and-motion) informed the comparison. Inter, the existing grid and the Paper, Ink and Signal colors stay in place. The code symbol is a new illustration. The original logos and the header underline are unchanged.

On GitHub choose **Download raw file** for the HTML and open it locally. All four versions share the revised copy. **Earlier title** moves the heading 14 px and draws the rule. **Still** gives a reference point. **Rule only** marks the section boundary. **Code slash** puts the only movement beside the example of reading code. I chose that version for review because the gesture relates to the work. The slider and enlarged symbol are review aids. Replay slows the movement and is disabled for reduced motion. The links lead to the published portfolio, which may be on an earlier revision.

## A separate copy choice

The old second paragraph named three briefs just above the project list. The new one uses [the Kala Chemie record](../../professional-experience/README.md#bonyan-kala-chemie) to explain what I did before adding a catalog page. I tried a link inside the sentence and a separate link. The separate link has a 44 px minimum height and keeps the focus outline clear of the paragraph.

[Home and the case return](../../../experiments/bonyanx-annotation/src/main.tsx) distinguish the new link from the Selected work row and the previous Home story experiment. Both browser Back and **Back to How I work** return focus to the example. Tab continues to **More about me**. The other four projects remain in Selected work.

## Local verification

In `experiments/bonyanx-annotation` I ran `npm run build:static`, [`node tools/check-approach.mjs`](../../../experiments/bonyanx-annotation/tools/check-approach.mjs), `npm run test:interactions`, `npm run test:reflow`, and `npm run test:case-return` and `npm run test:release` against the static files served under `/Portfolio/`.

- Chromium and WebKit passed the new forward and reverse checks at 1366 × 850 and 390 × 844, including keyboard, touch emulation, reduced motion, case focus and both ways back. Firefox could not open a test page. An isolated profile fixed the profile error, but the content process crashed after a read-only UID mapping error.
- Chromium passed the interaction and return suites, 560 layout combinations, 10 delayed bundle checks and 27 release URLs. The build generated eight pages. The static ZIP passed an integrity check.
- Chromium also passed text selection, forced colors, the collaboration and annotation variants and a tap with the view timeline support condition simulated as false. With JavaScript off the link opened the prerendered case. The browser Back action returned to Home.
- Across all eight pages at 390 and 1440 px, 16 axe scans reported no violations in the tested WCAG A/AA and best-practice rules. The keyboard sweep reached 166 visible stops. All 80 internal link destinations, including fragments, resolved in the static markup. The comparison worked at 320, 390, 820 and 1366 px with all four start and end states.
- The section measured 488 to 432 px at 390 px wide and 405 to 399 px at 1366 px wide, rounded to the nearest pixel. Home HTML, CSS and JavaScript together grew by 297 bytes with each file gzipped separately at level 6.

## Scrolling cost

Local headless Chromium, two passes per build at each size, in earlier, revised, revised, earlier order. Each pass tracked 96 frame intervals while scrolling into the section and back. No layout shifts were observed during the sweeps.

| Viewport | Earlier p95 in ms | Revised p95 in ms | Intervals above 25 ms, earlier / revised |
| --- | --- | --- | --- |
| 1366 × 850 | 16.8, 16.8 | 33.3, 16.7 | 4 / 6 |
| 390 × 844 | 16.7, 16.8 | 16.8, 16.7 | 1 / 2 |

To check the slower desktop pass, I repeated the revised page four times per state with only the slash animation toggled. Both states measured 16.7–16.8 ms p95. Four of 384 intervals exceeded 25 ms with motion and zero of 384 with it disabled. Check on a physical phone before drawing conclusions about performance.

These are browser rehearsals. There was no reader session, physical device test or deployment. Ask a new reader what I did before changing the code and where they would look for the full example. Next, keep the center of BonyanX still and compare the orbit group with one point aligning beside the service example.
