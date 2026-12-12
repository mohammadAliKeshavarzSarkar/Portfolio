# December 12 · One gesture for each project

Manual planning and comparison following [PR 47](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/47). Started from the merged main commit [d65ad54](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/d65ad54f5f04ed61f2ac7896140a5100894b94ee). The [public motion preview](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/) and the [previous verification](2026-12-12-manual-case-previews.md) are the comparison point. This pass changes documentation and adds a standalone prototype. The React app, deployment branches, Wasmer and scheduling are unchanged.

[20-step plan](../motion-plan.md) · [Interactive comparison](../evidence/motion-plan/MAK-motion-plan.html) · [Four-frame comparison](../evidence/motion-plan/kala-directions.png) · [Four live reference studies](../../reference-study/skills/06-interaction-choices.md)

## Design decision

Keep the structure still and let one detail find its place. At Kala Chemie, Mohammad Ali [reviewed an inherited codebase and added a catalog page](../../professional-experience/README.md#bonyan-kala-chemie). In the illustration, a single red block can settle into an existing grid. The professional record supports the story. The drawing is an editorial interpretation. The page remains understandable from its text alone.

The [journey brief](../journey-and-content.md), [MAK identity and learning method](../brand-and-design.md), [existing gallery](2026-12-12-manual-project-motion.md) and four new Awwwards observations informed the order. The first experiment borrows the idea of a gesture drawn from the author’s experience. Keep ordinary links, an immediate route to the work and native scrolling. Use the original illustration from [ProjectArt](../../../experiments/bonyanx-annotation/src/ProjectArt.tsx), the unchanged dark monogram on Paper and Inter with its license.

## Home row trial

Using Playwright with headless Chromium on Linux, first measure the current public page, then use the local static build with temporary styles scoped to the Kala Chemie row. Center the row in the viewport, let the page settle and compare its bounding rectangle and those of the SVG and its nine blocks before interaction and after the 450 ms transition. Record the signed change in the red block’s top edge in CSS pixels. Negative is up.

| Test | A · Existing lift | B · Reverse direction | C · Full fit |
| --- | ---: | ---: | ---: |
| 1366 × 850, hover | −5.12 | +5.12 | +9.39 |
| 390 × 844, Tab on touch-capable viewport | −3 | +3 | +5.5 |
| Same two viewports, reduced motion | 0 | 0 | 0 |

All 12 combinations returned to the starting offset on exit. The other eight blocks, SVG and link rectangles were unchanged between the measured endpoints. With C, leave after 75 ms and re-enter 50 ms later. The block settled at the correct endpoint. Tab and Enter during entry at desktop width and one tap at phone width opened the case. The heading received focus. Back restored the initiating link in both motion modes. Separate focus tests confirmed both 450 ms and 220 ms retained the same easing and moved from −44 to 0 and back to −44 SVG units.

### Reproduce the comparison

Use `npm run build:static` in `experiments/bonyanx-annotation` and serve `dist` over local HTTP. On Home, A uses [gallery.css](../../../experiments/bonyanx-annotation/src/gallery.css) unchanged. For B, add the following temporary style. For C, change both 24 px offsets to 44 px. For the timing trial, change only the block’s transition duration to 220 ms inside the same motion preference query.

```css
@media (prefers-reduced-motion: no-preference) {
  #project-link-kala-chemie:is(:focus-within, :active) { --lift: 24px; }
  @media (hover: hover) and (pointer: fine) {
    #project-link-kala-chemie:hover { --lift: 24px; }
  }
}
```

These styles are temporary and belong on Home only. Work, About and the end of the Poushesh Caspian case had separate baseline checks. Work has a separate illustration, the case preview wraps its illustration inside the link, and About has a plain link. On both screen sizes each link reached Kala Chemie and Back restored focus. The [public Compact view checks](../../reference-study/skills/06-interaction-choices.md#local-comparison-against-the-published-portfolio) also covered the selected layout and URL.

## Review artifact and checks

The [standalone HTML](../evidence/motion-plan/MAK-motion-plan.html) is a dated snapshot of the plan and the research. Download the file and open it in a browser. The demo isolates the artwork, so the surrounding row arrow and underline are absent. The desktop and phone choices show the illustration at the two measured widths, about 102.44 and 60 CSS px.

- Served the single file to headless Chromium using Playwright request interception at widths of 320, 390, 768 and 1366 px. Checked Inter and the monogram, internal destinations, unique IDs, horizontal overflow, selection with Enter or emulated tap, replay, two durations and both row sizes. Changing size kept the outer frame fixed.
- Switching to reduced motion gave the chosen final state immediately and disabled timing and replay. The actual portfolio keeps the resting composition still. With JavaScript disabled at 320 px the four static frames and plan remained available.
- `node docs/reference-study/check-docs.cjs` checked 15 documents, 66 local links and 20 JavaScript examples with no failures. This check parses snippets. It does not evaluate the visual behavior.

## Next decision

Take C into review because its top face aligns with the grid. Compare 450 and 220 ms at actual size, then isolate the moving underline. Ask a reader to explain what changed and what Mohammad Ali did before naming the intended meaning. If the motion suggests removing a block or adds no information, keep a static illustration with clear link feedback.

All results above come from scripted browser checks. No independent reader feedback, real phone input, screen reader session, cross-browser comparison or field performance result was collected in this pass. Keep those checks open for the implementation candidate.
