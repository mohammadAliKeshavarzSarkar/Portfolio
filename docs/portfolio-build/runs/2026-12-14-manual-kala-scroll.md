# Does scrolling replace the preview switch?

[Build both versions](../../../experiments/kala-card/README.md) · [Scroll sample](../evidence/kala-scroll.gif) · [Manual baseline](2026-12-14-manual-kala-card.md)

The same case copy, Inter, source capture and direct link appear in both builds. The image is a capture of the MAK portfolio, with no client screen implied. This adapts [study 03](../../reference-study/skills/03-section-transition-patterns.md) to one sticky preview beside ordinary document flow. The GIF samples scripted scroll positions at 1440 × 900 in Chromium and plays them at 10 fps. It illustrates the reveal and reversal, without measuring frame performance.

- Switch, 395898 bytes offline. One deliberate selection exposes the diagram at rest. The visitor can inspect it without moving the introduction.
- Scroll, 398171 bytes offline. No selection is needed during reading. A CSS view timeline on the contribution heading exposes the same detail. The earlier trigger on the article started with 7% already exposed at 1440 × 900. Moving the trigger fixed the resting frame. Pausing mid-wipe can still split the text. Keep the claim in live type and reserve this technique for a visual detail.
- Both offer one direct case link. The manual version adds a radio group to the keyboard path. The scroll version places the second view inline on phones, short screens and reduced motion.

Chromium checks for the scroll file passed at 1440 × 900 and 1024 × 768 with desktop motion and wheel reversal, 1440 × 900 reduced, 844 × 390 and 390 × 844 touch emulation, and 320 × 640 reduced touch. The first Back test returned to y=0 but retained article focus. After the shared history fix, all six restored both y=0 and the originating link. The manual checks passed at four sizes plus two delayed-image checks. No independent reader tests or physical phone checks.

Decision for the next prototype: keep Home static with a direct link. Offer the switch where a precise region matters. Reserve scroll for a case with successive visual decisions. Compare with a static inline version using approved material before shipping. Neither prototype is deployed.
