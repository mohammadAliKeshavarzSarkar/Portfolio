# Phase 4 · Does the reveal help the reader?

[Download both offline openings](Home-motion-comparison.zip), extract the ZIP and open either HTML file in a desktop browser. Each includes its own fonts, diagram and case board. The project example remains provisional until the individual design decision and capture are confirmed.

![Three successive desktop frames showing the person, project brief and highlighted service example](storyboard.jpg)

**Opening A** starts with the register mark visible. **Opening B** draws the same mark across the automated step as the question moves from 75% to 45% of the viewport height. The caption and case links are available from the start in both. Both use the name-first hierarchy, identical copy, the same sticky figure, wheel smoothing and direct comparison controls. Direct selection takes precedence until the feature leaves view. On narrow screens or with reduced motion both provide the same in-flow evidence.

**Browser check.** Headless Chromium confirmed equal starting bounds for the name, brief, decision heading and project plate at 1440 × 900. Six sampled positions covered entry, midpoint, completion and reverse travel. Direct selection held during further scrolling. The inline evidence was visible at 390 × 844 and with reduced motion. These checks establish behavior. Reader comprehension is still open.

**Next session.** Give each reader one opening first and use the [neutral task and observation sheet](../advanced-study.md). Record which version they saw and whether they pressed a comparison button. Ask what the designer contributed and where the page showed it. Until the authored example is confirmed, use the current diagram for a pacing pilot and ask which service example they remember. Record their actual words before showing the second version.

To rebuild the ZIP from the existing offline Home study, run `python build.py` in this directory.
