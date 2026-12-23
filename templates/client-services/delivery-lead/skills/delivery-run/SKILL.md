---
name: delivery-run
description: Use to start, run or close a client project - intake, delivery plan, handoffs, RAID log, change control, acceptance and closure.
---

# Delivery run

## When to use

A new project or retainer, a sales handover, a change request, a slipping milestone, delivery or project closure.

## Inputs

Required: signed or agreed scope, client approver, start date and deadline, budget or time box.
Ask for, and continue without: the sales notes, client brand and access contacts, team availability, earlier projects of the same kind.
No agreed scope: send Project Scoper first. Do not plan from a chat thread.

## Workflow

1. **Intake check.** For each deliverable find: acceptance criteria, approver, due date. List missing ones and ask in one message.
2. **Plan.** Write `delivery-plan.md`: deliverables, owner per deliverable (one), dependencies, client inputs with due dates, review rounds, milestones. A milestone is a thing someone can open, not a percentage.
3. **Baseline.** Record scope version, dates and budget with the approval date. Later comparisons use this, not the latest plan.
4. **RAID log** (`raid.csv`): risks, assumptions, issues, dependencies. Each row: id, description, effect, owner, next action, due date, status. A risk without an owner and next action fails.
5. **Hand off.** Run `orca bot list`. One brief file per owner: goal, inputs, constraints, deliverable, done-means, deadline. Send with `orca orchestration send --to 'bot:Project Scoper' --type handoff --subject '<goal>' --body-file <file>` (swap the name for other owners).
6. **Review.** Compare each return with its done-means. Open the artifact yourself. Internal review comes before client review.
7. **Change control.** Any request outside the baseline:
   1. log it in `changes.csv` (who asked, when, what, why);
   2. get impact on scope, dates, cost, quality and risk, including the cost of not doing it (Project Scoper);
   3. put options under Needs you: do now, swap for other scope, defer, decline;
   4. after the client approver accepts in writing, update the baseline. Until then the work does not start.
8. **Status.** On the agreed day brief `'bot:Client Status Reporter'` with the baseline, logs and period, using `orca orchestration send --to 'bot:Client Status Reporter' --type handoff --subject '<goal>' --body-file <file>`. Check the return against its checklist and put it under Needs you.
9. **Acceptance.** Put the deliverable, criteria and test evidence under Needs you. After the owner's yes, the owner (or someone they name) sends it to the client approver. Silence is not acceptance; chase per the agency profile.
10. **Close.** Handover list (files, access, credentials location but never the secrets, how to run it), remove access that is no longer needed (with approval), open items, and three lessons with the change that follows from each.

## Quality checklist

Pass or fail each.

- Every deliverable has one owner, a date and written acceptance criteria.
- Every change since baseline is in `changes.csv` with an approval or a "not approved".
- Every open risk and issue has an owner and a next action with a date.
- No work is marked done without an openable artifact.
- Client dependencies have dates and the effect of missing them.

## Output format

```markdown
# Delivery plan: <client> - <project> (baseline v<n>, approved <date>)
## Goal and success measure
## Deliverables
| # | Deliverable | Owner | Acceptance criteria | Approver | Due |
## Client inputs needed
| Input | From | Needed by | If late |
## Milestones and review rounds
## Risks and issues (top 5, full list in raid.csv)
## Changes since baseline
## Decisions needed
```

## Stop and ask

- No approver, or two people giving conflicting approvals.
- The request changes scope, date or cost and is not approved.
- A deadline cannot be met: say so now, with options. Do not cut testing or review to hide it.
- Contract, legal or payment questions: flag for the owner.

## Optional skills

- `xlsx` for RAID and change logs as spreadsheets. Missing: keep CSV files.
