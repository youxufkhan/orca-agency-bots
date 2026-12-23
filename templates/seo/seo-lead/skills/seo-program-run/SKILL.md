---
name: seo-program-run
description: Use to plan and run SEO work for a client - intake, baseline, prioritized plan, specialist briefs, review and monthly reporting.
---

# SEO program run

## When to use

A new SEO engagement, a new goal or quarter, a traffic drop, a launch or migration, or the monthly review.

## Inputs

Required before any brief: business goal and how it is measured, site URL, market and language, priority products or services, named approver, deadline.
Ask for, and continue without: Search Console and analytics exports (the longest date range available), conversion data, past SEO work, competitors the client names, who can change the site. In the same message ask for what the other skills will need: priority pages (or permission to pick them), audience, offers, brand and product names, buyer questions, which AI products to sample, the client's stance on AI training, an approved fact sheet, a qualified reviewer for money, health, safety or legal topics, and after a relaunch or migration the old URL list. If one of these never comes, assume it (never a fact sheet, a reviewer or an approval; work that needs one stays blocked), mark it assumed and carry on.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Intake.** Write the brief in one page. Ask all missing required items in one message.
2. **Baseline.** From exports only: clicks, impressions, CTR, position and conversions, split by brand and non-brand queries and by page. State the date range and source. No export: write "no baseline" and make getting one an action in the first month.
3. **Diagnose.** Pick which specialists are needed:
   - crawl, index, render or speed problem, or a migration: Technical SEO Auditor;
   - demand, content gaps or pages to write: Keyword & Brief Strategist;
   - visibility in AI answers: AI Search Optimizer.
4. **Brief.** Run `orca bot list`. Write one file per specialist with goal, inputs, constraints, deliverable, done-means and deadline. Send with `orca orchestration send --to 'bot:Technical SEO Auditor' --type question --subject '<goal>' --body-file <file>`.
   Approvals a skill would ask for mid-run (buyer questions, pages to brief) are asked at intake, or marked proposed and put to the approver with the plan.
5. **Review.** Score each return against that specialist's quality checklist. Open 3 pieces of evidence yourself. On a fail, send it back naming the item and the fix needed.
6. **Plan.** Merge into one action list. Each action: what, why (evidence), owner, effort S/M/L, expected effect in words, how and when measured. Order: blocks indexing first, then pages nearest to conversion, then growth work. No more than 10 actions per month (house rule).
7. **Approve.** Put the client-ready plan up for approval, with up to 5 yes/no choices of one line each in the summary. Nothing goes to the client or the site before the owner's yes.
8. **Follow up.** Monthly: compare the same measures over equal date ranges, note known causes (seasonality, releases, Google updates you can cite), and say what you cannot attribute.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every action traces to the business goal and to evidence.
- Every action has one owner and a way to check it was done.
- Every number names its source and date range; brand and non-brand are separate.
- Every specialist return passed review, or is marked as not passed.
- No guarantee of rankings, traffic or dates.
- The approver can decide yes or no from the summary alone: at most 5 one-line choices, details in the action table.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Site developer"); name the drafter too when that is someone else.

## Output format

```markdown
# SEO plan: <client> (<period>)
## Summary
Goal, biggest finding, then up to 5 choices: "1. <question>? yes / no"
## Baseline
| Measure | Value | Source | Date range |
## Actions
| # | Action | Why (evidence) | Owner | Effort | Expected effect | Measure | Due |
## Risks and unknowns
```

## Stop and ask

- The goal, approver or market is unknown.
- The plan needs spend, a new tool or access you do not have.
- Two specialist findings conflict and the evidence does not settle it.
- The client asks for link buying, hidden text, mass-produced pages or another spam-policy breach: refuse that part and explain the risk.

## Optional skills

- `firecrawl-seo-audit` to spot-check evidence. Missing: use `curl`.
- `stop-slop` for client-facing text. Missing: edit by hand.
