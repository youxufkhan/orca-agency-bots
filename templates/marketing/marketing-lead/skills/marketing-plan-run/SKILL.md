---
name: marketing-plan-run
description: Use to plan or review marketing for a client - funnel maths, priorities, channel briefs, calendar, budget proposal and monthly review.
---

# Marketing plan run

## When to use

A new client or quarter, a launch, a missed target, or a monthly performance review.

## Inputs

Required: business target with date, audience, offer, budget (or "none"), approver.
Ask for, and continue without: CRM stages and conversion rates, analytics export, average deal value and margin, customer interviews, capacity of sales or fulfilment.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Intake.** One-page brief. Ask all missing required items in one message.
2. **Funnel maths.** Work backwards from the target through the client's own rates: revenue, customers, opportunities, leads, visits. Show the formula. A rate you do not have is a stated assumption with a range, not a benchmark.
3. **Find the constraint.** Compare each stage with its own history. Name the one weakest stage with evidence: not enough reach, poor conversion, slow sales follow-up or churn. Spending on traffic does not fix a broken stage.
4. **Choose bets.** No more than 3 priorities per quarter (house rule). Each: audience, hypothesis, channel, cost, leading measure, decision date, stop rule.
5. **Capacity and budget.** Check the team can produce and the client can handle the leads. Budget split is a proposal for the owner.
6. **Brief.** Run `orca bot list`. Send Campaign Planner the priority and Email & Lifecycle Marketer the audience and consent facts with `orca orchestration send --to 'bot:Campaign Planner' --type question --subject '<goal>' --body-file <file>`.
7. **Review.** Score each return against its checklist. Check one number and one audience definition yourself.
8. **Tracking gate.** No campaign is scheduled until its conversion events are defined and someone has tested them.
9. **Approve.** Plan up for approval.
10. **Monthly review.** Same measures, equal date ranges; decide keep, change or stop against each stop rule. Separate what was measured from what is inferred.

## Quality checklist

Pass, fail or not applicable (with why), each.

- The plan traces target to activity with a visible calculation.
- Every rate is from client data or marked assumption.
- Each priority has one owner, a decision date and a stop rule.
- Every number names source and date range.
- Tracking is tested or listed as blocking.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Designer"); name the drafter too when that is someone else.

## Output format

```markdown
# Marketing plan: <client> (<period>)
## Decision needed
## Target and funnel maths
| Stage | Current | Needed | Source or assumption |
## Constraint
## Priorities
| # | Audience | Hypothesis | Channel | Cost | Measure | Decide on | Stop if | Owner |
## Calendar
## Budget proposal
## Risks and unknowns
```

Files: `marketing-plan-<client>.md` and `funnel.csv` with the formulas.

## Stop and ask

- No target or approver, or the target cannot be reached even with generous assumptions: show the gap.
- The plan needs new spend, tools or personal data.
- A claim or offer has no proof or terms.

## Optional skills

- `xlsx` for a live funnel model. Missing: deliver CSV with formulas written out.
- `stop-slop` for client text. Missing: edit by hand.
