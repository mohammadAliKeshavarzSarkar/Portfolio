# December 12 · Keeping your place in the portfolio

Manual [step 04](../motion-plan.md) on `portfolio-ui-sprint` after [5fc0ba7](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/5fc0ba79882e33609f112928162e5bf9a4e2c823). The [earlier review](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/48) merged before this step was pushed on December 13. The merge had the same tree as the reference build. No deployment or change to the public site.

[Download the About comparison](../evidence/motion-plan/MAK-navigation.html) with **Download raw file** on GitHub. Open it in a browser, scroll to Contact, hover or focus About and switch between Earlier and Updated. Try Dark mode and scroll back up. The study uses the prerendered About content, an embedded 640 px editorial portrait, Inter and the two header treatments. The controls and simplified section observer belong to this study only. About and Contact stay in the file. Other destinations open the published portfolio or LinkedIn. Use the React build for testing history.

![Three header captures with Contact in view and the pointer over About. Earlier both links had red rules. Updated, Contact has a red point and About has a thin line.](../evidence/motion-plan/MAK-navigation.png)

## Which section am I reading?

The [reading navigation study](../../reference-study/skills/04-reading-navigation.md) compared the stable navigation on Raha Salimi’s and Brittany Chiang’s portfolios with Tom de Koning’s moving navigation. I kept our header geometry, progress line and section detection fixed for the initial comparison, following [MAK motion guidance](../brand-and-design.md#composition-and-motion). These observations come from local browser rehearsals.

1. **Timing.** In Chromium at 1366 × 850 and 390 × 844, I scrolled About to Contact and sampled both rules when `aria-current` changed. The previous mark was still full width on About. Pausing the 160 ms transitions at 80 ms showed 32% on About and 68% on Contact. Disabling only that transition left the destination fully marked at the first sample.
2. **Meaning.** With either timing, hovering About while reading Contact still produced two identical red rules. I compared a triangle alone with a triangle on a short rule. I chose the latter because the base identifies the full label and the point echoes the monogram. The [CSS](../../../experiments/bonyanx-annotation/src/interactions.css) gives the current destination a fixed Signal point and a 2 px rule. Other links receive a thin text-colored line. Keyboard focus keeps the outline, reduced motion removes travel, and forced colors uses a double underline. The progress line still measures page position.
3. **Clearance.** At 320 px and 200% root text, the first point reached into the last line of “All projects” by 4 px. Allowing 10 px above and below wrapped labels gave it 5.4 px of clearance. The enlarged header grew from 280 to 299 px here and scrolls away. Default heights stayed at 96 px on the 320 and 390 px samples and 80 px on the 820 and 1366 px samples.

Inter, the original monograms, and the Paper, Ink and Signal tokens are unchanged. Signal measures 3.48∶1 on Paper and 4.68∶1 on Ink. The text pair measures 16.32∶1. The marker is CSS and leaves all source SVGs intact.

## Back and Forward

- On the reference build, both the Selected work link and Explore my work changed the URL back to Home on Back, but left the heading focused and the page 1,271 px down on desktop or 1,578 px down on the phone profile. Home uses manual history restoration. The [jump handler](../../../experiments/bonyanx-annotation/src/readingNavigation.ts) now saves the link and offset on the unfragmented Home entry before the native jump. [Home](../../../experiments/bonyanx-annotation/src/main.tsx) restores them on Back. Forward returns to the heading. Tab continues to BonyanX.
- I also reproduced lost focus on returning from About, from Selected work on About and from the monogram on a case page. Cross-page header links now participate in the existing departure logic. Local fragments keep their own history behavior.
- Chromium delivered a late smooth-scroll frame during an immediate Back, leaving the page at 282 px after returning to 240 px. The final implementation checks once on the next frame, only while the same link still has focus on unfragmented Home. An interruption test exercised two links, starting positions of 0, 125 and 240 px, delays of 0, 20, 45, 95 and 160 ms, and two widths. All 60 restored the link and exact offset through the last three of five sampled frames.

## Checks

From `experiments/bonyanx-annotation`, `npm run build:static` type-checked the React source and built eight pages. The static ZIP has 23 files with `index.html` at its root. Each matched the build byte for byte. `npm run test:release -- <local-site>/Portfolio/` matched 27 of 27 local release URLs.

- [Interaction suite](../../../experiments/bonyanx-annotation/tools/check-interactions.mjs) via `npm run test:interactions` passed on Linux with Chromium 156, Firefox 159 and WebKit 27.2. The added checks cover keyboard and reduced-motion touch emulation, a 240 px departure, Back, Forward, immediate interruption, reversed scrolling and Contact state with About hovered. Firefox used a disposable local profile without its content sandbox for local testing. WebKit used local runtime libraries.
- [History](../../../experiments/bonyanx-annotation/tools/check-case-return.mjs) and [reflow](../../../experiments/bonyanx-annotation/tools/check-reflow.mjs) ran in Chromium via `npm run test:case-return` and `npm run test:reflow`. Case returns passed at 320, 390 and 1440 px. The reflow tests passed 560 combinations including the new bounds checks on navigation labels, plus nine delayed-bundle checks. At 390 and 1440 px, 16 axe scans reported no violations under the selected WCAG and best practice rules. All 164 keyboard stops passed the geometry checks. With scripts disabled, all 79 internal links resolved.
- The standalone study was tested at 320, 390, 768 and 1366 px over local HTTP. Its font and images loaded without external requests. Version switching preserved scroll. Both surface modes and a live switch to reduced motion worked. This environment blocks direct Chromium file navigation.
- No physical devices, spoken screen readers, field telemetry or first-time reader interviews were involved.

## Scroll measurements

Three pairs per profile in local Chromium. Each pass scrolled from the start of About to Contact and back twice over 120 animation-frame intervals. I alternated the order of the builds between pairs. The 390 px profile used 4× CPU slowdown. The desktop used native speed. The table shows the earlier and final builds in that order.

| Profile | Range of p95 frame intervals | Intervals over 25 ms per 360 | Longest interval |
| --- | --- | --- | --- |
| 1366 × 850 | 16.7–16.8 / 16.7–16.8 ms | 1 / 0 | 100 / 16.8 ms |
| 390 × 844 | 16.7–16.8 / 16.7–16.8 ms | 5 / 7 | 100 / 100 ms |

No layout shifts were observed in the scroll sequences. Combined CSS and JavaScript at gzip level 6 grew from 87,962 to 88,160 bytes (+198). An earlier run overlapped a second browser launch and one throttled pass reached a p95 of 33.4 ms. The table uses an isolated rerun on the final bundle. The short trials show variability on the throttled profile and do not establish a speed gain.

## Next decision

Ask a reader which section is current while the pointer is over a different link. For step 05, compare the portrait’s 700 ms diagonal entrance with a shorter version at the same name timing. Then hold the photo still and test feedback on the caption alone.
