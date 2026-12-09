# December 9 · Full portfolio and static release audit

Reviewed the eight canonical pages, six active comparison routes, case and Contact flows, and the Wasmer-ready output. The current claims and academic details match the maintained professional and education records. BonyanX’s public page responded and still has the services section. The case treats the example as evidence of the company’s presentation. Specific personal attribution, complete team credit, and permission to publish stronger project artifacts still need confirmation. [Evidence map](../project-evidence.md) · [Professional experience](../../professional-experience/README.md) · [Confirmed education](../../profile-reference/README.md)

## Fixes

- Browser Back now restores the case footer link and scroll position after opening the next case or Contact. Before the fix, Chromium jumped back to the heading and changed focus. In the 390 CSS px reproduction, the BonyanX path jumped from 788 to 398 CSS px and Kala Chemie from 591 to 178 CSS px. Browser-history restoration now includes the existing case actions and the BonyanX evidence source link. New arrivals through the case fragment still focus the intended heading. [Navigation source](../../../experiments/bonyanx-annotation/src/main.tsx) · [Case regression checks](../../../experiments/bonyanx-annotation/tools/check-case-return.mjs)
- The static build now validates the HTTPS canonical on each page, generates `sitemap.xml` from those eight URLs, and includes a `robots.txt` pointing to it. Comparison query strings are excluded. [Static build](../../../experiments/bonyanx-annotation/tools/prerender.mjs)

## Verification

| Check | Result |
| --- | --- |
| Production output | TypeScript, Vite, and static prerender passed. The release contains 23 public output files, including eight HTML pages and the Inter license. At a `/portfolio/` prefix on a plain static server, all eight pages loaded with JavaScript disabled, their images and Inter loaded, and all 34 distinct internal links and fragments resolved. The sitemap set matched the eight canonicals. |
| Keyboard, touch, and reflow | The Chromium case-return suite and 220 reflow combinations passed. Six new Back paths at 320, 390, and 1440 CSS px checked both footer actions. The phone profile used emulated touch and reduced motion. |
| Automated accessibility | 28 axe-core 4.11.1 scans at 390 and 1440 CSS px found no violations or incomplete checks under the selected WCAG 2.0 and 2.1 A/AA and best-practice rules. No horizontal overflow, uncaught page errors, or unexpected same-origin request failures were observed in those visits. |
| Build size and layout stability | Vite reported 76.91 kB gzip for shared JavaScript and 3.73 kB for CSS. In the local Chromium load sample through font and image readiness, the highest observed sum of non-input layout shifts was 0.0138. This sample does not represent field performance. |
| Scroll motion | `measure:annotation` ran three paired 90-frame sweeps per profile at 390 CSS px with 4× CPU throttling and 1440 CSS px without throttling. The p95 frame callback interval was 16.7–16.8 ms for both static and reveal treatments. Reduced motion matched the static state. These are local scripted scroll measurements. |
| Dependencies | `npm audit` reported zero advisories in this environment. |
| Public endpoints | Wasmer returned HTTP 200 on all eight routes and served an earlier asset bundle. The production `robots.txt` and `sitemap.xml` returned 404. LinkedIn returned HTTP 999 to the automated check. The link still points to the supplied public profile. This audit did not deploy to Wasmer. |

Firefox could not open its temporary profile. WebKit launch reported a missing `libGLESv2.so.2`. Physical devices, spoken screen-reader output, and first-time readers remain unverified. The next public check is to verify the new file versions, two index files, and the case Back paths after a Wasmer rollout. [Wasmer build instructions](2026-12-08-manual-release-review.md#build-the-wasmer-upload)
