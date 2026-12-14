---
name: mak-portfolio
description: Use when researching, designing or evaluating portfolio project previews, case transitions and scroll interactions. Turn earlier studies into testable choices and update them after each comparison.
---

# MAK portfolio design · working edition

Start with one visitor question. For example, can someone tell which part of a client website the designer personally changed? State the decision that answering it will change.

## Reuse earlier work first

Choose the relevant study from the [library](../../docs/reference-study/README.md). Read its original conditions and check the current implementation before adopting its advice.

| Earlier study | Transfer | Failure to look for |
| --- | --- | --- |
| 01 · Motion reading | Trace trigger, controlling element and reversible states | Scroll and hover both moving the same layer |
| 02 · Opening choreography | Coordinate the identity and first useful action | A visitor must wait for an entrance |
| 03 · Section transitions | Keep reading in native flow and reveal a local detail | Pinned content hides text on short screens |
| 04 · Reading navigation | Preserve the selected link and scroll position | Back resets the list or hides focus |
| 05 · Project recognition | Carry a consistent project name and visual through the journey | An illustration is mistaken for delivered work |
| 06 · Interaction choices | Keep a native case link and inspect its first Tab and tap | The only evidence is behind hover |

Use the [MAK design guidance](../../docs/portfolio-build/brand-and-design.md) for hierarchy, typography, grid and motion. Record owner preferences separately from reader evidence.

## Run one comparison

1. Reproduce the old behavior. Save the commit, route, viewport, input and initial state. If a previous claim fails, add a dated correction beside it with the reproduction and replacement guidance. Retain the historical observation.
2. Study a live example when it can resolve the question. Record what moves and what stays still on entry, interruption, reversal and Back. Inspect public source separately. Cite repository, commit, file, lines and license. Mark inferred mechanisms explicitly. A similar-looking demo cannot establish how a production site works.
3. Build the readable static version first. Pair an approved screen with a role, decision and direct link. Check [attribution and permission](../../docs/portfolio-build/project-evidence.md). Label diagrams and synthetic prototypes. Keep private material out.
4. Vary one thing. Compare identical content with and without a bounded detail reveal. Keep focus visible, provide explicit touch access and preserve a one-tap path to the case. Reduced motion must retain the information. Avoid requiring a custom cursor.
5. Check desktop, narrow touch, landscape, keyboard, reduced motion, delayed media and Back. Compare task steps, obstruction, position loss, bytes and frame timing under matched conditions. Separate browser checks from what first-time readers actually understood.
6. Keep, revise or drop. Reject inaccessible variants. Prefer the simpler version when the richer one adds no demonstrated value. Record unresolved questions. Update this skill only when a lesson changes a future decision.

## Example and transfer test

For Caspian, ask whether visitors can distinguish browsing products from maintaining the catalog. Compare a static catalog screen and caption with a close view of one browsing decision. Never imply that a public product screen proves work on a private administration interface.

Repeat on Kala Chemie without copying the Caspian layout. The question changes to what was added to an inherited site. If the screen alone cannot establish authorship, pair it with the confirmed contribution. Drop the reveal if the caption already communicates the difference.

## Learning record and final review

For each lesson write the question, prior claim, source and version, observed behavior, adaptation, baseline, test conditions, results, decision, limits and next use. Link the artifact and run note. Mark it proposed, tested locally, supported by readers or superseded. Scope each status to the claim tested.

Before releasing version 1, reconcile all six studies with the final build. Include a worked example, a rejected approach, a correction history, tested code references and accessible alternatives. Have a fresh session apply this file to a different project using only the documented inputs. Record missing instructions and revise until it can reproduce the comparison. State which outcomes remain unknown.
