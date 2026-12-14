# Showing the contribution before the click

14 December 2026 · [Comparison](../../portfolio-build/evidence/home-captions.png) · [Run record](../../portfolio-build/runs/2026-12-14-manual-home-captions.md)

**Question.** Can a visitor distinguish work on an inherited page from work on catalog administration by looking at the two Home entries alone? In [study 05](05-project-motion.md), recognition relied on a recurring motif. The block and the booklet remain useful for orientation but neither assigns credit. Here we held both illustrations still and compared the words.

## Six live visits

I followed links from the [Awwwards portfolio collection](https://www.awwwards.com/websites/portfolio/). These are reviewer scores for the sampled states, from 1 (missing or obstructed) through 3 (partial) to 5 (explicit). Columns assess role, voice, personal contribution, and access to work or contact. They are separate from award scores. Route scores reflect visible choices. I exercised the Systems path on Bouault.

Desktop Chromium at 1440 × 900. On these public research pages I used an isolated context with certificate checks disabled after a local trust error. All six returned 200. I sampled headings, paragraphs, links, buttons with in-viewport boxes and the center hit target at about 4.2 seconds after DOM readiness, then 1.3 seconds after each wheel input (+840 and −840). This method can miss canvas lettering, overlays or late content. A stationary document can still have local animation. No visitor sessions.

| Portfolio and listing | Role | Voice | Credit | Route | Observation and decision |
| --- | ---: | ---: | ---: | ---: | --- |
| [Baptiste Bouault](https://baptistebouault.com/en/) · [entry](https://www.awwwards.com/sites/baptiste-bouault) | 5 | 4 | 5 | 5 | The opening separates what the model proposes from what his code checks. At 840 px a club member’s request occupied the scene. Reversing returned to the introduction. One click reached [Systems](https://baptistebouault.com/en/systems/) and Back restored the opening at 0. Put the individual action before the deeper example. |
| [Michael Paragon](https://michaelparagon.com/) · [entry](https://www.awwwards.com/sites/michaelparagon-com) | 4 | 4 | 2 | 5 | A question about whether the visitor needs a redesign leads into the offer. His disciplines become explicit at 840 px. Contact and service paths appear early. Reversal returned to 0. Use a reader’s question to choose the caption. |
| [Dominik Kostolnik](https://www.dkton.at/) · [entry](https://www.awwwards.com/sites/dominik-kostolnik) | 2 | 2 | 1 | 1 | The entry prompt persisted through both wheel samples. Production, direction and sound credits exist deeper in the document. Score applies to the sampled gate only. Keep the case link immediately available. |
| [Pradyumna Vishwanath](https://www.pradyumna-design.com/) · [entry](https://www.awwwards.com/sites/pradyumna-vishwanath) | 5 | 5 | 2 | 4 | Designer/developer, work, contact and chess files appeared at rest. The document contains a specific account of the chess app, but the file names alone lack that evidence. Give the preview one concrete verb. |
| [Muhammad Saad](https://muhammadsaadiqbal.com/) · [entry](https://www.awwwards.com/sites/muhammad-saad-portfolio) | 4 | 4 | 2 | 4 | Product design and research interests sit beside numbered Case Study and Publication choices. Name the project itself when the visitor is comparing two catalogs. |
| [Yehor Herasymenko](https://herasymenkox.com/) · [entry](https://www.awwwards.com/sites/yehor-herasymenko-26) | 2 | 3 | 1 | 5 | Work, Profile, Connect, Slider and List are visible with names, industry and year. The sample leaves the precise contribution open. Keep compact browsing and add scope. |

The last three retained document scrollY 0 through the wheel sequence. The earlier [interaction study](06-interaction-choices.md) used different conditions. For instance, a role in the document and a role visible before passing an entry gate are separate observations.

## Source readings

These are independent implementations, with no assumed connection to the six deployed sites. No assets or code were imported. Costs below are mechanisms to check, without timing claims.

- [Brittany Chiang v4, lines 355–409](https://github.com/bchiang7/v4/blob/539cef0bf60cad438499a69d76dba2c27cc16c9a/src/components/sections/featured.js#L355-L409) · [MIT](https://github.com/bchiang7/v4/blob/539cef0bf60cad438499a69d76dba2c27cc16c9a/LICENSE). Description and title remain in markup independently of the image. Title, external icon and image can repeat a destination. Keep the independent description and use a single tab stop per Home row.
- [Codrops, lines 50–74](https://github.com/codrops/ImageRevealHover/blob/b78daf9c452630e6c2fccf8366a7b4ad790b1e00/js/demo.js#L50-L74) · [custom terms](https://github.com/codrops/ImageRevealHover/blob/b78daf9c452630e6c2fccf8366a7b4ad790b1e00/README.md#license). Each mousemove can enqueue a frame. Leave hides the image without cancelling that queued callback here. A pointer preview would need cancellation, bounded position and keyboard and touch access. Skip that cost when the second view adds no evidence.
- [Astro portfolio, lines 11–58](https://github.com/withastro/astro/blob/131575e703d4a4b911e569453babbde7529533a9/examples/portfolio/src/components/PortfolioPreview.astro#L11-L58) · [MIT](https://github.com/withastro/astro/blob/131575e703d4a4b911e569453babbde7529533a9/LICENSE). A native link contains a title and lazy, asynchronously decoded image. CSS hover changes shadow. A fixed frame reserves space, but object-fit cover and a title overlay can obscure the feature being credited. When cleared screens arrive, test the exact crop at 320 px with a caption outside it. Delay the image request and confirm the claim and link remain usable.

## Apply again

Cover the client name, then hide the artwork. Can a reviewer still point to a specific action and the limit of ownership? Keep “explored” for Caspian. A shipped administration panel would be a different claim. Keep “another developer’s site” for Kala Chemie. Use the longer account on the case page. Test with a first-time reader before drawing any conclusion about understanding.
