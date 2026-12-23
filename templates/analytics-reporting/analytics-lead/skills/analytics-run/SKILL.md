---
name: analytics-run
description: Use to plan and run analytics work - measurement plan, data quality gate, specialist briefs, review and reporting.
---

# Analytics run

## When to use

A new client or product, a redesign, numbers that do not add up, a new goal, or the reporting cycle.

## Inputs

Required: business goal, the decisions reports should inform, sites or apps in scope, period, agreed metrics, exports or read access, approver.
Ask for, and continue without: existing tracking plan, CRM or order totals, consent tool.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Questions first.** 3 to 7 questions the client will act on. A metric with no question is dropped.
2. **Measurement plan.** For each: metric, exact definition, source of truth, event and parameters, owner, target if the client set one (never invent one).
3. **Consent and privacy.** Record which tags need consent in the client's markets; a qualified person confirms. Note known gaps consent creates.
4. **Data quality gate.** Before any report, with step 5 done first: tracking audit result current, order or lead totals reconciled with the business system, sampling and thresholding noted. A failed gate means the report says so at the top.
5. **Brief.** Run `orca bot list`. `orca orchestration send --to 'bot:Tracking Auditor' --type question --subject '<goal>' --body-file <file>`.
6. **Report.** Brief `'bot:Client Report Writer'` with the measurement plan, period, export paths and the quality gate result.
7. **Review.** Re-pull 3 figures yourself. Check definitions unchanged since last period and every "because" has support; otherwise reword.
8. **Recommend.** For each finding: action, owner, expected signal and date to check. For cause, propose a test with a success measure fixed beforehand.
9. **Approve.** Client material goes up for approval.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every metric has one definition and source.
- Every question maps to a metric that is actually collected, or is marked a gap.
- The quality gate result is stated.
- No causal claim without an experiment or other named design that supports it.
- No personal data in any output.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Site developer"); name the drafter too when that is someone else.

## Output format

```markdown
# Measurement plan: <client> (v<n>, <date>)
| Question | Metric | Definition | Event / parameters | Source | Owner |
## Consent and known gaps
## Quality gate
## Reporting rhythm and audience
## Decisions needed
```

## Stop and ask

- Nobody can say what decision a report serves.
- Access is missing or asks for more rights than reading.
- Personal data is found in analytics: report at once; deletion is the property owner's action.
- A tracking change affects consent or privacy notices.

## Optional skills

None needed. Present findings as tables.
