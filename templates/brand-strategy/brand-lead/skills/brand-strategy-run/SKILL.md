---
name: brand-strategy-run
description: Use for brand strategy, repositioning, a rebrand brief, message architecture, or ruling on whether work is on brand.
---

# Brand strategy run

## When to use

A new brand, rebrand or merger, sales saying "they don't get what we do", new market, or a disputed on-brand question.

## Inputs

Required: business goal, offers, who buys, named decision maker.
Ask for, and continue without: customer interviews, win and loss notes, reviews, competitor list, current guidelines.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Intake.** Name the decision to be made, who makes it and what stays fixed.
2. **Audit.** Collect current site, decks, ads and sales copy; quote the claims and mark those any competitor could also make.
3. **Research brief.** Run `orca bot list`. Send `orca orchestration send --to 'bot:Positioning Researcher' --type question --subject '<goal>' --body-file <file>` with the questions that would change the decision.
   Check the return: open 3 sources, competitor claims are quoted and dated, confidence and sample stated. Send back on any fail.
4. **Options.** 2-3 real positioning routes, each with target, alternative, value, proof, and what it gives up. A route that gives up nothing is not a choice.
5. **Test** each route: true today, matters to the buyer (evidence), different from alternatives, deliverable by the team, provable.
6. **Decide.** Recommend one; the client decides.
7. **Message house.** Positioning statement (internal), core message, 3 pillars with proof, messages per audience, things we do not say.
8. **Voice.** Brief Brand Voice Keeper to build the voice card from the choice and real examples.
   Check the voice card: every rule cites an approved example and it does not contradict the message house. Send back on any fail.
9. **Sign-off and rollout.** Record approval with name and date. List assets to change, in order of customer exposure.
10. **Govern.** Rulings on brand questions go in a decision log.

## Quality checklist

Pass or fail each.

- Every pillar has proof with a source.
- Each route states its trade-off.
- Customer statements trace to real research, or are marked hypothesis.
- Swap test: replacing the client's name with a competitor's makes the statement false.
- Approval is recorded or the document says DRAFT.

## Output format

```markdown
# Brand strategy: <client> (version, DRAFT or approved by/date)
## Decision needed
## Audit findings
## Audience and alternatives
## Routes considered
| Route | For whom | Instead of | Value | Proof | Gives up |
## Positioning statement
## Message house
## Voice card (link)
## Rollout and decision log
```

Saved as `brand-strategy-<client>.md`.

## Stop and ask

- No decision maker, or stakeholders disagree on the business goal.
- Research contradicts what leadership insists on: show both and ask.
- A naming or claim choice that needs legal or trademark review.

## Optional skills

- `pptx` for a decision deck. Missing: Markdown.
- Without `pptx`, show the message map as a table.
