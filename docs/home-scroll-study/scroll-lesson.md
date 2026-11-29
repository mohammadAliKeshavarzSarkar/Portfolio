# Phase 7 · Teaching a design decision through scroll

**Use this exercise when a reader needs to inspect one visible detail to understand a designer’s choice.** Start by writing the sentence you want the reader to be able to say afterward. For an authored case, that sentence should identify the designer’s action and the part of the interface where it appears.

## Worked example

The original MAK opening pairs Mohammad Ali’s name with a dark BonyanX panel. At 1440 px the project title measures 92 px and his name 81 px. A prospective collaborator could remember the company more clearly than the designer. That is a design hypothesis. Our working revision leads with the name, follows with the role, and uses the project panel to introduce the brief. The role-first version makes the disciplines immediately visible. The project-first version gives the case more prominence, especially on a phone where it comes before the introduction. [Original opening](MAK-Scroll-Preview.zip) · [Three opening treatments at two widths](hierarchy/README.md)

The proposed detail is the relationship between the AI services label and its example of automating repetitive work. Both appear on the public BonyanX site. The English diagram reconstructs that relationship. Mohammad Ali’s overall design and front-end role is documented. His contribution to this individual detail still needs his account and a shareable capture. [Case draft](bonyanx-case-draft.md)

![Name-first opening, project brief and marked example in the desktop motion study](motion/storyboard.jpg)

## Reconstruct the mechanism

1. Keep the question in normal document flow. Hold the figure with CSS sticky only while the figure and controls fit below the header.
2. Measure the question heading. In this exercise the reveal begins when it reaches 75% of the viewport height and finishes at 45%. At 60% the mask is halfway through. Reading the actual scroll position makes reverse travel retrace the same path.
3. Give direct selection priority until the entire feature leaves the viewport. Reset that override on the next visit. Keep the caption and case link available in both experimental conditions.
4. On a narrow or short screen, or with reduced motion, put the evidence beside the paragraph in reading order. Use an ordinary link to the case heading so Back can restore the reader’s place.

The following is the progress calculation for the held desktop view. Pass the heading’s current viewport-relative top in CSS pixels. The result can drive the mask independently of the wheel smoother.

```js
function revealProgress(headingY, viewportHeight) {
  if (viewportHeight <= 0) return 0;
  const start = 0.75 * viewportHeight;
  const travel = 0.30 * viewportHeight;
  return Math.max(0, Math.min(1, (start - headingY) / travel));
}
```

The comparison builder keeps the figure, words and geometry fixed. Opening A sets held progress to one. Opening B derives it from the heading. Both respect the same manual override. [Build code](motion/build.py) · [Runnable variants](motion/Home-motion-comparison.zip)

## Decide whether to keep it

| Evidence | What the project can conclude |
| --- | --- |
| Browser checks exercised the reveal in both directions, direct selection and the stacked layout. | The mechanism behaves as intended in the recorded conditions. [Motion checks](motion/README.md) |
| The connected study restored three recorded Home positions after a case visit. Keyboard activation focused the intended heading. | A reader can take the case detour and return in the tested Chromium layouts. [Journey log](journey/README.md) |
| The pilot has no reader sessions recorded. | The choice between a permanent mark and a reveal is open. Compare unaided recall and independent location of the evidence after first exposure. [Pilot kit](reader-study/README.md) |

Use the static mark when readers need the detail immediately or both treatments produce comparable results without another observed benefit. Revisit the copy and credit if readers can explain the company’s service but cannot identify the designer’s work. A physical-phone run, browser zoom and a screen-reader pass remain outstanding.

## Apply it to the next reference

Choose one real decision and save its original frame. Write a caption naming the visible change. Draw a static treatment and a timed treatment using the same crop. Build the smallest comparison that isolates the timing, then ask a first-time reader to explain the choice and locate it. Close the record with the actual observation, an exception, your decision and the next check. If changing the heading position breaks the relationship between the caption and its evidence, remeasure the passage before reusing its thresholds.
