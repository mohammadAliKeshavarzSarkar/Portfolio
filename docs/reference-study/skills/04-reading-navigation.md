# Motion study 04 · Keeping your place while reading a case

> [December 14 review](../../../skills/mak-portfolio/review.md) · The walkthrough below describes an earlier build. On the December 14 baseline the How I work heading stays still and the row accent fades at a fixed width. Check focus and destination independently of the animation.

**Visitor task** — Start on Home, find an example of collaboration on a product catalog, open the case and return to the same row. From anywhere in that task, find Contact.

## What stayed within reach

In a 1366 × 850 Chromium viewport on December 12, I compared the top of each page with a second sample after a wheel input of 880 CSS pixels. These are observations of the live pages under test. A wheel delta does not guarantee the same travel on each site.

| Page | Observation | Decision for MAK |
| --- | --- | --- |
| [Previous Pages release](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/089cfa8) | The portfolio header moved from 0 to −880 px. A visitor between the intro and the project list lost the direct Contact link. | Keep the four destinations available while reading when the viewport has room. |
| [Raha Salimi](https://raha-salimi.vercel.app/) | The fixed header stayed 24 px from the top. | Hold one navigation position and use the same grid as the body. |
| [Tom de Koning](https://www.tomdekoning.work/) | The navigation moved from 736 px to the top as the opening gave way to work. | Let the active underline move between destinations. Keep the tap targets still. |
| [Brittany Chiang](https://brittanychiang.com/) | The side navigation stayed at 312 px as the right column moved. | Use a horizontal reading line to show progress without taking a column away from the case. |

I also checked [Dennis Snellenberg’s Awwwards entry](https://www.awwwards.com/sites/dennis-snellenberg-portfolio) and [his portfolio](https://dennissnellenberg.com/). The heading and links loaded, but the document scroll position stayed at zero in both samples. That probe cannot establish how the page moves. The earlier [section study](03-section-transition-patterns.md) covers other ways to hold context, including Glinto and AW Media.

## Try the sequence

1. **Orient.** Scroll by hand to How I work. The line under the header measures progress through this document. A short Signal rule introduces a new section. Its heading settles by up to 14 px at the default text size. The paragraph stays still.
2. **Choose.** Use Explore my work. The native fragment puts the Selected work heading below the header. The next Tab reaches BonyanX. Hover or focus the Poushesh Caspian row. Its rule extends and the arrow moves, with the entire row available as one link.
3. **Inspect.** Open the row from the description. The role stays visible above the case title. Compare the brief with the contribution, then use Back. The originating link should regain focus at the previous scroll position.
4. **Repeat with reduced motion.** Check the same destinations with no interpolation. The current location, directions, text and focus indicators remain. Try 200% text or a short landscape viewport. The header should scroll away if it would take over a fifth of the screen.

## Keep the comparison honest

Hold the route, viewport and input constant. Sample the start, midpoint and end of the same section, then reverse direction. Check the line and heading independently of link hit areas. Disable motion and repeat. A scroll animation can be technically smooth even if a reader cannot explain the project. Use the [reader tasks](../../portfolio-build/journey-and-content.md#first-time-reader-pilot-on-the-live-portfolio) to investigate comprehension separately.

I dropped an experimental 180 ms crossfade between documents. Captures showed overlapping titles at the exact moment the reader needed to identify the new case. The heading mark gives the destination a single focal point. A second experiment with global scroll padding moved the page when a sticky link took keyboard focus. Spacing now belongs to the content targets.

## Sources and implementation

- MAK University System [design learning](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-learning/SKILL.md) and [motion](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-motion/SKILL.md) informed the stable focal point, reversible sequence and static comparison.
- [Atlassian motion](https://atlassian.design/foundations/motion) informed the distinction between immediate control feedback and a longer change of context. The 60 ms press, 160 ms arrow and 280 ms project rule were choices in this study. **December 14 update** — [the later shared controls](../../portfolio-build/motion-plan.md) use a 70 ms press and a fixed-width accent. Recheck the linked CSS before reusing timings.
- [MDN scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) and [cross-document transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition) informed the implementation and discarded experiment.
- [CSS](../../../experiments/bonyanx-annotation/src/interactions.css) · [Navigation](../../../experiments/bonyanx-annotation/src/readingNavigation.ts) · [Browser checks](../../../experiments/bonyanx-annotation/tools/check-interactions.mjs)
