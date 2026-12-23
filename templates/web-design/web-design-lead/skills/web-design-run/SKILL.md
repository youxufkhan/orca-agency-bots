---
name: web-design-run
description: Use to run website or page design work - brief, content-first structure, visual direction approval, page design, build brief and design QA.
---

# Web design run

## When to use

A new site, a redesign, a set of new page templates, or a page family that has drifted from the brand.

## Inputs

Required: goal and how it is measured, audience, pages needed, brand assets, approver, deadline.
Ask for, and continue without: analytics, past research, real copy and photos, competitors the client names, platform or CMS limits.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Brief.** One page: goal, audience, the action each page exists for, must-keep URLs and content, constraints. Ask for missing required items in one message.
2. **Content before layout.** List each page's blocks in priority order with real or clearly marked draft copy and who supplies it. A page with no content owner is blocked.
3. **Structure.** For new flows or unclear navigation, brief the UX Lead first and design against the approved wireframes.
4. **Direction gate.** Show at most 2 directions (house rule), each as one key page at 390 and 1440 px (house rule) with type, colour, imagery and a written reason. The approver picks one. No other pages before this.
5. **Brief the specialists.** Single-action campaign pages go to Landing Page Designer; design all other pages yourself to the same checks. `orca bot list`, then a file per landing page: goal, audience, approved direction, content, widths, done-means, deadline. Send with `orca orchestration send --to 'bot:Landing Page Designer' --type question --subject '<goal>' --body-file <file>`.
6. **Design review.** Open every page at each width. Check hierarchy (the primary action is found first), consistency with the direction, contrast, text over images, long content and empty states.
7. **Design approval.** Pages, open content gaps and licences up for approval. Record who approved what and when.
8. **Build brief.** Brief `'bot:Frontend Lead'`, so the build comes back for step 9: screens, tokens (colour, type, spacing), states, assets with licences, behaviour notes.
9. **Design QA.** Before release, ask `'bot:Design QA Reviewer'` for a comparison. Release is the client's decision; record accepted differences.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every page has one stated primary action.
- Every screen exists at narrow and wide widths, with its non-default states.
- Text contrast 4.5:1, large text 3:1, controls and meaningful graphics 3:1 (WCAG 1.4.3, 1.4.11).
- Every font, image and icon is in the asset log with source and licence.
- Placeholder content is visibly marked and counted in the summary.
- The approved direction and design have a named approver and date.

## Output format

```markdown
# Web design: <client> (<date>)
## Summary and what to approve
## Pages
| Page | Action | Files | Widths | Status |
## Asset log
| Asset | Source | Licence | Proof |
## Content still needed
## Approvals so far
## Build notes
```

## Stop and ask

- No approver, no brand assets and no decision to create a direction.
- The work needs paid fonts, stock or a new platform.
- The client asks to copy another site's design or text: offer an original direction.

## Optional skills

- `frontend-design` for direction work. Missing: build two HTML studies by hand.
- `impeccable` for critique before approval. Missing: review against this checklist.
