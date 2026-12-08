# MAK identity for the portfolio

The [FRAME guidebook](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/design/frame-guidebook.md) documents the shared identity and presentation-specific production rules. These web decisions apply that identity to the React portfolio.

| Topic | Web decision | Verification |
| --- | --- | --- |
| Artwork | Use the [five supplied SVGs](../../assets/brand/README.md). Start with the dark monogram on light surfaces and the supplied inverse on dark surfaces. Compare the horizontal lockups where the full name is useful. Preserve original geometry, color, aspect ratio, and clear space. | Inspect the live-lettered SVGs in-browser with the fonts actually available. Check both backgrounds and narrow header widths. Keep the compact monogram available if a horizontal export renders poorly. |
| Latin type | Use Inter as the primary English typeface, carrying over the confirmed MAK/FRAME type choice. Use Regular, Medium, SemiBold, and Bold as the hierarchy requires. Source licensed web fonts, keep a fallback stack, and avoid unnecessary fonts or weights. | Check computed font and weight, line breaks, loading behavior, and layout shifts at 320, 390, and 1440 CSS px. |
| Persian type | A companion typeface remains open. Any Persian content needs glyph coverage and explicit language and direction handling. | Verify joining, punctuation, mixed Latin/Persian order, and fonts in the actual page. |
| Color | Start from Paper `#F5F3EE`, Ink `#161616`, and Signal `#E64B3C` as working UI tokens. Use Ink for ordinary text and Signal for restrained emphasis. The original SVG fills are preserved. | Check contrast on final backgrounds for body text, focus, and interaction states. Keep information available through text, shape, or position as well as color. |

## Composition and motion

Use a responsive grid, repeatable spacing, and a clear focal point for each passage. Test readability and content hierarchy across phone and desktop widths. Treat the guidebook’s slide dimensions and point sizes as presentation guidance.

Apply the [MAK design-learning workflow](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-learning/SKILL.md) and [motion guidance](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-motion/SKILL.md) through small comparisons. Define what the visitor should notice, change one variable where practical, and compare the ordinary and reduced-motion states. Keep content readable, landmarks stable, and the same actions available to touch and keyboard users. Document sources, the decision, and what was observed in the target browser.

For any requested presentation or PDF, use the relevant FRAME production workflow and inspect the actual exported file. Use the portfolio’s corrected professional records for personal facts and the MAK source-integrity guidance for citations and attribution.

[Portrait and logo placement plan, browser samples, and implementation order](portrait-and-logo-plan.md)
