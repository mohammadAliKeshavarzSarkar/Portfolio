# Manual kickoff

## Objective

Start the sprint with an inventory of the existing journey and define the first experiment. The scheduler's immediate-run action returned HTTP 404. The saved schedule was still active and this kickoff was carried out directly.

## Baseline and decisions

- The [journey study](../../home-scroll-study/journey/README.md) already ties together Home, Work, a BonyanX deep link, and About/Contact. Its recorded Chromium checks covered 1440, 390, and 320 CSS px. After Back, the recorded Home restoration error was at most three CSS px. Those are historical prototype results.
- The [five project records](../../professional-experience/README.md) support the first Work page. BonyanX can introduce design and front-end work. Bonyan Kala Chemie adds a concrete example of extending an existing codebase.
- Compare a persistent annotation and a scroll-revealed annotation using the same evidence, wording, layout, and test questions. Start with native document scrolling and make the persistent annotation available in reduced motion. A participant should be able to identify the project detail and follow its case link with either treatment.
- The BonyanX crop, individual decision, and team credit still need confirmation. The first prototype can use a text description of the public services detail alongside the source link. The contact destination still needs confirmation for the public site.

## Verification

- `node docs/reference-study/check-docs.cjs` passed (12 files, 50 local links, 20 JavaScript blocks).
- `node docs/animation-learning/animorio/verify-notes.cjs` passed all assertions.
- `unzip -tq docs/home-scroll-study/journey/MAK-journey.zip` passed the archive integrity check.
- Browser behavior and performance were not remeasured during this kickoff. The next run should implement the static comparison baseline and check keyboard navigation, reduced motion, narrow layout, direct links, and Back behavior before measuring the scroll variant.
