# Motion study 06 · What does a gesture tell you about the work?

> [December 14 review](../../../skills/mak-portfolio/review.md) · The reference scores describe a reviewer’s observations. For each borrowed idea, record one visitor task, a static alternative and a reason to reject the idea. Never rank two websites by a total score alone.

**12 December 2026** · [Interaction plan](../../portfolio-build/motion-plan.md) · [Earlier project study](05-project-motion.md)

The question for this round was whether a visitor can understand the designer’s personality and still choose a project quickly with a mouse, a key or a tap. Each site raised a different part of that question.

## Scope

I opened the [Awwwards portfolio collection](https://www.awwwards.com/websites/portfolio/), the four entries below and their live destinations. All eight entry and destination requests returned HTTP 200. In headless Chromium on Linux at 1366 × 850 CSS px, I sampled the opening after a 3.5 second wait, sent a 750 px wheel input, then waited 1.1 seconds before requesting a second capture. I also made separate visits for the List, Work and muted start controls. Capture requests took variable time. The observations below describe visible states, with no inference about motion library, duration or frame rate.

These are my judgments on the sampled views using the [portfolio rubric](../../portfolio-build/README.md#reference-review). A 1 means the information was absent or hard to find in the sample, a 3 means some friction, and a 5 means clear and actionable. The last column rates the route to either work or contact. These scores are independent of Awwwards voting. Individual credit requires evidence beyond an attractive project thumbnail.

| Portfolio and entry | Role | Voice | Individual contribution | Route |
| --- | --- | --- | --- | --- |
| [Pradyumna Vishwanath](https://www.pradyumna-design.com/) · [entry](https://www.awwwards.com/sites/pradyumna-vishwanath) | 4 | 5 | 2 | 4 |
| [Yehor Herasymenko](https://herasymenkox.com/) · [entry](https://www.awwwards.com/sites/yehor-herasymenko-26) | 3 | 3 | 2 | 5 |
| [Mohit Sharma](https://mohitsharma.net/) · [entry](https://www.awwwards.com/sites/mohit-sharma-portfolio) | 5 | 5 | 3 | 3 |
| [Dominik Kostolnik](https://www.dkton.at/) · [entry](https://www.awwwards.com/sites/dominik-kostolnik) | 5 | 4 | 1 | 2 |

## Observations and decisions

### Pradyumna Vishwanath

The opening arranged Work, Contact, About and Archive around a central point, with a drag hint, chess files and a small Designer / Developer credit. On a fresh visit the first Tab exposed a conventional navigation row with focus on Work. Enter produced a set of twelve projects with names and thumbnails. Work kept focus. The personal desktop metaphor was distinctive, though the samples gave little detail on individual responsibilities.

**Apply to MAK.** Keep the ordinary project link as the primary control, including when an illustration reacts. Test Tab and Enter before pointer effects. A first visit must never depend on discovering a drag gesture.

### Yehor Herasymenko

The page title identified a digital designer. The screen emphasized work, large project names, industry and year. Work, Profile, Connect and Slider / List stayed within reach. After selecting List, the top controls remained visible and a later sample showed a horizontal strip of images. The screenshots show a change of presentation while document scroll stayed at zero. The initial screenshot timed out, so the comparison uses the post-wheel capture and a separate visit. The samples said more about the projects than the author’s decisions.

**Apply to MAK.** Protect the choice between the illustrated directory and Compact view. Keep names, summaries and keyboard position available in both. Study what persists through the change of view before adding movement.

### Mohit Sharma

A race bib put the product design role, years of experience and running interest together. The initial wheel input left document scroll at zero. Choosing the muted start exposed profile links, a course map and a description of design work. The subsequent screenshots moved from the starting line to an elevation diagram about the career, with the progress display changing stage. Two script readings both reported 107 px of document travel despite the visible change. The samples showed areas of responsibility, with limited project-level evidence. The entry choice added a step before exploration.

**Apply to MAK.** Draw the interaction from a real constraint. A catalog page fitting into existing code is specific to Mohammad Ali’s work. Keep the site immediately readable, with no start screen, sound requirement or simulated distance.

### Dominik Kostolnik

The German opening put film sound and sound design directly across the name. The typography and yellow waveform-like forms made the specialty apparent. The same entry prompt remained after the wheel input. I stopped at the opening and cannot assess the project pages, sound or inner navigation.

**Apply to MAK.** Let the role and first action appear with the name. The existing portrait cut can support that moment if the first link is usable before it finishes.

## Local comparison against the published portfolio

On [the motion preview](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/) built from [bf1c046](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/bf1c04695447f7a16c9540b6f372a44676fea6b6), the Kala Chemie illustration, row rule and arrow reacted together. The row remained still.

| Input | Red block position in SVG units | Vertical travel on screen | Link dimensions in CSS px |
| --- | --- | --- | --- |
| 1366 × 850, pointer hover | −44 to −68 | 5.12 px up | 1202.09 × 137.56 |
| 390 × 844, Tab on a touch-capable viewport | −44 to −68 | 3 px up | 343.22 × 146.59 |
| 390 × 844, same Tab with reduced motion | −44 to −44 | 0 px | 343.22 × 146.59 |

The arrow’s motion and color lasted 160 ms, the underline took 280 ms and the SVG group took 450 ms. The [first comparison](../../portfolio-build/motion-plan.md#first-comparison) isolates the block’s direction. Whether a reader associates the motion with working inside an existing system remains an open question.

On [All projects](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/work/index.html), Space at desktop width and a tap at 390 px with reduced motion each selected Compact view. Five case links remained. Scroll distance to the bottom changed from 1,515 to 504 px on desktop and 2,465 to 811 px on the phone viewport. Opening Kala Chemie and using Back restored the compact URL, selected switch state and original link focus in both trials.

These were scripted checks. They give no reading-time or usability result. No third-party screenshots, source code, artwork or personal contact details are included.

## Next study

Use the same trigger on two live portfolios. Start with a project in the middle of the list. Open it, use Back, then reverse scroll. Record which title, input focus, view mode and position survive. Compare against MAK’s existing return behavior before proposing any page transition. Revisit one reference at phone width, with keyboard and with reduced motion, before drawing conclusions about those conditions.
