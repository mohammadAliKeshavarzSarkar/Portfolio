# Portfolio UI sprint

Build an original React and TypeScript portfolio around an accessible journey from Home to selected work and back. Give priority to visual hierarchy, native scrolling, purposeful animation, and microinteractions. Keep the professional experience overview, About, and Contact within reach.

## Work queue

| Scheduled runs | Focus | Evidence to record |
| --- | --- | --- |
| 01–24 | Audit the existing journey, compare visual hierarchies, and prototype static and scroll-linked ways to present project evidence | Relevant source links, desktop and phone states, design decisions, and the first measurable baseline |
| 25–48 | Implement the responsive React experience and compare native scrolling, sticky layouts, and a targeted GSAP prototype where useful | Direct links, Back behavior, touch, keyboard focus, reduced motion, and the reasons for the chosen implementation |
| 49–72 | Refine motion pacing, project cards, menus, focus and press states, and navigation transitions | Comparison captures or traces, accessibility results, and one existing lesson revised using the real implementation |
| 73–96 | Test the full journey, fix the highest-impact issues, measure performance, and prepare the release candidate | Production build results, browser and device coverage, before-and-after evidence, and remaining gaps |

These ranges guide prioritization. Start each run from the latest verified state, advance one useful step, and use independent work when a dependency blocks a task.

## Sources and content

- [Professional experience](../professional-experience/README.md) contains the five project records.
- [Profile reference](../profile-reference/README.md) records the confirmed education details. Use the professional details needed by visitors.
- [Home scroll study](../home-scroll-study/README.md) and [BonyanX draft](../home-scroll-study/bonyanx-case-draft.md) provide the current research baseline. Confirm the specific personal decision, team attribution, and permission to share the capture before publishing that case detail.
- [MAK University System](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System) provides the identity and source standards. Consult the relevant FRAME workflow for any requested PDF or presentation.
- Credit Awwwards, Animorio, and implementation references when used. Document the principle learned and build an original application with the relevant licenses respected.

## Run records

Maintain one Markdown file per scheduled slot at `runs/YYYY-MM-DD-HH00.md` in Asia/Tehran time. Record the objective, work attempted, changes and rationale, sources, commands and observed results, available captures or metrics, blockers, and the next step. Link relevant code and prior records. Report unavailable checks and distinguish measurements from hypotheses. When an hour is blocked, record the reason and any independent work completed.

Commit code and its verification record together when possible. Keep the work on `portfolio-ui-sprint` for review. Pull the latest remote state before work and before pushing, and reconcile concurrent changes without overwriting them. Use a single draft pull request when there is a reviewable change. Keep credentials, private profile excerpts, and unapproved assets out of the implementation, previews, and logs.

## Baseline

The starting main branch (`d9c0b45`) contains the research library, historical HTML prototypes, and professional experience records. The sprint branch starts with this plan. A production React build and runtime performance measurements remain to be established.

[Manual kickoff and baseline](runs/manual-kickoff.md)

[Original MAK logos and placement notes](../../assets/brand/README.md)

[MAK identity and web verification](brand-and-design.md)

[Static annotation experiment and browser results](runs/manual-static-annotation.md)

[Scroll-linked annotation experiment and browser results](runs/2026-12-07-0000.md)

[Work directory and browser results](runs/2026-12-07-0100.md)

[About and Contact browser results](runs/2026-12-07-0200.md)

[Scroll comparison measurements and reader protocol](runs/2026-12-07-0300.md)

[Case return and focus verification](runs/2026-12-07-0400.md)

[Logo browser review and English font measurements](runs/2026-12-07-0500.md)

[Link interaction checked with mouse, keyboard, and touch emulation](runs/2026-12-07-0600.md)

[Cross-browser case return and motion results](runs/2026-12-07-0700.md)

[Enlarged-text reflow and keyboard results](runs/2026-12-07-0800.md)

[Home-first journey and project stories](journey-and-content.md)
