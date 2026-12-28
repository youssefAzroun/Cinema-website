# QA and Definition of Done

**Author:** Ashkan (QA & Definition of Done)
**Version:** v6 – 28 Dec 2026

Questions or changes to this document: ask the author first please.

## Definition of Done

A card is done when:

- A card can really only be done if people stop assigning QA (Ashkan) as a reviewer, otherwise he'll just block every PR from merging (as he has so far).
- The acceptance criteria are met.
- The PR has been reviewed and approved by at least 2 team members.
- `npm run lint:check` and `npm run format:check` pass.
- `npm run test` passes (if the card has tests).
- There are no errors in the console.
- It works on mobile, tablet and desktop.
- It is merged and works on GitHub Pages.

## PR workflow

1. Before opening a PR, the developer tests the card and runs `npm run lint:check` and `npm run format:check` locally.
2. The developer creates a PR with the Jira ID in the title, makes sure the branch is up to date with `main` with no conflicts, and moves the card to "In Review".
3. At least 2 team members review and approve the PR. Everyone aiming for VG also reviews at least 4 PRs.
4. When the PR has 2 approvals, anyone in the team can merge it.
5. After the merge, the developer checks that the DoD is met and moves the card to "Done".

## QA testing

QA (Ashkan) does not block PRs and starts behaving himself. During review, QA gives feedback as a comment in the PR, and the developer decides what to change.

1. QA tests cards after they are merged and in "Done" in Jira, on GitHub Pages.
2. QA tests against the acceptance criteria, the DoD and the checklist below.
3. If QA finds bugs, QA creates a bug card as a subtask under that task.
4. If you find the QA to be annoying just yell at him, he'll stop being annoying right away.

## Naming

- Jira ID in the branch name, commits and PR title, e.g. `feature/SCRUM-38-site-texts` and `SCRUM-38: Site texts in JSON`.
- Never push directly to `main`.

## What QA tests

- That the acceptance criteria and the test on the card are met.
- That it looks like the design in Figma.
- Mobile first: 375 px, 768 px and 1280 px (same as the breakpoints in `_variables.scss`).
- That images have alt text and you can navigate using the Tab key.
- That movie data and showtimes are loaded from JSON. And that header, navigation and footer texts have `data-i18n` keys (responsibility of the QA to add the data-i18n keys).

## Accessibility and SEO

Every page must have:

- `lang` on `<html>`.
- A unique `<title>` and `<meta name="description">`.
- Exactly one `<h1>`.
- `aria-label` on icon buttons (search, menu, language switcher).

## Lighthouse

Contrast, accessibility and SEO are tested with Lighthouse (Chrome DevTools) on GitHub Pages. Problems become bug cards in Jira.

## Bugs

- Found during review: a feedback comment in the PR.
- After merge: a bug subtask in the task in question, describing what happened, where, and how to reproduce it, with a screenshot.

Quality is the whole team's responsibility.

## Version history

| Version | Date        | Change                                                                                                                                                                                                                                                                                                        |
| ------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v1      | 15 Dec 2026 | First QA & DoD proposal by Ashkan, posted in Slack.                                                                                                                                                                                                                                                           |
| v2–v3   | 16 Dec 2026 | PR flow agreed with Youssef and the team; accessibility and SEO rules added.                                                                                                                                                                                                                                  |
| v4      | 21 Dec 2026 | Self-test step, `npm run test`, naming rules and Lighthouse section added.                                                                                                                                                                                                                                    |
| v5      | 22 Dec 2026 | Merge rule from the 22 Dec stand-up: 2 approvals, anyone in the team can merge. Author added.                                                                                                                                                                                                                 |
| v6      | 28 Dec 2026 | Decided at the 28 Dec meeting: QA came to his senses and agreed to not annoy people with every tiny little fault. Thus QA now tests after merge and Done instead of before, and gives feedback as PR comments instead of blocking. Bug cards become subtasks (no new cards in the sprint backlog mid-sprint). |
