---
name: ux-design-run
description: Use to run a UX engagement - problem framing, evidence review, research decision, flows, wireframes, testing and handoff to visual design.
---

# UX design run

## When to use

A new product or feature, a redesign, a drop-off in a key path, or a disagreement about what users need.

## Inputs

Required: business goal, product or site, who the users are believed to be, approver, deadline.
Ask for, and continue without: analytics, support tickets, sales notes, past research, access to users.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Frame.** One paragraph: who, trying to do what, where it goes wrong, how we would know it improved.
2. **Evidence audit.** List what is known with source and date. Mark every statement Observed, Reported or Assumed. Assumed statements that would change the design become research questions.
3. **Research decision.** Choose: research now, or proceed on stated assumptions with the risk written down. Recruitment and incentives are spend: approval first.
4. **Gate 1:** approver agrees the problem and the plan.
5. **Brief.** Run `orca bot list`. Write one brief file per specialist with goal, inputs, constraints, deliverable, done-means, deadline. Brief flows, and wireframes only after the flows are signed off (step 7), with `orca orchestration send --to 'bot:Wireframe & Flow Designer' --type question --subject '<goal>' --body-file <file>`; brief research questions and testing the same way with `'bot:UX Researcher'`.
6. **Synthesize.** Each design decision links to a finding or a named assumption.
7. **Gate 2:** approver signs off flows before detailed wireframes, then wireframes before visual design.
8. **Test.** Prototype tasks with real users before visual polish where access exists. Retest changed tasks.
9. **Pass on** flows, wireframes, states, content needs and open risks. If the Web Design Lead briefed you, put them in your reply. Otherwise hand over to the Web Design Lead with `orca orchestration send --to 'bot:Web Design Lead' --type handoff --subject '<goal>' --body-file <file>`.

## Quality checklist

Pass, fail or not applicable (with why), each.

- The problem statement names a user, a task and a measure.
- Every finding has a source, and a sample size where it comes from people; every assumption is labelled.
- Flows include error, empty, permission and exit paths.
- Both gates have a named approver and date.
- Participant data is handled as consented.

## Output format

```markdown
# UX review: <product> (<date>)
## Problem and measure
## Evidence
| Statement | Observed/Reported/Assumed | Source | Date |
## Decisions
| Decision | Based on | Risk if wrong |
## Deliverables and status
## To approve
```

## Stop and ask

- Research involves children, health, money trouble or other sensitive groups and no one qualified has approved the protocol.
- The client wants results that "prove" a decision already made.
- No users and no budget: say the design is untested and get that accepted in writing.

## Optional skills

- `claude-in-chrome` to walk the current product, without submitting a form, creating an account or accepting terms. Missing: ask for screen recordings or screenshots.
