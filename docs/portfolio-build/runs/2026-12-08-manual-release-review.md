# December 8 · Manual portfolio and release review

Reviewed Home, the directory, all five case studies, About, Contact, and the active design comparisons. Cross-checked the role, project claims, education, and public contact link against the maintained professional records. The BonyanX services page responded and contains the services anchor. The page illustrates company wording. Personal authorship of the specific example, full team credits, and permission for a capture still need confirmation. LinkedIn returned HTTP 999 to the automated request, so profile access could not be confirmed here. [Project sources](../../professional-experience/README.md) · [Education record](../../profile-reference/README.md)

## Fixes and verification

1. **Readable static release.** The regular Vite output used an empty React root. The new `build:static` command fills the eight production pages from the React build. All eight showed their main heading with JavaScript disabled, and 34 distinct internal URLs and anchors resolved in that mode.
2. **Canonical URLs.** All eight entries now point search engines to the intended public route on Wasmer, including when a page loads with a design comparison query.
3. **Regression sweep.** The static build, 140 Chromium reflow checks, and case-return suite passed. Axe checked the eight canonical routes and four variation routes at 390 and 1440 CSS px with reduced motion. The 24 checks reported no violations or incomplete rules in the selected WCAG A/AA and best-practice rules. The sweep observed no page errors, failed same-origin requests, horizontal overflow, or broken links in the checks it ran. Screen-reader and first-time reader checks remain open.
4. **Hosting.** Wasmer returned HTTP 200 on all eight public routes and continued to serve the earlier build. Its dashboard redirected the Cloud browser to sign-in. A 13-file static release archive was built and its ZIP integrity verified. The archive contains only public site output and the font license.

## Build the Wasmer upload

From `experiments/bonyanx-annotation`, install the locked dependencies and run `npm run build:static`. The command uses a Playwright Chromium installation or a path supplied in `CHROMIUM_BIN`. For example, run `npx playwright-core install chromium` to install the supported browser, or use `CHROMIUM_BIN=/usr/bin/chromium npm run build:static` where system Chromium is already available. Upload the contents of `dist` with `index.html` at the archive root and the static file preset. Verify the home and a case URL after rollout.
