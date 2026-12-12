# December 12 · Choosing what to read after a case study

[First preview](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/case/index.html#case-next) · [Last preview](https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/work/toolgostar.html#case-about) · [Merged gallery](https://mohammadalikeshavarzsarkar.github.io/Portfolio/work/index.html) · [Static ZIP](https://mohammadalikeshavarzsarkar.github.io/Portfolio/downloads/MAK-portfolio-bf1c046.zip)

## Visitor decision

The old ending gave visitors a company name with little context for the next click. The four new previews pair the next name with a question about the work. The fifth case leads to the person behind the projects. A client can still choose Get in touch directly, a teammate can follow a technical question, and a hiring manager can return to the directory or continue to About. These are proposed paths, with scripted browser checks so far.

| At the end of | What the next link offers |
| --- | --- |
| BonyanX | Planning a catalog for shoppers and staff with the Poushesh Caspian team |
| Bonyan Poushesh Caspian | Reading inherited code before adding the Kala Chemie catalog |
| Bonyan Kala Chemie | Choosing what to build in one day for a coffee cup manufacturer |
| Bonyan Ghahveh Khavarmiane | Handling hosting issues on a first professional project |
| ToolGostar | The editorial portrait, a link to About and a short introduction to the subjects covered there |

The [professional records](../../professional-experience/README.md) support the questions. The [previous Awwwards study](../../reference-study/skills/05-project-motion.md) informed the numbered sequence, stable image frame and personal closing. The same original illustrations that appear in [the gallery](2026-12-12-manual-project-motion.md) identify each case. They illustrate the briefs and make no claim to be client work samples. No changes to the SVG logos, no new personal claims and no new dependencies.

## Interaction and layout

Following the [MAK design notes](../brand-and-design.md), the illustration moves within a fixed frame. The link, question and project name stay in place. The arrow and Signal rule respond to focus, hover or press. Back restores the initiating link even when a tap on the artwork leaves focus on the document. Reduced motion leaves the art still and gives immediate feedback. Unsupported scroll timelines leave the default illustration visible.

- A side-by-side check at 820 px favored an inset frame because the original artwork sat flush against the left edge with empty strips above and below it. At 320 px with 200% root text and expanded spacing, the original grid split “Project” and left the last letter of “Khavarmiane” on its own. The label and title now use the full row in narrow containers. The reflow test checks individual words in both.
- The preview uses Inter at weight 680 for names. Paper on Ink gives 16.32:1 contrast and the secondary text gives 11.64:1. Chromium forced colors underlined the titles and retained a 3 px focus outline. On the wide gallery, pausing the old caption on its first frame exposed a 3.32:1 contrast ratio. Retaining the 8 px entrance and removing the fade restored 16.32:1. The interaction suite now pauses that frame to check opacity.
- On WebKit at 1366 × 850 a late fragment scroll left the role 50 px from the top behind an 80 px header. The title now reserves space for the intro padding, byline illustration and title margin. Four repeated Home openings kept the role at 206 px and scroll at zero, including after the page settled.

## Verification

The static build compiled TypeScript and rendered eight pages. Tests used Playwright on Linux. Phone viewports and touch were emulated. Firefox used a temporary local profile with its content sandbox disabled. WebKit used the local runtime libraries.

- Chromium 156, WebKit 27.2 and Firefox 159 passed the final interaction suite. This included forward and reverse scroll, a stationary target on hover, opening a case through the artwork, a reduced-motion tap through the portrait, history focus and the gallery caption check.
- Chromium passed 560 reflow combinations and nine delayed-load checks. After the caption fix, 16 automated axe scans on eight routes at 390 and 1440 px reported no violations under the selected WCAG A, AA and best-practice rules. All 164 keyboard stops passed the 24 px size, centre hit and header clearance checks. Without JavaScript the eight pages had headings and all 79 internal link destinations existed. The reflow run preceded the caption and fragment margin changes. The axe and keyboard checks preceded the fragment margin change.
- The final Chromium case navigation suite passed at 320, 390 and 1440 px under the project path. One concurrent run timed out waiting for Tab to reach the optional BonyanX evidence link at 320 px with 200% text. The complete rerun and ten targeted repetitions passed. The cause of that single timeout remains unconfirmed.
- On the published preview, Chromium followed the first case through all four previews and the portrait link to About at 320, 390, 820 and 1366 px. At the Kala Chemie ending, sampling the illustration on entry, halfway through its animation and at rest produced scales of 1.14, about 1.07 and 1. Reversing scroll reversed the sequence. With reduced motion it stayed at 1 throughout. Home, Compact view, case return and Contact were also checked on the public site at 390 and 1366 px.

From `experiments/bonyanx-annotation`, run `npm ci`, `npm run build:static`, `npm run test:interactions`, `npm run test:reflow` and `npm run test:case-return` with compatible Playwright browsers. The interaction suite accepts `BROWSER_ENGINE=webkit` or `BROWSER_ENGINE=firefox`. Set `CHROMIUM_BIN` when using an installed Chromium. Use `npm run test:release -- https://mohammadalikeshavarzsarkar.github.io/Portfolio/motion/` to compare a matching build to the host.

## Scrolling cost

Three alternating pairs of local Chromium sweeps compared the merged gallery with the preview on Kala Chemie. Each sweep covered the whole page down and back over 90 animation frames. The 390 × 844 viewport used 4× CPU slowdown, and 1366 × 850 used native CPU. The measurements preceded the fragment margin fix and started at the top of the page without a fragment.

| Width | Scroll distance to bottom, merged / preview | p95 frame interval, both builds | Intervals over 25 ms out of 270, merged / preview |
| --- | --- | --- | --- |
| 390 | 380 / 525 px | 16.7–16.8 ms | 1 / 1 |
| 1366 | 433 / 739 px | 16.7–16.8 ms | 0 / 0 |

The largest observed layout shift sum in the preview was 0.004693. These are callback timings over different distances on a test machine. The final CSS and JavaScript together increased by 1,043 bytes at gzip level 6. The markup includes inline illustrations and the last case requests the existing portrait. The main bundle difference excludes those costs.

## Release and next decision

- [PR 46](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/46) had merged. The [primary site](https://mohammadalikeshavarzsarkar.github.io/Portfolio/) now serves that gallery via [5da5dfa](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/5da5dfa2c28eb37b844fc30dc5257db6c2016f34). All 27 release URLs matched its build.
- The [preview source](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/bf1c04695447f7a16c9540b6f372a44676fea6b6) is on `portfolio-ui-sprint`. The [Pages deployment](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/2b0490217fb453e06bd8d34f71a8e7c6d47496bd) updated the preview and download. All 27 preview release URLs matched. The downloaded 421,538-byte archive matched the staged ZIP byte for byte. All 23 files passed integrity checks with `index.html` at the root. Wasmer was unchanged.
- Ask a first-time visitor to choose another case after reading BonyanX and describe the work they expect to see. Check whether they can also find Contact without following the sequence. Real-reader feedback, physical phone testing and spoken screen-reader output remain open.
