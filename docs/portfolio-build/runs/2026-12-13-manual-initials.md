# December 13 · Finding MAK in the name

Manual creative study on portfolio-ui-sprint after [c197bf1](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/c197bf1). [Draft PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) · [Plan](../motion-plan.md#creative-exploration) · [Download the comparison](../evidence/motion-plan/MAK-name.html)

On GitHub choose Download raw file and open the HTML. Select Still, Sweep or Initials. The controls and touch replay are for comparison only. The links go to the published site. The production heading stays selectable and tapping it has no action.

![The initials of Mohammad Ali Keshavarz turn Signal red](../evidence/motion-plan/MAK-initials.png)

## Decision

I revisited [Tom de Koning](https://www.tomdekoning.work/) and [Dominik Kostolnik](https://www.dkton.at/) in Chromium at 1366 × 850. The first page paired the large name with a work invitation. The second put the specialty together with the name and sent the first Tab to “Enter the experience”. See the [previous study](../../reference-study/skills/06-interaction-choices.md) and [MAK guidance](../brand-and-design.md#composition-and-motion). Keep the visitor free to go straight to work.

Still preserves the clean opening. Sweep repeats the diagonal from the portrait but passes over every letter. Initials shows how the logo relates to the full name. Hover the name or logo, or Tab to the logo. The three initials change color over 150 ms each, starting 45 ms apart. On exit all three reset together. The effect is decorative and adds no stop to the keyboard route. Reduced motion makes the change instant. The existing portrait and navigation interactions remain in place.

## Local checks

- The static build generated eight pages. The [name checks](../../../experiments/bonyanx-annotation/tools/check-name.mjs), interaction suite and reflow suite passed in Chromium. Reflow covered 560 combinations and nine delayed loads. The name check covered keyboard focus, pointer exit, reduced motion and touch emulation.
- The demo ran at 320, 390, 820 and 1366 px. Across the two actual builds the largest change in measured line width was 0.047 px. Line heights held. The static ZIP passed its archive integrity check.
- Home HTML, CSS and JavaScript grew by 192 bytes in total, measured separately with gzip level 6. No pointer listener or idle loop was added for the heading.
- Two local passes per version at 1366 × 850 alternated focus between Home and About every 24 animation frames over 96 intervals per pass. The order was baseline, candidate, candidate, baseline. Both versions recorded 16.7–16.8 ms p95 frame intervals with no observed layout shifts during these sequences. Four baseline intervals and one candidate interval exceeded 25 ms. This short trial does not establish a speed increase.

No public deployment, reader interviews or physical device checks. Next ask a reader what MAK stands for and continue with the How I work comparison.
