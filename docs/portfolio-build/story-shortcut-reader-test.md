# Reader test for the story-led Home shortcut

The two versions have the same introduction, cases, and navigation. The newer version adds **Browse projects** beside **See how I work**. Compare whether the extra action helps a first-time reader find a case without losing the introduction to Mohammad Ali’s working style. Completed reader sessions **0**. [Measured comparison](runs/2026-12-08-0900.md)

## Prepare the two versions

Run `npm ci`, `npm run build`, and `npm run preview` from `experiments/bonyanx-annotation`. Use the same build for both conditions so readers see the same revised copy.

| Condition | Start route |
| --- | --- |
| A · Story action | `/?labels=abilities&journey=story&story-action=only` |
| B · Story action and project shortcut | `/?labels=abilities&journey=story` |

Leave the annotation setting at its default and respect each reader’s motion preferences. Keep the device and input method comparable within a task. The [09:00 run](runs/2026-12-08-0900.md) records the earlier two-build rehearsal separately.

Use one first exposure per participant. For a six-reader pilot, pair each task across A and B. Alternate the order of the two conditions within successive task pairs.

## Facilitate the session

1. Ask permission to take anonymous notes. Say, “We’re testing the site. Use it as you normally would and tell me when you’ve found what you need.”
2. Read only the assigned prompt. Let the reader scroll and choose their own path. Record their first navigation and first project selection separately. If they ask for help, note where and what they expected to happen before offering a hint.
3. Once they finish, ask what led them to pick that case and what it showed about Mohammad Ali’s contribution. Then ask how they would contact him. Follow the [case evidence guide](project-evidence.md#review-the-current-cases) for the case-specific question.

| Task | Read to the participant | Facilitator reference |
| --- | --- | --- |
| Client | Your team needs to publish and maintain a large range of products online. Find a project that would help you decide whether to work with Mohammad Ali. | Poushesh Caspian documents client collaboration and exploration of catalog administration. |
| Colleague | You need someone to add a page to a website another developer started. Find a project that shows how Mohammad Ali would approach that. | Kala Chemie documents reading an existing codebase and adding a catalog page within it. |
| Hiring manager | You’re hiring for interface design and front-end development. Find a project that shows how Mohammad Ali helped a company explain its services online. | BonyanX establishes his website role. The public services example illustrates the company’s wording. Authorship of that specific example still needs confirmation. |

## Record and decide

Use a private copy for one row per reader. Record anonymous ID, assigned version and task, device and input, first navigation, first case, whether they needed help, what they said about the contribution, and where they looked for Contact.

Compare raw counts by task and version for unaided first relevant case and unaided Contact. Record any reasonable alternate choice and its reasoning. The client and hiring-manager tasks show whether readers can find work beyond Kala Chemie. The colleague task shows whether the story is still easy to reach. Treat one reader per task and version as an early signal. Confirm an apparent difference with more independent readers before choosing the default. Share de-identified findings only.
