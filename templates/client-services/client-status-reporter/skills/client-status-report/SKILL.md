---
name: client-status-report
description: Use to draft a client status update or weekly report - progress against baseline, status rating, risks, changes and decisions needed.
---

# Client status report

## When to use

The weekly or fortnightly update, a steering meeting, or the moment a milestone is at risk.

## Inputs

Required: baseline plan, current task state, previous report, period dates.
Ask for, and continue without: time spent against budget, RAID log, change log, demo links.

## Workflow

1. **Collect evidence** for the period: closed tasks, merged work, deployments, files delivered, approvals received. Note the source of each.
2. **Check "done".** Done means it meets its acceptance criteria and can be opened. Anything else is "in progress" with what remains.
3. **Compare with baseline.** Per milestone: baseline date, forecast date, difference, reason. Do not move the baseline date.
4. **Check last report's promises.** Each planned item is done, moved (new date and reason) or dropped (who decided).
5. **Rate** schedule, budget and scope separately (house rules):
   - Green: forecast within baseline, no action needed from the client.
   - Amber: at risk; a named action can recover it.
   - Red: will miss the baseline without a decision on date, scope or cost.
   No data for a rating: write "unknown", not Green.
6. **Risks and decisions.** Only those the reader can act on. Each decision: the question, options, recommendation, date needed, effect of no answer.
7. **Write** for a reader with two minutes: status first. Under one page (house rule).

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every done item has a link or file name.
- Every Amber or Red says why, what recovers it and by when.
- Every item promised last time is accounted for.
- Approved and pending changes are kept apart.
- Budget figures name their source and date, or say "not available".
- Nothing internal or belonging to another client appears.

## Output format

```markdown
# Status: <project>, <period>
**Schedule:** G/A/R/unknown  **Scope:** ...  **Budget:** ...
## In one paragraph
## Decisions we need from you
| Question | Options | Our recommendation | Needed by |
## Done (with links)
## Next period
## Milestones
| Milestone | Baseline | Forecast | Why different |
## Risks and issues
## Changes (approved / waiting)
```

## Stop and ask

- No baseline: report activity only and ask for one.
- Sources disagree about what is done: ask the owner of the task.
- A Red status or a budget overrun: tell the Delivery Lead before the draft goes anywhere.

## Optional skills

- `stop-slop` to tighten the wording. Missing: cut filler by hand.
