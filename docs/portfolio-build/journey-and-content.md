# Portfolio journey and content

Home introduces Mohammad Ali Keshavarz before asking the visitor to choose a project. Open with his UI/UX and front-end role, what he builds, his current Computer Science studies, and the direction he is exploring. Explain how he works using examples rooted in the portfolio record. Then present five entry points based on the distinct problem each project involved.

| Stage | Visitor need | Content |
| --- | --- | --- |
| Home introduction | Understand what Mohammad Ali does and where he is headed | BonyanX role, value proposition, graduate studies, and systems and applied AI interests |
| How I work | Understand his approach before reading a case | Identify constraints, map information, and design and build accordingly |
| Selected work | Pick a story by the problem it addresses | Featured BonyanX evidence, then catalog management, extending a codebase, a one-day build, and adapting to a formal corporate brief |
| Project page | Understand the brief, individual contribution, and learning | A distinct shareable page per project with the source context and a predictable return link |
| About and Contact | Get education specifics and know how to reach him | Confirmed campuses and public LinkedIn |

The writing draws on the [professional experience record](../professional-experience/README.md) and [education corrections](../profile-reference/README.md). Dates and technologies are displayed where supported. The BonyanX on-site example is still a text paraphrase sourced from its public services page. A precisely attributed design decision, team credits, and a shareable image are still needed for stronger evidence.

## Verification

The production build passed. In Chromium, Home and Work exposed all five links at 320, 390, and 1440 CSS px. Across 30 visits, each link opened the appropriate detail and focused its heading. Browser Back from Home restored the originating link and scroll position. Explicit returns to Work focused the correct link. The 390 px profile used emulated touch and reduced motion.

The initial reflow check covered nine entry URLs at five widths and two root font sizes. The release candidate passed 560 combinations across 28 default and comparison routes, five widths, two text sizes, and two spacing settings. The first-time reader pilot tracks whether people can explain the role, find evidence, and reach Contact independently. [Current release review](runs/2026-12-10-1800.md)

[Desktop Home](evidence/expanded-journey/home-1440.png) · [Phone Home](evidence/expanded-journey/home-390.png)

## Sprint priorities

Validate whether first-time visitors can explain the role and approach from Home, then compare the project entries for distinctiveness and evidence. Refine pacing and motion around those tasks. Keep meaning and navigation available with reduced motion. Add verified project artifacts when available and focus future iterations on typography, responsive composition, and interactions that direct attention.

## First-time reader pilot on the live portfolio

Give each reader a single task on their first visit to the default Home. For an initial pilot, use one independent reader for each task. Ask permission to take anonymous notes and let readers use their usual device, input method, and accessibility settings. Open the plain Home URL and read only the task prompt. [Live Home](https://mohammadalikeshavarzsarkar.github.io/Portfolio/)

| Visitor | Prompt to read aloud | Facilitator reference |
| --- | --- | --- |
| Client | Your team needs to put a large product range online and keep it up to date. Find work that would help you decide whether to speak with Mohammad Ali. | Poushesh Caspian describes collaboration with the client and the staff who would maintain the catalog. |
| Colleague | Another developer started a site, and you now need to add a page. Find work that shows how Mohammad Ali might approach that. | Kala Chemie describes tracing the inherited code and building the catalog page within its structure. |
| Hiring manager | You need someone who can design and build a site that explains a technology company’s services. Find experience that would help you decide whether to interview Mohammad Ali. | BonyanX describes his website role and includes an example of the company’s service wording. |

After the reader chooses a case, ask what work they would approach Mohammad Ali for, what he did on that project, and what on the page supports that answer. Then ask them to show how they would get in touch and where that link leads. End the task once they identify the destination.

Keep a private note of the anonymous session ID, task, device and input, first navigation, first case, any help, the reader’s explanation of the role and contribution, and whether they found Contact without help. Record the reason for a plausible second case before scoring it. For BonyanX, record whether the reader attributes the services example to the company or to an individual. Share de-identified findings and keep the scripted checks timestamped in the run record. Completed first-time reader sessions **0**. [Evidence follow-ups](project-evidence.md#review-the-current-cases) · [Live rehearsal](runs/2026-12-10-1100.md)

For a screen-reader check, follow the hiring prompt from Home and note what the reader’s usual screen reader announces when BonyanX opens. Listen for the case heading and any role description the reader hears. Ask them to continue to Contact and identify the destination. Record the browser, screen reader, and reported announcement with consent. [Browser accessibility-tree rehearsal](runs/2026-12-10-1200.md)
