# First-click pilot for project labels

Use this guide to test whether a prospective client, teammate, or hiring manager can choose a relevant project from Home without already recognizing the companies. The two variants and their implementation are described in the [11:00 comparison](../runs/2026-12-07-1100.md). Completed participant sessions: **0**.

## Setup

Use the same build for both variants. From `experiments/bonyanx-annotation`, run `npm ci`, `npm run build`, and `npm run preview`. The facilitator should open the assigned route before sharing the screen. Append the query to the Home URL when running from a hosted subdirectory.

| Treatment | Home route |
| --- | --- |
| Company names and the standard featured link | `/` |
| Project abilities as the links | `/?labels=abilities` |

Keep the same viewport class and input type across comparable sessions. Use the static annotation in both conditions and let the participant use their normal accessibility settings. Assign one first exposure and one task per participant using the [six planned assignments](assignments.csv). Match each task across both treatments. Record any previous exposure or variation in device and input.

## Five-minute session

1. Ask permission to take anonymous research notes. Start on Home. Say, “We’re testing this portfolio. Please use it as you normally would and tell me when you have found what you need.”
2. Read the assigned task. Avoid naming the likely project or pointing to the links. Record the first selected work link, even if it is in the directory or navigation, and whether the person needed a hint. If they open an intermediate navigation link, record that path separately from the first project opened.
3. After their first project choice, ask “What on this page helped you decide whether this was relevant?” Then ask what they understand about Mohammad Ali’s contribution and how they would reach him. Keep these answers separate from first-click scoring.
4. Record any hesitation, misreading, or expectation. If showing the other treatment, keep comments about it separate from first-exposure results.

| Task | Prompt | Scoring reference |
| --- | --- | --- |
| Catalog | Your team needs to put a broad range of products online. Which project would you open first to see if Mohammad Ali has handled something similar? | Poushesh Caspian. The case describes a large product catalog, administration panel, and work with the client's team. |
| Inherited | You need someone to add a page to a website that another developer started. Which project would you look at first to learn how Mohammad Ali approaches that? | Kala Chemie. The case describes reviewing the inherited codebase and fitting a new page into its structure. |
| Services | You’re reviewing candidates for a role that combines interface design and implementation. Which project would you open first to see how Mohammad Ali helped explain a company’s offerings online? | BonyanX. The case connects that role to an example from the public services page. Score recognition of the role separately from attribution of the specific service wording. |

## Notes and decision

In a private copy, record participant ID, task, treatment, viewport and input, prior exposure, first navigation, first project selected, help requested, what they pointed to, and where they looked for contact. Record reasonable alternative choices and their reasoning before assigning a score.

Report raw counts per treatment and task for intended first project, help needed, and independently identified evidence. These six sessions can expose confusing labels. Treat availability of a single respondent per task and treatment as a limit on comparison. Keep the current default while checking any apparent pattern against another round. Share only permitted de-identified findings.
