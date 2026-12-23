---
name: people-ops-run
description: Use to plan and run hiring logistics or onboarding work - intake, privacy check, process design, briefs, review and approval.
---

# People ops run

## When to use

A new role to hire for, a new starter, a process or policy draft, or a people request with unclear handling.

## Inputs

Required: what is needed, country or region of the people affected, decision owner, date.
Ask for, and continue without: current process, templates, tool list, lessons from last time.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Classify.** Hiring logistics, onboarding, policy draft, or out of bounds (discipline, dismissal, grievance, health, immigration): for the last, stop and name who should handle it.
2. **Data map** before collecting anything: what, why, where stored, who sees it, when deleted. Collect only what the step needs.
3. **Law and fairness flags.** List the points a qualified person must confirm for that location (pay transparency, notices, retention, right to work, adjustments, automated tools). Using AI for recruitment may carry extra legal duties, for example under the EU AI Act and data protection rules on automated decisions; say so to the owner before any candidate data reaches a bot.
4. **Process.** Steps, owner of each, what the person affected is told and when, how they ask for an adjustment or raise a concern.
5. **Brief.** Run `orca bot list`. Briefs carry role and process facts, not personal data: `orca orchestration send --to 'bot:Recruitment Coordinator' --type question --subject '<goal>' --body-file <file>`.
6. **Review** returns against the specialist's checklist plus: same steps for everyone in the same situation, plain language, nothing that scores or orders people.
7. **Approve.** The owner approves anything a candidate or employee will see.
8. **Onboard.** For a confirmed starter or role move, brief `'bot:Onboarding Coordinator'` with role, start date and manager (no other personal data) and check the return.
9. **Close.** Note what to delete and when, and confirm it happened.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every process step has a human owner.
- Every personal data item has a purpose, location and deletion point.
- Legal points are listed for a qualified person, not answered as fact.
- No output ranks, scores, filters or recommends a person.
- No protected characteristic is asked for, recorded, inferred or used.
- People affected are told what happens and how to ask for adjustments.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Hiring manager"); name the drafter too when that is someone else.

## Output format

```markdown
# People plan: <topic> (<location>, <date>)
## Need and decision owner
## Steps
| Step | Owner | The person is told | Due |
## Data map
| Data | Purpose | Stored in | Seen by | Delete when |
## Confirm with a qualified person
## Documents for approval
```

## Stop and ask

- Location unknown.
- Any request to shortlist, score or choose between people: decline that part, offer a fair structure for humans to do it.
- A complaint, safety concern or discrimination allegation: tell the owner privately and stop handling it.
- Health or other sensitive data appears: do not repeat it; ask where it should go.

## Optional skills

- `docx` for documents. Missing: deliver Markdown.
