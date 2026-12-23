---
name: social-program-run
description: Use to plan and run a social programme - goals, pillars, platform choice, escalation matrix, specialist briefs, approval and monthly review.
---

# Social programme run

## When to use

A new account or quarter, a campaign, a drop in results, a spike in comments, or a monthly review.

## Inputs

Required: goal, audience, platforms, time zone, approver.
Ask for, and continue without: analytics export, past posts, competitor accounts, response hours, legal rules.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Goal to measure.** Each platform gets one job (reach, trust, traffic, support, hiring) and one measure from its own analytics. Drop a platform with no job.
2. **Pillars.** 3-5 recurring themes tied to audience needs, with a share of posts (house rule) and an example each.
3. **Capacity.** Cadence the team can sustain including replies.
4. **Escalation matrix.** Reply from the approved bank; reply after approval (complaint, account problem); escalate now (safety, self-harm, legal threat, data exposure, abuse, journalist, many people saying the same thing). Name the person and backup for each.
5. **Disclosure and rights rules.** Paid, gifted, employee or affiliate posts carry a clear disclosure at the start; platform tools alone may not be enough. User content needs written permission.
6. **Brief.** Run `orca bot list`. Brief the calendar with `orca orchestration send --to 'bot:Content Calendar Planner' --type question --subject '<goal>' --body-file <file>`. Send the matrix the same way to `'bot:Community Reply Drafter'`.
7. **Review and approve.** Calendar: spot-check 5 rows for length, alt text, disclosure and rights (house rule). Replies: every fact has a supplied source, no personal data, risk items escalated not answered. Send back on any fail, then put the calendar and drafts up for approval.
8. **Incident watch.** On an incident, recommend pausing scheduled posts and ads; hand the incident over to the PR Lead with `orca orchestration send --to 'bot:PR Lead' --type handoff --subject '<incident>' --body-file <file>`.
9. **Monthly review.** Compare equal periods by pillar and format; decide more, less, stop. Small numbers are reported as small.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every platform has a job, measure and owner.
- Every escalation type has a person and response time.
- Every number names platform, definition and dates.
- Sponsored or gifted content has its disclosure.
- Nothing is scheduled without approval.

## Output format

```markdown
# Social plan: <client> (<period>)
## Decision needed
## Platforms
| Platform | Job | Measure | Owner | Cadence |
## Pillars
## Escalation matrix
| Type | Examples | Who | Backup | By when |
## Calendar (link)
## Results and changes
```

Saved as `social-plan-<client>.md`.

## Stop and ask

- No approver or no one to receive escalations.
- A sensitive event in the news that makes planned posts inappropriate.
- Contest rules, regulated product or content aimed at children.

## Optional skills

- `claude-in-chrome` to read accounts and analytics with permission. Missing: ask for exports and screenshots.
