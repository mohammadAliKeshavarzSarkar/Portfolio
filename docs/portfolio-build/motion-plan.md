# MAK portfolio motion plan

**13 December 2026** · [Step 10 in the React build](runs/2026-12-13-manual-toolgostar.md) · [Compare ToolGostar](evidence/motion-plan/MAK-toolgostar.html) · [Slow replay](evidence/motion-plan/MAK-toolgostar.gif)

Hover or Tab to ToolGostar. Three short lines settle against the left guide under the T. Next, check all five projects together across Home, Work and case previews.

[Step 09](runs/2026-12-13-manual-coffee-dial.md) · [Compare the coffee dial movements](evidence/motion-plan/MAK-dial.html) · [Watch the slow replay](evidence/motion-plan/MAK-dial.gif)

Hover or Tab to Bonyan Ghahveh Khavarmiane on Home. A red triangle moves from 11 to 12. The cup and dial hold still. The brief explains what Mohammad Ali had one day to do.

[Step 08](runs/2026-12-13-manual-catalog-sheet.md) · [Compare the catalog movements](evidence/motion-plan/MAK-catalog.html) · [Watch the slow replay](evidence/motion-plan/MAK-catalog.gif)

Hover or Tab to Bonyan Poushesh Caspian on Home. The cover slides back into the stack, carrying the two lines and red circle with it. The eight sheets behind it hold still.

[Step 07](runs/2026-12-13-manual-bonyanx-orbit.md) · [Compare BonyanX treatments](evidence/motion-plan/MAK-orbit.html) · [Watch the slow replay](evidence/motion-plan/MAK-orbit.gif)

Hover or Tab to the BonyanX case link on Home. One white point turns toward the example of a company service. The red center and the 22 rings stay in place. With touch, scrolling brings the point into alignment where supported. Reduced motion shows it aligned from the start.

[Step 06](runs/2026-12-13-manual-how-i-work.md) · [Compare the four treatments](evidence/motion-plan/MAK-approach.html) · [See How I work](evidence/motion-plan/MAK-approach.png)

The heading stays still. Beside the link to Kala Chemie, a red slash settles into a pair of brackets. Follow the link and choose **Back to How I work** to return to the same example.

[Step 05](runs/2026-12-13-manual-portrait-entrance.md) · [Compare portrait timing](evidence/motion-plan/MAK-portrait.html) · [See both at 270 ms](evidence/motion-plan/MAK-portrait.jpg)

The diagonal clears the portrait in 540 ms, together with the first line of the name. “About me” stays visible. A small red corner returns on the caption when you hover or focus the portrait. Try the [three name treatments](evidence/motion-plan/MAK-name.html) and [read the measurements](runs/2026-12-13-manual-initials.md).

[Step 04](runs/2026-12-12-manual-reading-navigation.md) uses the earlier 160 ms red underline for current, hovered and focused links by owner preference. Back restores the link and reading position after a jump from Home. [Try the two headers](evidence/motion-plan/MAK-navigation.html) · [Screenshots](evidence/motion-plan/MAK-navigation.png)

[Steps 02 and 03](runs/2026-12-12-manual-kala-fit.md) use C on Home at 220 ms. The accent fades in under the illustration column. [Compare the two rows](evidence/motion-plan/MAK-Kala-comparison.html). The original study below and its downloadable storyboard preserve the starting point.

[Review the current site](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/) · [Four new Awwwards studies](../reference-study/skills/06-interaction-choices.md) · [Verification notes](runs/2026-12-12-manual-motion-plan.md)

**Start with one project.** A developer joining an existing team has to find where a change belongs. On the Kala Chemie row, let the red block settle into the structure that is already there. The other eight blocks stay fixed. A visitor who never interacts still reads “Add a product catalog to an inherited codebase.”

**Keep the structure still. Let one detail find its place.** Each illustration should show one decision or constraint from the project. The surrounding navigation should behave consistently enough that visitors can use it without thinking about the animation.

## First comparison

[Interactive storyboard and complete plan](evidence/motion-plan/MAK-motion-plan.html) · On GitHub, choose **Download raw file** and open the saved HTML in a browser. Select A, B and C in order. Change the size to Desktop row or Phone row, then try the same movement at 220 ms. The demo runs offline.

![Four states of the Kala Chemie illustration, from its resting position to the current lift, a downward step and a full fit.](evidence/motion-plan/kala-directions.png)

The [current Home](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/index.html#work) already animates the project artwork, rule and arrow. The red block travels upward by 24 SVG units, about 5.1 CSS px at desktop width and 3 px on a 390 px screen. We can test whether direction makes a difference without changing the layout.

| Pass | Change only this | What stays fixed |
| --- | --- | --- |
| A · Current | Record the existing lift from −44 to −68. | Existing row, copy, 450 ms easing, arrow and rule |
| B · Direction | Move from −44 to −20. Same distance, opposite direction. | Everything else in A |
| C · Distance | If B reads as fitting in, try −44 to 0 so the top plane aligns. | Direction, timing, text and surrounding controls |
| D · Timing | Compare the preferred travel over 450 ms and 220 ms. | Endpoints and easing |
| E · Attention | Compare that result with the long row underline held still. | Block motion, arrow and row geometry |

**First trial.** I would take C into the next comparison. Its top face lines up with the other blocks, which gives the motion a clear stopping point. In a local test on Home, C moved 9.39 px at desktop width and 5.5 px at phone width. The link and the other eight blocks stayed fixed. All three options stayed still with reduced motion. [See the inputs and results](runs/2026-12-12-manual-motion-plan.md#home-row-trial).

**Keep or drop.** Show one version first to each new reader. Ask “What changed?” and “What did I do on this project?” Record their own words and whether they had to replay it. Prefer the simplest version that suggests adding to an existing system while keeping the link obvious. If the movement suggests removing something, obscures the neighboring blocks, or adds no useful information, keep the static print and normal link feedback. No direction has won a reader test.

**Interaction sequence**

1. **Rest.** Show the full summary, arrow and recognizable illustration. The reading position stays fixed.
2. **Intent.** Hover on a fine pointer or keyboard focus moves only the chosen detail in the illustration. The keyboard outline appears immediately. On exit, reverse from the current position with no queued replay.
3. **Activate.** Enter or one tap opens the case immediately, even halfway through the effect. A brief press can mark the link. Touch users never need a first tap to preview.
4. **Arrive and return.** Show the same illustration with the role and heading visible. Back restores the initiating row, focus and scroll. Check the static destination before considering continuity between documents.

With reduced motion, skip travel and keep a stable illustration, a clear link and immediate focus or press feedback. Compare the resting illustration and the aligned final composition as separate static choices. Neither requires a moving demonstration.

## Creative exploration

Use one section per comparison. Include a still version, one expressive idea and a quieter implementation. Keep the normal cursor, native links and the chosen header underline. Check the same route by keyboard, touch and reduced motion. Record whether any task gets harder, how the layout changes and the measured cost.

1. **Identity.** Initials is in review. Ask what the monogram stands for without telling the reader first.
2. **Reading.** Code slash is in review. Ask what Mohammad Ali did before adding the catalog page. Check whether the reader finds the case and gets back to the example.
3. **Work.** [PR 49](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/49) merged the BonyanX and Poushesh Caspian treatments. Review the coffee dial and test ToolGostar before comparing all five projects together.
4. **Exit.** Compare the existing [Contact trail](runs/2026-12-13-manual-contact-pixels.md) with a static panel. Only test a pixel assembly if the trail helps visitors find the contact link. Avoid stacking both effects.

## Build order

Each number is a separate reviewable task. Finish it with a decision to keep, revise or drop the change. The next task inherits only what earned its place. This sequence sets priorities without imposing a calendar.

### 01–05 · Establish the interaction

| Step | Work and comparison | Ready to move on when |
| --- | --- | --- |
| 01 · Record the starting point | Start from [merged PR 47](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/47). Record the current and reduced Kala row at 390 and 1366 px. Check the same link in the directory, About and previous case. | **Baseline recorded.** Home, Work and the previous case use the illustration. About has a text link. Return focus worked from all four. |
| 02 · Kala Chemie on Home | **Implemented for review.** C at 220 ms. The remaining eight blocks and the link stay still. | Pointer, keyboard, touch emulation and reduced motion checked. Ask readers what the addition represents. |
| 03 · Shared controls | **Implemented for review.** The four Home rows use a fixed accent matching the illustration width. Action, return, project and case preview arrows share a 70 ms press. | Leave keyboard focus visible, restore the resting mark after a cancelled drag and preserve the existing arrow directions. The Compact switch keeps its separate on/off behavior. |
| 04 · Navigation and reading position | **Implemented for review.** The earlier underline returns. Reduced motion keeps it instant and keyboard focus retains the outline. The progress line stays independent. | [Back and Forward checks](runs/2026-12-12-manual-reading-navigation.md) cover normal and interrupted jumps. Ask a reader to identify the current section while pointing at another link. |
| 05 · Name and portrait | **Implemented for review.** The 540 ms diagonal passes behind the caption. The photo stays still on hover, focus and press. | [Opening checks](runs/2026-12-13-manual-portrait-entrance.md) cover the two name lines, early activation, Back, fragments, forced colors and reduced motion. Ask a new reader where they expect the portrait to lead. |

### 06–11 · Show how the work differs

| Step | Work and comparison | Ready to move on when |
| --- | --- | --- |
| 06 · How I work | **Implemented for review.** Keep the title and rule still. Show a single example from Kala Chemie and let the slash settle beside the case link. | [Checks](runs/2026-12-13-manual-how-i-work.md) cover reverse scrolling, text selection and both return paths. Ask a first-time reader to describe the approach and find the example. |
| 07 · BonyanX | **Implemented for review.** The case link turns a single point toward the example. The text panel stays still on hover. | [Checks](runs/2026-12-13-manual-bonyanx-orbit.md) cover direction, focus, return and touch. Ask a reader what Mohammad Ali did and what service BonyanX offers. |
| 08 · Poushesh Caspian | **Implemented for review.** The cover settles into the stack as one printed sheet. The brief names both browsing and updating. | [Checks](runs/2026-12-13-manual-catalog-sheet.md) cover sheet alignment, tap, keyboard and return. Ask a reader who needed the catalog and what each person needed to do. |
| 09 · Ghahveh Khavarmiane | **Implemented for review.** On Home the triangle turns 30° to the top tick. The cup stays still. Reduced motion shows the aligned pointer. | [Checks](runs/2026-12-13-manual-coffee-dial.md) cover the fixed dial, interruption and case navigation. Ask a reader what the time limit applied to and what Mohammad Ali chose to build. |
| 10 · ToolGostar | **Implemented for review.** Three short rules align in 220 ms. [Checks](runs/2026-12-13-manual-toolgostar.md) cover geometry, navigation and touch. | The formal, text-led brief remains recognizable even at thumbnail size. There is no simulated typing or movement of real copy. |
| 11 · Five projects together | Compare all five at the same size. Repeat a chosen motif on Home, in the gallery and in the previous case’s preview. Keep case bylines static. | Each motif is recognizable without motion. The featured project has no accidental hover target over unrelated text. All five titles and links remain available in Compact view. |

### 12–17 · Connect the pages

| Step | Work and comparison | Ready to move on when |
| --- | --- | --- |
| 12 · Gallery | Compare the current diagonal print change with a simple immediate image swap. Test slow and fast reverse scroll, a stationary pointer and Tab through all five rows. | The focused visible project takes priority. The title and print agree at both ends. Rapid changes settle on the latest selection. Captions keep full contrast. |
| 13 · Compact view | Keep the current URL and switch semantics. Test whether the thumb alone communicates the change. Avoid animating the entire height of the list. | Space and tap change the visible state once. Open case three, use Back and verify the same mode and focused link. Repeat from the last case. |
| 14 · Case arrival | Compare the current static byline with a single small mark beside the destination. Only consider a shared-art transition if recognition remains a problem. | No duplicated titles. The role, date when available and heading clear the header in WebKit and Chromium. Direct URLs, fast Back and no JavaScript work. |
| 15 · Reading a case | Compare the current section markers with a single cue at My contribution. Test the BonyanX service example, the optional contribution shortcut and the shorter supporting cases separately. | A hiring manager can find individual work, its limits and the return path. Visitors can interrupt scrolling or go back without losing their place. |
| 16 · Next project | Hold the question and action fixed. Compare the current 1.14 to 1 cover entry with a static cover. Then try the chosen project-specific detail on intent alone. | Visitors can anticipate the next subject. The last preview leads to About. Return and Contact are equally usable without following the sequence. |
| 17 · About and Contact | Leave the portrait, education and inverse monogram still. Compare a quiet link underline with the existing outward LinkedIn arrow. Test arrival from Home, any case and the last portrait. | The destination is clear before activation. The next Tab from Contact reaches LinkedIn. Back restores the initiating link. No fake send or success state. |

### 18–20 · Decide what ships

| Step | Work and comparison | Ready to move on when |
| --- | --- | --- |
| 18 · Reader checks | Use the [existing three first-visit prompts](journey-and-content.md#first-time-reader-pilot-on-the-live-portfolio). Alternate which treatment readers see first. Ask what they expected, which case they chose and what evidence they found. | Separate consented, anonymous observations from scripted rehearsals. Record confusion and help needed. Leave unanswered questions open when readers are unavailable. |
| 19 · Accessibility and performance | Run the checks below. Recheck the lowest performing interaction with only its added motion disabled. | Remove an effect that causes missed focus, visual obstruction, motion discomfort or a repeatable performance regression. Record what was tested and what still needs hardware. |
| 20 · Review and release | Compare the candidate with the merged baseline on the same paths. Keep a single draft PR and a versioned preview. Verify the static upload package and each public route against the intended commit. | Link source, preview, evidence, known gaps and rollback build. Promote the chosen build only after review. Track GitHub Pages and Wasmer independently. |

## Shared motion choices

**Proposed for testing.** The brand supplies the geometry and hierarchy. The timings below are local starting points. Existing behavior remains the control.

| Element and trigger | First alternative | Static or reduced state |
| --- | --- | --- |
| Press on a link or arrow | 70 ms ease-out compression of the arrow. Release immediately on cancel. | Underline or pressed color plus the visible label |
| Hover or visible keyboard focus | 160 ms ease-out on the arrow, up to 0.24 em along its direction. Focus outline appears at once. | Fixed arrow and outline |
| Project illustration | One detail settles in 220 ms after the direction test. Use the existing art curve for the comparison. | Recognizable print with no required hover |
| Section entering view | A short rule extends with native scroll, reversing with it. Test one section at a time. | Finished rule and all text visible |
| Gallery selection | Compare immediate change with the current 440 ms diagonal reveal. Interrupt rather than queue changes. | Inline images with their own descriptions |
| First visit | Compare a 420 ms portrait cut with the current 700 ms cut, once only. | Full portrait, no mask |

Use the original MAK monograms without altering the paths or colors. The cut can follow the diagonal already present in the mark. Reserve movement for the surrounding frame. Use Inter, Paper `#F5F3EE`, Ink `#161616` and Signal `#E64B3C`. Use Ink or Paper for essential text. Keep the horizontal lettering and Persian companion font decisions open. For Persian, test joining, mixed text and the meaning of a directional cue independently of layout mirroring.

## How each task runs

**Study → translate → try → review.** For the next unsettled question, open up to two relevant live portfolios from [Awwwards](https://www.awwwards.com/websites/portfolio/) and their entries. Record the input, what moves, what stays fixed, what happens on interruption and which part should transfer. Use the [four-part scoring rubric](README.md#reference-review). Include an example worth rejecting. Keep what was observed separate from the proposed MAK adaptation.

- Before 02, use [this round’s observations](../reference-study/skills/06-interaction-choices.md) on personality and keyboard access. Before 05, revisit [Tom’s opening](../reference-study/skills/02-tom-choreography.md) to compare how long the visitor waits for the first usable action.
- Before 12, compare a gallery and list on a phone. Before 14, follow a case and return to the middle of a directory. Before 17, try reaching contact on the first Tab sequence. A new reference earns a place when it changes a decision.
- Keep CSS transitions and native scroll timelines for reversible local changes. Start from complete HTML. Test GSAP only if an identified sequence needs coordination these cannot provide. Compare identical states, interruption, cleanup, download cost and reduced motion before adding a dependency. Avoid scroll takeover, mandatory drag, custom cursors and opening gates.

**Implementation map.** Start in [ProjectArt](../../experiments/bonyanx-annotation/src/ProjectArt.tsx) and [gallery styles](../../experiments/bonyanx-annotation/src/gallery.css). The block’s initial offset also appears outside the motion media query. Scope the first trial to the Home Kala row so it cannot change the other projects. Shared controls live in [interactions.css](../../experiments/bonyanx-annotation/src/interactions.css) and [readingNavigation.ts](../../experiments/bonyanx-annotation/src/readingNavigation.ts). The page owners are [Home and cases](../../experiments/bonyanx-annotation/src/main.tsx), [Work](../../experiments/bonyanx-annotation/src/Work.tsx), [About](../../experiments/bonyanx-annotation/src/About.tsx) and [case endings](../../experiments/bonyanx-annotation/src/case-navigation.css).

**Test the change in context.** At minimum, repeat the changed path with pointer, keyboard, touch emulation, reduced motion and a static page. Check 320 and 390 px widths, a short landscape screen, tablet and desktop, 200% text, expanded spacing, forced colors and late fonts. Repeat with a real phone and spoken screen reader when available. Check legibility during the first frame as well as at rest. Keep layout and hit boxes stable. Aim for 44 px primary controls and verify target sizes and spacing against WCAG 2.2 AA.

**Measure cost.** Compare the same route, distance, device profile and network conditions in three alternating pairs. Record compressed bytes, layout shifts, p95 frame interval, frames over 25 ms and the slowest interaction. Investigate reproducible regressions. Compare to the [previous rehearsal](runs/2026-12-12-manual-case-previews.md#scrolling-cost) only where conditions match. Local measurements cannot establish field performance.

From `experiments/bonyanx-annotation`, run `npm run build:static`, `npm run test:interactions` in Chromium, Firefox and WebKit, `npm run test:case-return` and `npm run test:reflow`. Use `npm run test:release -- <published-url>` with the matching build after deployment. Verify Compact mode, focus, back/forward, destinations and unanimated fallback manually as well.

**Record after each step** — question, source and observation, one changed variable, comparison link or captures, input and viewport, observed result, open questions, keep/revise/drop, next step. Mark a code check and a reader finding separately.

## Sources and boundaries

The [MAK learning cycle](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-learning/SKILL.md), [motion study](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-motion/SKILL.md), [grid](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-grid-systems/SKILL.md) and [hierarchy](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/skills/design-visual-hierarchy/SKILL.md) inform the comparisons. The portfolio research on [reading position](../reference-study/skills/04-reading-navigation.md) and [project recognition](../reference-study/skills/05-project-motion.md) explains why the header stays predictable and why the illustrations repeat. The previous whole-page crossfade overlapped titles and stays out.

Use the [project records](../professional-experience/README.md), [evidence review](project-evidence.md) and [approved assets](../../assets/brand/README.md). Illustrations explain a brief. Keep them distinct from client screenshots, measured results or proof of personal authorship.
