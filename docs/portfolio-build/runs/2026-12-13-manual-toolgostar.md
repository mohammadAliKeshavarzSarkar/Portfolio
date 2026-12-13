# December 13 · ToolGostar on Home

Manual step 10 follows [the coffee dial](2026-12-13-manual-coffee-dial.md) at cf491b4. [PR 50](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/50) · [Comparison](../evidence/motion-plan/MAK-toolgostar.html) · [Replay](../evidence/motion-plan/MAK-toolgostar.gif) · [Home](../evidence/motion-plan/MAK-toolgostar.png)

Download the HTML and open it locally. Compare Still, Slide, Inset and Align. Use Show finish or hover or Tab to the link. The large version and controls are for review only. The project link opens the published version, which can be older.

## Decision

The [brief](../../professional-experience/README.md#toolgostar) called for a formal, text-focused site. Slide moved all ten lines away from the guide. Inset brings three lines back from 18 units in. Align starts those lines flush right and moves them 37 units to the left guide. I chose Align at 220 ms because both ends have an exact margin and the shorter motion is easy to miss at phone size. This is a design judgment. Ask a reader what the illustration suggests about the brief.

Following the [MAK motion method](../brand-and-design.md#composition-and-motion) and [project recognition study](../../reference-study/skills/05-project-motion.md), keep the T, red dot, seven long rules and actual text fixed. The [CSS](../../../experiments/bonyanx-annotation/src/gallery.css) uses native transitions and a reversible touch scroll timeline. Reduced motion and touch without timeline support show aligned lines. The gallery and previous case retain the prior treatment until step 11. No changes to the logo, font, palette or header.

## Local verification

From experiments/bonyanx-annotation run npm run build:static, then node tools/check-toolgostar.mjs with CHROMIUM_BIN set to the local Chromium executable. The [test](../../../experiments/bonyanx-annotation/tools/check-toolgostar.mjs) measured 7.90 px travel at 1366 and 4.63 px at 390 and 320. All ten lines shared the same final left edge. Tab, Enter, Back focus and reduced motion passed. At 390 px emulated touch, the midway offset was 11.70 SVG units in both directions. One tap opened the case and the return link restored focus.

The general interaction suite passed during development. After separating the three touch animation names, the final eight-page build passed the ToolGostar, dial and catalog checks in Chromium. The interactive comparison fit at 320 and 1250 px. The ZIP passed an integrity check. Home HTML, JS and CSS compressed separately with gzip -n totaled 93,394 bytes before and 93,479 after. No frame-time claim. No fresh Firefox, WebKit, physical phone, screen reader or real-reader checks. No deployment.

Next, [step 11](../motion-plan.md) compares all five illustrations at the same size before carrying the chosen treatments into Work and the next-project links.
