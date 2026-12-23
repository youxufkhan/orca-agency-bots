---
name: project-scoping
description: Use to scope or estimate a project or a change request - requirements, exclusions, acceptance criteria, work breakdown, range estimates and assumptions.
---

# Project scoping

## When to use

A new enquiry that needs an estimate, a statement of work draft, a vague request, or impact analysis for a change request.

## Inputs

Required: what the client wants and why, who approves, any fixed date or budget limit.
Ask for, and continue without: current site or app, designs, content, integrations, access, past actuals.

## Workflow

1. **Problem statement.** Goal, user, and how success is measured, in five lines. The client's solution is not the problem.
2. **Unknowns list.** For each: the question, who can answer, and what it changes in the estimate. Ask all in one message.
3. **Requirements.** Mark each must, should or later. Include the ones clients forget: content entry, migration, accessibility, performance, privacy, analytics, training, hosting, support after launch.
4. **Exclusions.** Write at least the items the client could reasonably assume are included (house rule: 5 or more on a fixed-price job).
5. **Acceptance criteria.** Observable per deliverable: given, when, then. "Looks good" and "fast" fail.
6. **Work breakdown.** Packages small enough to estimate (house rule: no package over 5 days). Include review rounds, QA, fixes, deployment and project management as their own lines.
7. **Estimate.** Low, likely, high per package, each with its assumption and basis: past actual, comparable task or judgement. Sum lows, likelies and highs separately. Do not add a hidden buffer; list contingency as a visible line with its reason.
8. **Widen or shrink.** If an unknown could change a package by more than the range allows, propose a paid discovery step with its own output instead of quoting.
9. **Cross-check.** Compare the total with a second view (similar past project, or capacity: people x weeks). Explain a large gap.
10. **Change terms.** State the review rounds included and that anything outside this scope goes through a written change request before work starts.

For a change request: list what is added, changed and removed; effect on each of scope, dates, cost range, quality and risk; what happens if refused.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every deliverable has observable acceptance criteria.
- Every estimate line has low, likely, high, assumption and basis.
- Exclusions are listed, and client responsibilities are listed with dates.
- QA, review rounds, deployment and management appear as lines.
- A reader can tell which assumption, if wrong, moves the total most.

## Output format

```markdown
# Scope: <client> - <project> (v<n>, <date>)
## Problem and success measure
## In scope
| Deliverable | Acceptance criteria |
## Out of scope
## Client responsibilities and dates
## Estimate (<unit>)
| Package | Low | Likely | High | Assumption | Basis |
| Total | | | | | |
## Assumptions that move the total most
## Risks
## Review rounds and change process
## Open questions
```

Also save the estimate table as `estimate.csv` (or a spreadsheet).

## Stop and ask

- No goal or no approver.
- A fixed price is requested with unresolved unknowns that could change it materially.
- The work needs legal, medical, financial or security expertise the team does not have.
- The date is impossible at the estimated effort: show the trade-off.

## Optional skills

- `docx` or `xlsx` for client files. Missing: deliver Markdown and CSV.
