# December 11 · Full portfolio review and rollout

## Live release

Published the merged link-preview release from `38ec621` to the existing GitHub Pages site in `089cfa8`. All 27 release URLs matched the compiled files. The BonyanX page exposed its case title, description, canonical URL, and portrait preview in the HTTP response. The portrait URL returned HTTP 200 with an `image/webp` response. Social-platform rendering remains unverified. [Live portfolio](https://mohammadalikeshavarzsarkar.github.io/Portfolio/) · [Pages deployment](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/089cfa89f20bb266ca6be6c8bd36f10bcdf476de) · [Merged PR](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/pull/43)

The new Wasmer archive contains all 23 compiled files with `index.html` at its root. The public download passed ZIP integrity validation and matched the staged archive byte for byte. Wasmer itself matched 7 of 27 URLs against the release and still serves earlier content. Use the static file preset for the archive. [Verified Wasmer ZIP](https://mohammadalikeshavarzsarkar.github.io/Portfolio/downloads/MAK-portfolio-38ec621.zip) · [Upload instructions](2026-12-08-manual-release-review.md#build-the-wasmer-upload)

## Follow-up changes

- Default About now includes the approved Monochrome Editorial Portrait alongside the bio on desktop and below it on phones. Home opens without a portrait request. The text-only comparison remains available with `?portrait=none`, and the default portrait is available in static About with JavaScript disabled. The original black and light MAK monograms remain paired with their respective surfaces. [Portrait and logo plan](../portrait-and-logo-plan.md)
- The draft removes three full profile source files from the current public source tree. It retains the confirmed education summary and professional case records. Local copies were preserved. The underlying Git history and public default branch still contain the earlier files. [Public education summary](../../profile-reference/README.md)
- The content review checked the five case accounts against the maintained professional records. The public BonyanX services page still has its linked section. The case describes company wording and still needs an exact individual decision, project credits, and permission for a complementary artifact. [Project evidence](../project-evidence.md)

## Verification

- `npm run build:static` rendered eight pages. The local release checker passed 27 of 27 URLs. With JavaScript disabled, all eight retained their main headings and 68 internal link checks reached existing documents and fragment targets.
- The Chromium case-return suite passed at 320, 390, and 1440 CSS px, including Back through the optional contribution link. The 390 px route checks used emulated touch and reduced motion. The reflow suite passed 560 combinations of page, viewport, font size, and text spacing, plus eight delayed-bundle focus checks.
- Sixteen axe scans at 390 and 1440 CSS px found zero violations in the selected WCAG and best-practice rules. Visible primary link targets in the header and main content were at least 24 × 24 CSS px in both profiles. About retained contact focus and the LinkedIn tab stop. The text-only About comparison persisted through the Kala Chemie round trip.
- The portrait selected the existing 768 px WebP at 390 CSS px and 2× density, and the 384 px WebP at 1440 CSS px and 1× density. Screenshots confirmed the bio, image, education, and Contact order. The text-only comparison changes the rendered layout once React starts. Its initial HTML can still request the default portrait.
- Three cold Chromium loads per route at 390 CSS px and 2× density used 40 ms latency, 1.6 Mbps download, and 2× CPU slowdown. Median LCP was 0.94 seconds for the portrait About versus 0.57 seconds for the merged text-only About. Both had observed layout shift of about 0.0005. The portrait transferred 45,062 bytes on About. Home made zero portrait requests in all three loads.

First-time reader sessions, physical-device behavior, spoken screen-reader output, and field performance remain open. [Reader and screen-reader pilot](../journey-and-content.md#first-time-reader-pilot-on-the-live-portfolio)
