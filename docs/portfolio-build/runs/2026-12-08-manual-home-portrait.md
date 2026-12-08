# December 8 · Compare the primary portrait on Home

The editorial portrait now has a comparison route. On desktop it sits beside the name, role, and introduction. On phones it follows the first two actions. The original framing is preserved. The existing text-first Home route remains the default. Both comparison routes use the same copy, cases, and links, and case returns retain the assigned treatment. [Brand plan](../portrait-and-logo-plan.md) · [Desktop and phone captures](../evidence/brand-portraits/home-portrait-comparison.jpg)

| Treatment | Start route |
| --- | --- |
| Text-first comparison | `/?labels=abilities&journey=story&intro=split` |
| Editorial portrait comparison | `/?labels=abilities&journey=story&intro=split&portrait=editorial` |

## Layout and delivery

- At 390 × 844 CSS px, the first action bottom stayed at 387 px. The portrait began at 411 px, and the story heading moved from 845 to 1,212 px. At 320 CSS px with 200% root text, the first action stayed at 1,229 px and required scrolling in both treatments.
- At 1440 × 1000 CSS px, the portrait sits to the right of the introduction. The first action bottom moved from 524 to 653 px and remained in the initial viewport. At 200% root text it moved from 771 to 858 px. No horizontal overflow occurred in the six paired layout profiles.
- The four responsive WebP files preserve the original square framing. Chromium requested one portrait asset on the portrait route and zero on the text-first route. The 390 CSS px test at device pixel ratio 2 used 45,062 bytes after adding a 768 px source, down from 69,282 bytes in the first prototype. The 1440 CSS px profile at the same pixel ratio used 69,282 bytes.

## Browser verification

The static production build, 150 Chromium reflow checks, and case-return suite passed. Both comparison routes completed the Kala Chemie round trip and restored focus to the story link at 390 and 1440 CSS px. Input used emulated touch and keyboard respectively, with reduced motion enabled. Alt text identifies whose portrait appears.

## Lab loading comparison

Five cold-cache loads per treatment and viewport used Chromium, simulated 40 ms latency, 1.6 Mbps download, and 2× CPU slowdown. Measurements include the static release HTML and the JavaScript that selects the comparison route. These are local lab results.

| Viewport | Median LCP without portrait | Median LCP with portrait | Maximum CLS, both treatments |
| --- | ---: | ---: | ---: |
| 390 × 844 | 0.43 s | 1.24 s | 0.0007 |
| 1440 × 1000 | 0.39 s | 0.41 s | 0.0124 |

The portrait was the largest painted element at 390 CSS px. The name heading remained the largest painted element at 1440 CSS px. No high fetch priority override was applied.

No first-time readers took part. The next decision is whether the portrait’s personal introduction justifies the extra scroll and image load on phones. Compare first-time reactions on Home with a placement on About before choosing a public default.
