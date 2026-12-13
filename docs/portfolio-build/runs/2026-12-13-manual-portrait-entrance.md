# December 13 · A portrait with a visible invitation

Manual [step 05](../motion-plan.md) on `portfolio-ui-sprint`, starting at [102510b](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/102510b97e265284d1f09f053a718260d05829cd). [Draft PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) contains this step and [the navigation update](2026-12-12-manual-reading-navigation.md). The public site is unchanged.

[Compare the two openings](../evidence/motion-plan/MAK-portrait.html) · [View the frames](../evidence/motion-plan/MAK-portrait.jpg)

On GitHub, choose **Download raw file** for the HTML and open the saved file in a browser. Set the slider to **270 ms**, switch versions, then try **Replay**. At the end, hover or Tab to the portrait. The study uses the Home introduction, a 640 px copy of the approved editorial portrait and the compiled CSS with the earlier treatment available for comparison. It shortens the outer spacing and omits the facts below. Timing controls are for review only. The links lead to the published site. With reduced motion the study keeps the resting composition and hides playback controls.

![Earlier and updated portraits at 270 ms, followed by the updated caption on hover. Both eyes and About me are visible in the second frame.](../evidence/motion-plan/MAK-portrait.jpg)

## What changed

The [Awwwards studies](../../reference-study/skills/06-interaction-choices.md) raised two questions. How early can a visitor identify the person and their role? Can they choose a destination during the opening? I used the [MAK comparison method](../brand-and-design.md#composition-and-motion) and held the typography, image, grid and easing fixed for the timing trial.

- **Timing.** At 270 ms the 700 ms diagonal still crossed the face. At 540 ms duration both eyes were clear by the same sample. At 440 ms very little of the diagonal remained. I chose 540 ms to end with the first name line. The second line keeps its 70 ms delay. This is a design judgment from captured frames.
- **Invitation.** Shortening the effect still covered “About me” during the first part of the entrance. I moved the caption above the diagonal. The whole portrait remains a single link. On hover and keyboard focus a small Signal corner echoes the diagonal while the arrow moves for 160 ms. Press uses the shared 70 ms timing. The old zoom took the photo from 407.33 to 421.58 px wide at 1366 px and from 343.22 to 355.23 px at 390 px. Both widths now hold on hover. Inter, the source monograms, Paper, Ink and Signal are unchanged.
- **Return.** Re-enabling motion after a reduced-motion change restarted the name and portrait on the previous build. The [opening script](../../../experiments/bonyanx-annotation/index.html) clears the entrance flag on a motion preference change, page departure or fragment change. [React](../../../experiments/bonyanx-annotation/src/main.tsx) skips an expired entrance when mounting late. The [CSS](../../../experiments/bonyanx-annotation/src/gallery.css) keeps a static corner for reduced motion and a system-colored underlined caption with no diagonal in forced colors.

## Checks

From `experiments/bonyanx-annotation`, `npm run build:static` type-checked and produced eight pages. All 23 files in the static ZIP matched the build byte for byte, with `index.html` at the root. `npm run test:release -- <local-site>/Portfolio/` matched all 27 local release URLs.

- [Interaction checks](../../../experiments/bonyanx-annotation/tools/check-interactions.mjs) via `npm run test:interactions` passed in Chromium 156, Firefox 159 and WebKit 27.2 on Linux. The new checks cover the caption layer, name timing, stable photo bounds, hover exit, Tab, Enter, changing motion preference and Back. Firefox used a disposable local profile with the content sandbox off for local testing. WebKit used local runtime libraries.
- In Chromium I paused the actual CSS entrance at 60 ms. A tap on each link at 320 and 390 px, and Enter at 1366 px, reached About or Selected work. Back restored the initiating link. Direct work fragments skipped the entrance. Keyboard focus and the underline remained visible in forced colors.
- `npm run test:reflow` passed all 560 layout combinations and nine delayed-bundle checks. Sixteen axe scans at 390 and 1440 px reported no violations for the selected WCAG and best practice rules. All 164 keyboard stops passed geometry checks. All 79 internal links resolved with scripting disabled.
- The study ran over local HTTP at 320, 390, 768 and 1366 px. The 270 ms comparison, playback, embedded images and Inter, and live reduced-motion switch passed. Physical devices, spoken screen readers and reader comprehension remain untested.

## Performance observations

Three paired local Chromium visits per profile with caching disabled. Order was earlier then updated, updated then earlier, earlier then updated. No network throttling. The JavaScript, CSS and Home HTML together grew from 91,992 to 92,146 bytes at gzip level 6. No new runtime dependency or image request.

| Profile | Earlier largest contentful paint, ms | Updated largest contentful paint, ms | Largest observed layout shift sum, earlier / updated |
| --- | --- | --- | --- |
| 1366 × 850, native CPU | 1088, 196, 192 | 332, 260, 208 | 0.0020 / 0 |
| 390 × 844, 4× CPU slowdown | 776, 564, 444 | 340, 628, 492 | 0.00061 / 0.00061 |

The 540 ms value describes the CSS duration. Some throttled visits yielded only five frame intervals in the first 900 ms, and the updated build recorded a 433 ms p95 interval in one such visit. The samples are too variable to claim a loading speed improvement. Check the opening on a physical lower-powered phone before release.

## Next decision

For step 06, hold the copy and the small rule fixed. Compare the current “How I work” heading movement with a still heading while scrolling both ways. Ask a reader which example they remember about working in an inherited codebase. The checks above are browser rehearsals.
