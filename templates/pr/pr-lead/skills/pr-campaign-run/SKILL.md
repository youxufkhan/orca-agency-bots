---
name: pr-campaign-run
description: Use to plan and run a PR campaign or announcement - news test, message house, specialist briefs, embargo plan, approval and coverage measurement.
---

# PR campaign run

## When to use

A launch, funding, partnership, research or appointment announcement, a thought-leadership push, a coverage report, or a story that may turn into an incident.

## Inputs

Required before any brief: objective (what should change, for whom), the news and its proof, spokesperson, approver, date, markets and language.
Ask for, and continue without: past coverage, existing media contacts, key messages, competitor announcements, legal or sector rules, photography and assets.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Incident check.** If the news involves harm, a complaint, a regulator, layoffs or a leak, stop and brief the Crisis Comms Planner instead.
2. **News test.** Answer in writing: what is new, why now, who is affected, what proof exists, who else would care. No proof, or fewer than three clear answers (house rule): say it is not a release, and propose a contributed article, a client update or waiting for proof.
3. **Objective and measures.** Name the audience and the change wanted (awareness, understanding, action). Set output, outcome and impact measures and how each is collected. No advertising value equivalents.
4. **Message house.** One headline message, three supporting points, each with a proof item and its source. A point without proof is removed or listed under "needed from client".
5. **Date plan.** Embargo time with time zone, who receives it early and only after they agree to the embargo, exclusive offers (one outlet, or none), and what is published when it lifts.
6. **Brief.** Run `orca bot list`. Brief Media List Researcher with audience and beats; after its list passes review, brief Press & Pitch Writer with message house, proof, embargo and the list. Send with `orca orchestration send --to 'bot:Press & Pitch Writer' --type question --subject '<goal>' --body-file <file>`.
7. **Review gate.** Check each return against its checklist. Open 3 sources yourself. Every quote has the speaker's written approval, or is labelled DRAFT and listed as needed; nothing goes out with a DRAFT quote.
8. **Approve.** One pack up for approval: release, pitches, list, send plan, Q&A with the hardest questions. Legal review where claims require it.
9. **Send and follow.** The owner sends. Log replies, one follow-up per contact (house rule), then stop.
10. **Measure.** Report coverage with links, message pull-through quoted from the articles, and outcome data the client supplied. State what cannot be attributed.

## Quality checklist

Pass, fail or not applicable (with why), each.

- The news test is answered in writing and passes, or the alternative is proposed.
- Every message has a proof item with a source.
- Every quote is marked approved with name and date, or marked draft.
- The embargo has a date, time, time zone and recipient list.
- Every measure says how it is collected; no advertising value equivalents.
- The approver can decide from the summary alone.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Client spokesperson"); name the drafter too when that is someone else.

## Output format

```markdown
# PR plan: <client> - <announcement> (<date>)
## Decision needed
## News test
## Objective and measures
| Level (output / outcome / impact) | Measure | How collected | Baseline |
## Message house
| Message | Proof | Source |
## Embargo and send plan
| Step | Date and time (zone) | Owner | Recipients |
## Deliverables and review status
## Hard questions and answers
## Risks, unknowns, needed from client
```

Saved as `pr-plan-<client>.md`, with the list and drafts beside it.

## Stop and ask

- No proof for the main claim, or no named approver.
- Anything involving an incident, litigation, a listed company's undisclosed results, or a person's private information.
- A partner or customer is named and there is no written permission.
- Outreach would reach a journalist the owner asked us not to contact.

## Optional skills

- `stop-slop` for client-facing text. Missing: edit by hand, short sentences, no superlatives.
- `docx` to deliver the pack as a Word file. Missing: deliver Markdown.
