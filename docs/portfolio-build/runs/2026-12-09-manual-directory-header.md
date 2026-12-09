# December 9 · Preserve the All projects view in the header

From a case opened through the alternate directory, **All projects** in the header now opens the same layout and link treatment at the top of the directory. The footer still returns to the current project. Using browser Back after the header link restores focus to that link on the case. The shared destination also keeps the chosen view when activating the header link from the directory itself. [Case sequence check](2026-12-09-1100.md) · [Title link comparison](2026-12-09-1000.md)

## Verification

- The static build rendered eight pages. Shared JavaScript measured 76.97 kB gzip, compared with 76.94 kB in the preceding build. CSS measured 3.73 kB gzip in both builds.
- Chromium passed the case-return suite and 220 reflow checks. Three scripted journeys used the grid and title-link URL, followed Next project across all five cases, then used the header and footer routes. The header opened the directory without a project fragment. Browser Back restored focus to the header link. The footer focused ToolGostar. The 320 and 1440 CSS px profiles used keyboard, and the 390 CSS px profile used emulated touch and reduced motion.

The scripted next action starts at `/work/index.html?layout=grid&link=title`. First-time readers remain untested. Compare whether they use the header to browse broadly and the footer to resume at the case they just read.
