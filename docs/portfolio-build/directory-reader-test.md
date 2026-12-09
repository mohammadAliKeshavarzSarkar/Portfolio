# All projects reader test

Compare whether first-time readers recognize project titles as links and choose the case that fits their task. Both routes use the same row layout, project order, roles, confirmed dates, summaries, and case pages. The link’s wording and position change together. The result can guide the choice between these two treatments. Completed reader sessions **0**. [Title link comparison](runs/2026-12-09-1000.md) · [Date and role review](runs/2026-12-09-1200.md)

## Set up the comparison

Build one revision with `npm ci` and `npm run build:static` from `experiments/bonyanx-annotation`, then serve it with `npm run preview`. For the first pilot use the revision recorded in the [13:00 rehearsal](runs/2026-12-09-1300.md). Assign one of the following start paths per reader. Use the same device and input method within each task pair and leave each reader’s motion preference in place.

| Version | Start route |
| --- | --- |
| A · Separate case links | `/work/index.html` |
| B · Project title links | `/work/index.html?link=title` |

Use six independent first exposures for an initial pilot, one reader per task and version. Alternate the order of A and B between task pairs. Ask permission to take anonymous notes. Give the reader only their prompt and ask them to say when they have found what they need. Allow scrolling, Back, and alternative paths. Record any hint after the first pause or request for help.

| Visitor | Prompt to read | Facilitator check |
| --- | --- | --- |
| Client | Your team needs to publish a large product range and keep it up to date. Find a project that shows how Mohammad Ali might help. | Poushesh Caspian covers the public catalog, the staff workflow, and client collaboration. |
| Colleague | You need help adding a page to an existing site that another developer built. Find a project that shows how Mohammad Ali approached that kind of work. | Kala Chemie covers reading the existing code and adding the product catalog page within it. |
| Hiring manager | You need someone who has worked across interface design and front-end development to explain a technology company’s services. Find the relevant experience. | BonyanX establishes the website role. The services example belongs to the company’s public site. |

After the first case opens, ask what Mohammad Ali personally contributed and how the reader would get in touch. If they return to compare another project, note which interface they use and whether they regain their place.

## Record and decide

In private notes, record the anonymous session ID, task, version, device and input, first project action, first relevant case, assistance, and the reader’s paraphrase of the contribution. Also note whether they locate Contact without help and whether they can tell where the link leads. Summarize only de-identified observations. Score the first unaided relevant case and unaided Contact separately. Record the reason for any plausible alternate case.

Check for a repeated point of confusion, such as title links being overlooked or separate case links making a match harder to reach. Treat one reader per cell as an early signal. Confirm any apparent difference before choosing a default. Keep the geometry and scripted checks in the rehearsal record separate from reader outcomes. [Evidence prompts](project-evidence.md#review-the-current-cases)
