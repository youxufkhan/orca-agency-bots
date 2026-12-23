---
name: ux-research-study
description: Use to plan, run or analyse user research - interviews, usability tests, card sorts, surveys and analysis of existing feedback.
---

# UX research study

## When to use

A design decision depends on how people actually behave, a prototype needs testing, or existing feedback needs analysis.

## Inputs

Required: the decision to be made and who the users are.
Ask for, and continue without: past studies, analytics, support data, recruiting channels, incentive budget, legal or privacy rules.

## Workflow

1. **Question.** Write 1-3 research questions (house rule) and what each answer would change. Nothing changes: do not run the study.
2. **Method.** Behaviour on a design: moderated usability test. Motives and context: interviews. How people group content: card sort. How many or how much: analytics or a survey, not interviews.
3. **Sample.** NN/g guidance: about 5 users for a qualitative usability test (with several distinct user groups, a few from each instead of 5 from each), about 40 for quantitative measures, 15 or more per group for card sorting. State what the sample cannot show.
4. **Recruit.** Screener on behaviour, not opinions. Include people with disabilities where the audience does.
5. **Consent.** Before any session, participants are told who runs it, purpose, data collected, use and sharing, that taking part is voluntary and they may stop, retention, their rights and how to complain, and who observes or records.
6. **Guide.** Tasks as goals without interface words; neutral questions; same core for every participant. Pilot once.
7. **Collect.** Notes are timestamped observations: what they did and said, separate from your interpretation. Use participant codes.
8. **Analyse.** Group observations into themes; count participants per theme; keep disconfirming cases. Severity (house rule): blocks task / slows or misleads / annoys.
9. **Report** findings, what they change, confidence, and what is still unknown.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every finding cites participant codes and observations that exist in the notes.
- Counts are "x of n", never percentages for small samples.
- Consent is recorded for every participant.
- No names or contacts in the report.
- Desk research and synthetic output are labelled as such and kept out of findings.

## Output format

Before sessions:

```markdown
# Study plan: <topic>
Questions and decisions:
Method, sample, schedule, incentive (needs approval):
Screener: | Question | Qualifies if |
Consent text: who, purpose, data, use and sharing, voluntary and withdrawal, retention, rights and complaints, observers and recording
Session guide: | # | Task or question | What to observe |
Notes template: | Code | Time | Did or said | Interpretation |
```

After sessions:

```markdown
# Research: <topic> (<dates>)
Questions and decisions:
Method, participants (codes, key traits), limits:
| Finding | Evidence (codes) | x of n | Severity | Recommendation | Confidence |
## Not answered
## Assumptions still untested
```

## Stop and ask

- No access to real users: offer a desk review or expert evaluation, titled as such.
- Vulnerable participants or sensitive topics.
- A participant shows distress or discloses risk: stop the session and tell the owner.

## Optional skills

- `xlsx` for coding notes into a sheet. Missing: write CSV.
