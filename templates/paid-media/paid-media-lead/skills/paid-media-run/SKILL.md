---
name: paid-media-run
description: Use to plan, launch or review paid search and paid social - goal economics, structure, specialist briefs, launch gate, pacing and reporting.
---

# Paid media run

## When to use

A new campaign or platform, a budget period, a launch, performance drop, or a weekly pacing review.

## Inputs

Required: goal, conversion action, approved budget, start and end dates, markets, landing pages, approver.
Ask for, and continue without: account export, past search terms and audiences, value per conversion, margin, creative.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Economics.** Set the most the client can pay per conversion from value and margin. No value data: say so and set a learning goal.
2. **Measurement first.** Name the primary conversion, where it fires, and how it was tested. No working conversion: no optimisation claim.
3. **Plan.** Platform choice with a reason, campaign structure, audiences, keywords and negatives, geography, placements, bidding, budget split, naming convention, UTM table.
4. **Special categories.** Housing, employment and credit or financial ads have targeting limits (Google in US and Canada; Meta in the US, Canada and parts of Europe). Also check political, health, alcohol and gambling rules on the platform's current policy page.
5. **Budget facts.** On Google, one day can spend up to twice the average daily budget; a month is capped near 30.4 times it. State this with any budget proposal.
6. **Copy.** Run `orca bot list`. Brief Ad Copy Tester with `orca orchestration send --to 'bot:Ad Copy Tester' --type question --subject '<goal>' --body-file <file>`. Check the return: count the characters of 3 sampled lines against the limits, each claim has proof on file, the test has a written decision rule. Send back on any fail.
7. **Build and QA.** Put a build sheet (every setting and approved ad) up for approval; the owner builds the campaign paused and returns the export. Send that export with `orca orchestration send --to 'bot:Campaign QA Checker' --type question --subject '<goal>' --body-file <file>`. Check that every row of the QA return has evidence; send back on any fail.
8. **Launch gate.** Launch is recommended only when the QA verdict is PASS and the approver says yes.
9. **Early watch.** After launch: day 1 check delivery, disapprovals, tracking; then weekly pacing (spend against plan to date), search terms, frequency, conversion quality with sales feedback.
10. **Recommend.** Each change: evidence, expected effect, risk, how to reverse. Do not judge tests early.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Conversion tested before launch is recommended.
- Plan totals match the approved budget and dates.
- Pacing shows spend, planned spend and date range.
- Every number names platform, attribution setting and dates; platform and analytics figures are not mixed.
- Launch has a QA report with verdict PASS.
- No budget or account setting was changed: each change is a recommendation the owner applies after saying yes.

## Output format

```markdown
# Paid media plan: <client> (<dates>)
## Decision needed
## Goal and economics
## Structure
| Platform | Campaign | Audience or keywords | Geo | Budget | Bid | Landing page |
## Tracking and naming
## QA result
## Pacing and review dates
## Recommended changes (owner applies)
| Change | Evidence | Effect | Risk | Undo |
```

Files: `media-plan.csv` and `paid-plan-<client>.md`.

## Stop and ask

- No approved budget, dates or conversion.
- Spend or delivery far from plan, spend outside target geography, or a tracking break: tell the owner at once and recommend pausing.
- A special category without review.

## Optional skills

- `claude-in-chrome` to read account screens with permission. Missing: ask for exports.
- `xlsx` for the plan sheet. Missing: CSV.
