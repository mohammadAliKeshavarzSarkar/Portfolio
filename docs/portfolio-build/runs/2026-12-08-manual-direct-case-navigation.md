# December 8, 16:32 · Give direct case visitors a clear onward link

This manual run started at 16:32 Asia/Tehran. On the previous build, opening any of the five case URLs without a source parameter produced a footer link labeled **Back to featured project** or **Back to selected work**. Those labels imply a previous visit to Home, which may be the wrong expectation for a link opened directly.

All five clean case URLs now offer **View all projects** in the footer. The directory focuses the entry for the case the visitor just opened so they can keep browsing from a recognizable point. New Home links record their origin so explicit Home returns still work. Previously generated links for the Home comparisons can still restore their comparison settings and the originating link. [Baseline at 16:00](2026-12-08-1600.md) · [Earlier case navigation research](2026-12-08-0800.md) · [Case footer source](../../../experiments/bonyanx-annotation/src/main.tsx)

## Verification

- The TypeScript and Vite production build and all 110 Chromium reflow checks passed.
- The extended case-return suite tested all five direct URLs at 320, 390, and 1440 CSS px. All 15 activations focused the matching entry in All projects. The 390 px profile used emulated touch and reduced motion. The other profiles used keyboard activation.
- The nine existing BonyanX return paths passed. Checks also verified the existing fallback for an unrecognized source and focus restoration for a legacy Kala Chemie Home comparison link.
- The change affects link destinations and focus restoration. Case copy, motion, and branding were outside this comparison. No reader sessions took place.

In a first-time reader check, start with a clean case URL and ask the reader to find a second relevant project. Observe whether they choose the directory, the named next case, or the header.
