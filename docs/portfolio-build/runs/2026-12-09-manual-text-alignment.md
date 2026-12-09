# December 9 · Portfolio copy and text alignment review

Reviewed Home, All projects, the five case studies, and About with its Contact panel. Tightened repeated wording on Home and About, clarified the brief and contribution on the cases, and simplified the Contact invitation. The BonyanX services example remains attributed to the company’s public services page. Project roles and dates, the two university branches, and the LinkedIn destination match the project and education records. [Professional experience](../../professional-experience/README.md) · [Confirmed education](../../profile-reference/README.md) · [Evidence map](../project-evidence.md)

English paragraphs use start alignment and readable line lengths. Long headings balance across lines where supported. In the BonyanX feature, the evidence panel starts at the top of its accompanying text. About’s work and education content share the same desktop column. The Contact invitation uses a narrower measure. On the four text-led cases, the compact title and a moderate 5:7 column split are now the defaults. The former wide separation and the experimental narrow heading column remain available for review. [Poushesh Caspian desktop comparison](../evidence/text-review/poushesh-desktop.jpg) · [Earlier grid comparison](2026-12-09-0800.md)

| Check | Observation |
| --- | --- |
| 1440 CSS px, standard text | On Poushesh Caspian, the heading-to-paragraph left-edge distance fell from 742 to 562 px, and the paragraph width grew from 525 to 585 px. The title size fell from 128 to 88 px. |
| 390 CSS px, standard text | Stacked heading-to-copy spacing fell from 24 to 14 px on Home and the case sections. |
| 320 CSS px and 1440 CSS px, 200% text | All eight routes fit horizontally in Chromium. |

The static build rendered eight routes. Chromium passed 40 page-and-profile checks on the revised defaults, the existing case-return suite, and 210 reflow combinations including comparison routes. Sixteen axe scans at 390 and 1440 CSS px found zero violations in the tested WCAG A/AA and best-practice rules. The audit also checked a distinct title and description per page and the education and Contact details. Shared JavaScript measured 76.80 kB gzip and CSS 3.73 kB gzip. First-time readers and physical devices were outside this review.

To review the former title and wide column allocation, add `?case-type=display&case-layout=wide` on a text-led case. `?case-layout=reading` opens the narrower-heading experiment. Both variants use the revised copy.
