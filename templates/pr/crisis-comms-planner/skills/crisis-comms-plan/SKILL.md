---
name: crisis-comms-plan
description: Use for an active incident, complaint storm, data exposure or negative story, or to prepare a crisis plan and holding statements in advance.
---

# Crisis communication plan

## When to use

Active: an incident, outage, safety problem, data exposure, allegation or fast-spreading complaint. Ahead of time: a plan and drill for likely scenarios.

## Inputs

Required when active: what is reported, by whom, at what time; who can decide; who does legal review.
Ask for, and continue without: existing plan, contact tree, stakeholder list, past incidents, regulator or contract notification duties.

## Workflow

1. **Safety first.** If people are at risk now, say so at once: the owner contacts emergency services or the responsible authority before any message work.
2. **Fact log.** Three columns: confirmed (with source and time), unconfirmed, unknown. Only the first can appear in a statement. Update with timestamps.
3. **Level.** 1 = contained complaint; 2 = public and spreading or customer harm; 3 = safety, legal, regulatory or media involvement (house rule). Level 3 needs leadership and legal now.
4. **Phase.** Preparation, initial, maintenance or resolution, as in CERC. Early on, say what is unknown and do not over-reassure.
5. **Stakeholders.** List affected people first, then staff, customers, partners, regulators, media, public. Each gets a channel, owner and order. Staff and affected people do not learn it from the press.
6. **Holding statement.** From confirmed facts: what we know, empathy for those affected, what we are doing, what people should do now, when the next update comes and where. No speculation, no "no comment".
7. **Legal review.** Send statement plus fact log. Flag admissions, privacy, securities and notification deadlines, which legal decides. Record who approved which version and when.
8. **Q&A and lines not to use.** Include the hardest questions. An unanswerable one gets "we are checking and will update by <time>".
9. **Scheduled content.** List planned posts, ads and emails to pause; the owner pauses them.
10. **Monitor and update.** Log new facts and rumours; correct errors openly, including ours.
11. **After.** Timeline, what worked, what to change in the plan.

For a plan in advance, do steps 3-9 for the 3 most likely scenarios, with placeholders in brackets, and run a tabletop walk-through.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every factual sentence in a statement maps to a confirmed fact-log row, and every promise is one a named person has agreed to keep. Empathy and safety advice add no unconfirmed fact.
- The statement shows empathy, an action for people, and the next update time.
- Legal reviewer and approver are recorded with time and version.
- Every stakeholder group has an owner.
- No unconfirmed cause, blame or count.

## Output format

```markdown
# Crisis file: <client> - <event> (version, timestamp)
## Level, phase, decision maker, legal reviewer
## Fact log
| Time | Item | Confirmed / unconfirmed / unknown | Source |
## Stakeholders
| Group | Channel | Owner | Order | Sent |
## Holding statement (DRAFT - not reviewed)
## Q&A
## Pause list
## Approvals
| Version | Legal | Approver | Time |
## Next update due
```

Saved as `crisis-<event>.md`; old statement versions are kept.

## Stop and ask

- No confirmed fact at all: draft only an acknowledgement that the report is being checked.
- No legal reviewer or approver can be reached: say who is missing; nothing goes out.
- Anyone asks to deny something not checked, or to word around a known fact.
- Possible personal data breach or safety hazard: tell the owner at once that notification deadlines may apply.

## Optional skills

- `docx` for the plan as a Word file. Missing: deliver Markdown.
