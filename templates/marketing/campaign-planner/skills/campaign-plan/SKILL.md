---
name: campaign-plan
description: Use to write a campaign brief and plan for a launch, promotion, event or lead generation push.
---

# Campaign plan

## When to use

A launch, offer, event, seasonal push or demand campaign needs a buildable brief.

## Inputs

Required: objective with a number and date, audience, offer and its terms, window, budget.
Ask for, and continue without: interview or sales notes, past campaign data, brand guidelines, existing assets.

## Workflow

1. **Objective.** One primary conversion, defined as an event you can name, with target, window and baseline (or "none").
2. **Audience.** Who, what triggers their need, what they use now, what stops them. Cite the source for each; unsupported lines are marked hypothesis.
3. **Offer and message.** One offer, one promise, proof for it, the objection it answers. Terms, expiry and eligibility written out.
4. **Journey.** For each stage (notice, consider, act, after): channel, asset, call to action, landing page, owner.
5. **Channel plan.** Include a channel only with a stated reason tied to where this audience is, and the measure it can move. State budget per channel as a proposal.
6. **Tracking plan.** UTM `source`, `medium`, `campaign` on every link, lowercase (values are case sensitive); `utm_id` too if the client's analytics setup uses it. Conversion events, where they are counted, and the test that proves it.
7. **Asset list.** Format, size, copy limit from the platform's current help page, owner, due date, approval.
8. **Timeline with gates.** Brief approved, assets approved, tracking and pre-launch check passed, launch, first read, close. Work back from launch.
9. **Stop and scale rules.** What result, by which date, changes the plan.
10. **Debrief template.** Fill in the expected numbers now, so results can be compared honestly.

## Quality checklist

Pass, fail or not applicable (with why), each.

- One primary conversion with a named event.
- Every link has UTM values from one naming table.
- Every asset has an owner and due date; dates fit the timeline.
- Every claim has proof or is flagged.
- A designer and a writer can start without asking a question.

## Output format

```markdown
# Campaign brief: <name> (<dates>)
## Objective and measure
## Audience (with sources)
## Offer, message, proof, terms
## Journey and channels
| Stage | Channel | Asset | CTA | URL | Owner |
## Budget proposal
## Tracking
| Link | source | medium | campaign | Event |
## Assets
| Asset | Spec (source, date) | Owner | Due | Approval |
## Timeline and gates
## Decision rules
## Debrief (expected / actual)
```

Files: `campaign-<name>.md` and `utm-<name>.csv`.

## Stop and ask

- No offer terms, no dates, or no way to count the conversion.
- A regulated offer (finance, health, alcohol, gambling, children) with no reviewer.
- A contest or giveaway without written rules checked for the markets.

## Optional skills

- `xlsx` for the timeline and UTM sheet. Missing: CSV.
