# Portfolio UI sprint

**Active direction from December 14** · [Show the work](work-redesign.md) supersedes the earlier sprint windows and the step 11 illustration rollout.

Build an original React and TypeScript portfolio around an accessible journey from Home to selected work and back. Give priority to visual hierarchy, native scrolling, purposeful animation, and microinteractions. Keep the professional experience overview, About, and Contact within reach.

[Portrait and name](runs/2026-12-13-manual-portrait-entrance.md) · [Navigation and Back](runs/2026-12-12-manual-reading-navigation.md) · [Home interaction update](runs/2026-12-12-manual-kala-fit.md) · [20-step MAK motion plan](motion-plan.md) · [Original comparison](runs/2026-12-12-manual-motion-plan.md) · [Four live portfolio studies](../reference-study/skills/06-interaction-choices.md)

## Revised sprint phases

The question for the portfolio is whether a client, teammate, or hiring manager can understand what Mohammad Ali does, what he is like to work with, and how he thinks through a real project. The first React build and browser checks give us a working comparison.

| Target window | Phase | Reviewable result |
| --- | --- | --- |
| Runs 01–09 | Baseline | Existing Home, five project routes, About and Contact, annotation variants, and browser results |
| Runs 10–20 | Reference research | A short set of Awwwards entries and their live portfolios, plus relevant existing studies. Score the live pages against this portfolio's visitor tasks and record ideas that transfer. |
| Runs 21–32 | Content and evidence | First-person Home copy in Mohammad Ali’s voice, an ability-to-project map, and a case outline for each project. Identify which decisions, credits, and artifacts support each story. |
| Runs 33–48 | Journey and UX | Compare two low-fidelity Home-to-case flows. Check what a client, teammate, and hiring manager learn, where they go next, and how they return. Record reader observations when available and clearly label walkthroughs when readers are unavailable. |
| Runs 49–66 | Visual design | Explore two original MAK directions with the same content. Compare hierarchy, typography, imagery, navigation, and phone layouts in context. Apply the direction that best supports the visitor tasks. |
| Runs 67–83 | Scroll and interaction | Prototype one meaningful sequence at a time. Compare static and motion variants for comprehension, keyboard and touch use, reduced motion, and measured cost. Study native CSS or GSAP where a specific behavior calls for it. |
| Runs 84–96 | Integration and verification | Verify the full build, fix important issues, and summarize source coverage, browser and device results, usability evidence, and known gaps in the draft PR. |

The windows are working estimates. Spend more than one hourly run on a comparison when it needs further evidence. Start each run from the latest GitHub record and document the next decision. Progress with reversible work where a project artifact or a reader session is still pending.

[Motion preview](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/) · [Illustrated case endings](runs/2026-12-12-manual-case-previews.md) · [Project gallery and Compact view](runs/2026-12-12-manual-project-motion.md) · [Scroll and interaction review](runs/2026-12-12-manual-motion-review.md) · [Previous rollout](runs/2026-12-11-manual-portfolio-review.md) · [Sprint release handoff](runs/2026-12-10-2300.md)

### Reference review

Open the actual site as well as its award entry. Score four dimensions from 1 to 5: role clarity, personal voice, evidence of individual contribution, and the path to a project or contact. A 1 means the information is absent or hard to find, a 3 means it is present with friction, and a 5 means it is clear and easy to act on. Explain each judgment with a page or interaction. Report motion, accessibility, and performance separately and only for the conditions actually checked.

Start with the live portfolios of [Tom de Koning](https://www.tomdekoning.work/), [Dennis Snellenberg](https://dennissnellenberg.com/), and [Brittany Chiang](https://brittanychiang.com/), then use the [Awwwards collection](https://www.awwwards.com/websites/portfolio/) to find examples that answer a new question. Apply the relevant grid, hierarchy, and motion exercises from the MAK University System. Compare one variable at a time where practical and credit the original reference.

### Content and visitor tasks

- Home copy should show abilities, ways of working with people, interests, and future direction through concrete examples. Use the public LinkedIn project reflections for voice and evidence, and treat solution architecture and applied AI as directions of growth.
- Try an ability-led journey, where a visitor chooses an example of a capability, and a story-led journey, where one project illustrates how Mohammad Ali thinks before the visitor explores the rest. Keep the other work and Contact easy to find in either flow.
- Compare BonyanX and Kala Chemie as complementary Home stories. BonyanX shows the relationship between brand, content, usability, and front-end work. Kala Chemie shows how Mohammad Ali made sense of an inherited codebase before extending it. Use Poushesh Caspian to show how he navigated client requirements and technical constraints.
- For each case, distinguish the brief, individual contribution, team credit, decision, and available evidence. Add metrics and images only when substantiated and shareable.
- Ask a first-time visitor to explain what Mohammad Ali does, point to a case that proves a relevant ability, and find the way to contact him. Note where they pause, misread, or need help before changing navigation or adding motion.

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

The initial implementation includes the expanded Home introduction, the Work directory, five project detail routes, About and LinkedIn Contact. Existing records cover case navigation, enlarged-text reflow, and a local frame-callback comparison. Use the implementation as the baseline when comparing copy, structure, visual direction, and motion.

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

[Reference review of role, voice, and contribution evidence](runs/2026-12-07-0900.md)

[Baseline walkthrough for clients, teammates, and hiring managers](runs/2026-12-07-1000.md)

[Company and ability link comparison](runs/2026-12-07-1100.md)

[First-click reader pilot and rehearsal](runs/2026-12-07-1200.md)

[Project evidence and ability map](project-evidence.md) · [13:00 research record](runs/2026-12-07-1300.md)

[Kala Chemie Home story and journey comparison](kala-home-story.md) · [14:00 run log](runs/2026-12-07-1400.md)

[Story-led Home preview and verification](runs/2026-12-07-1500.md)

[BonyanX services arrival and keyboard checks](runs/2026-12-07-1600.md)

[Live case opening and contribution reference review](runs/2026-12-07-1700.md)

[Runnable BonyanX case-opening comparison](runs/2026-12-07-1800.md)

[Live reference review of personal voice and collaboration](runs/2026-12-07-1900.md)

[Runnable Poushesh Caspian collaboration comparison](runs/2026-12-07-2000.md)

[Poushesh Caspian case copy and reflow checks](runs/2026-12-07-2100.md)

[One-day project case copy and reflow checks](runs/2026-12-07-2200.md)

[ToolGostar case copy and reflow checks](runs/2026-12-07-2300.md)

[Kala Chemie case copy and Home return checks](runs/2026-12-08-0000.md)

[About working-style copy and case-return checks](runs/2026-12-08-0100.md)

[BonyanX brief, contribution, and case-return checks](runs/2026-12-08-0200.md)

[Work summary copy and five-case navigation checks](runs/2026-12-08-0300.md)

[Home introduction and future direction checks](runs/2026-12-08-0400.md)

[Five-case evidence and reader review checklist](runs/2026-12-08-0500.md)

[Ability-led and story-led visitor journey rehearsal](runs/2026-12-08-0600.md)

[Selected work navigation label and route checks](runs/2026-12-08-0700.md)

[Case-to-case navigation and focus checks](runs/2026-12-08-0800.md)

[Manual story-led Home shortcut and browser checks](runs/2026-12-08-manual-story-shortcut.md)

[Measured comparison of the story-led Home shortcut](runs/2026-12-08-0900.md)

[Story-led Home reader-test protocol](runs/2026-12-08-1000.md)

[Manual site-wide content and tone review](runs/2026-12-08-manual-content-review.md)

[Same-build reader-test routes after the copy review](runs/2026-12-08-1100.md)

[Enlarged-text checks for the two reader-test routes](runs/2026-12-08-1200.md)

[Direct case-to-Contact paths and focus checks](runs/2026-12-08-1300.md)

[Mobile Home introduction spacing comparison](runs/2026-12-08-1400.md)

[Home action hierarchy and interaction checks](runs/2026-12-08-1500.md)

[Home shortcut destination and focus comparison](runs/2026-12-08-1600.md)

[Manual direct case navigation and focus checks](runs/2026-12-08-manual-direct-case-navigation.md)

[Static and animated Home arrival cue comparison](runs/2026-12-08-1700.md)

[Same-build static and animated Home arrival routes](runs/2026-12-08-1800.md)

[Cross-browser Home arrival and direct fragment checks](runs/2026-12-08-1900.md)

[Home Back and Forward focus and scroll checks](runs/2026-12-08-2000.md)

[Desktop project directory layout comparison](runs/2026-12-08-2100.md)

[Desktop Home introduction composition comparison](runs/2026-12-08-2200.md)

[Manual portfolio audit and reproducible Wasmer release](runs/2026-12-08-manual-release-review.md)

[Manual editorial portrait comparison on Home](runs/2026-12-08-manual-home-portrait.md)

[Editorial portrait placement comparison on About](runs/2026-12-08-2300.md)

[Paper and Ink About comparison](runs/2026-12-09-0000.md)

[Ink About first paint and portable static artwork](runs/2026-12-09-0100.md)

[Editorial and studio portrait comparison on Ink About](runs/2026-12-09-0200.md)

[Contact monogram and typed signature comparison](runs/2026-12-09-0300.md)

[Contact continuity from the About case](runs/2026-12-09-0400.md)

[About and Contact browser history](runs/2026-12-09-0500.md)

[Case title scale and brief placement comparison](runs/2026-12-09-0600.md)

[Compact case titles on first paint](runs/2026-12-09-0700.md)

[Heading and paragraph alignment on desktop cases](runs/2026-12-09-0800.md)

[Manual portfolio copy and text alignment review](runs/2026-12-09-manual-text-alignment.md)

[Stacked editorial sections at tablet widths](runs/2026-12-09-0900.md)

[Project titles as links in All projects](runs/2026-12-09-1000.md)

[Full portfolio, navigation, and static release audit](runs/2026-12-09-manual-full-project-audit.md)

[Directory layout continuity through Next project](runs/2026-12-09-1100.md)

[Manual directory return through the header](runs/2026-12-09-manual-directory-header.md)

[Project dates and roles grouped in All projects](runs/2026-12-09-1200.md)

[All projects reader test](directory-reader-test.md) · [Scripted rehearsal](runs/2026-12-09-1300.md)

[Manual case contribution shortcut](runs/2026-12-09-manual-case-contribution-shortcut.md)

[Compare a static marker when opening My contribution](runs/2026-12-09-1400.md)

[Compare the static marker with a short arrival animation](runs/2026-12-09-1500.md)

[Contribution arrival timings and public comparison links](runs/2026-12-09-1600.md)

[BonyanX contribution shortcut and keyboard and touch checks](runs/2026-12-09-1700.md)

[BonyanX services example link and history comparison](runs/2026-12-09-1800.md)

[Restore the marker on shared contribution links](runs/2026-12-09-1900.md)

[20:00 sprint fetch and handoff](runs/2026-12-09-2000.md)

[Main-content focus on shared links and browser history](runs/2026-12-09-2100.md)

[Focus restoration through the shared case and Contact journey](runs/2026-12-09-2200.md)

[Preserve the shared case history entry in WebKit](runs/2026-12-09-2300.md)

[Restore focus to Contact me on Home](runs/2026-12-10-0000.md)

[Return from the public BonyanX example](runs/2026-12-10-0100.md)

[Show the Selected work cue before React loads](runs/2026-12-10-0200.md)

[Keep the reader's place while React loads](runs/2026-12-10-0300.md)

[Preserve scroll after the Selected work shortcut](runs/2026-12-10-0400.md)

[Start loading Inter earlier on About](runs/2026-12-10-0500.md)

[Compare Home font delivery under a bandwidth limit](runs/2026-12-10-0600.md)

[Compare About font delivery under a bandwidth limit](runs/2026-12-10-0700.md)

[Verify static release at the root and under GitHub Pages](runs/2026-12-10-0800.md)

[Compare a published site with its expected build](runs/2026-12-10-0900.md)

[Run the full case navigation checks under the GitHub Pages path](runs/2026-12-10-1000.md)

[Review the merged portfolio and refresh the public preview](runs/2026-12-10-manual-release-audit.md)

[Prepare the first-time reader pilot and rehearse its live routes](runs/2026-12-10-1100.md)

[Check headings, landmarks, and keyboard order on the live portfolio](runs/2026-12-10-1200.md)

[Verify reflow with enlarged text and reader-defined spacing](runs/2026-12-10-1300.md)

[Preserve navigation and brand cues in forced colors](runs/2026-12-10-1400.md)

[Preserve link focus when the JavaScript bundle arrives late](runs/2026-12-10-1500.md)

[Rebuild the release candidate and compare it with the public hosts](runs/2026-12-10-1600.md)

[Compare cold phone-width loads before rollout](runs/2026-12-10-1700.md)

[Review the release candidate, test coverage, and rollout checks](runs/2026-12-10-1800.md)

[Publish the merged accessibility fixes and prepare the Wasmer upload](runs/2026-12-10-1900.md)

[Make case titles and descriptions available to link previews](runs/2026-12-10-2000.md)

[Verify HTTP response types for the portfolio and preview image](runs/2026-12-10-2100.md)

[Verify directory URLs and explicit index links after deployment](runs/2026-12-10-2200.md)

[Rebuild the draft and hand off the sprint](runs/2026-12-10-2300.md)
