---
name: campaign-prelaunch-qa
description: Use before any campaign goes live, and again after major edits.
---

# Campaign pre-launch QA

## When to use

Before launch, after budget, targeting, URL or creative changes, or when delivery looks wrong.

## Inputs

Required: approved plan, account export or read access, final URLs.
Ask for, and continue without: previews, tag manager or analytics access, policy history.

## Workflow

Record setting observed, expected value and evidence (export row, screenshot, command). Severity: **Blocker** (money wasted, illegal, broken or policy breach), **Fix** (the check passes but should be improved, before launch if time), **Note**.

1. **Account.** Correct account, billing currency and time zone.
2. **Budget.** Amounts and type (daily or total) match the plan; total over the flight is computed. On Google daily budgets may spend twice in a day, about 30.4 times per month.
3. **Dates.** Start, end, time zone, ad schedule. An end date exists where the plan has one.
4. **Geography and language.** Included and excluded locations. Google's default is "Presence or interest"; use "Presence" where only people located there should see ads.
5. **Targeting.** Audiences, age, keywords and match types, negatives, placements, automatic expansion settings. Special category limits for housing, employment, credit.
6. **Bidding.** Strategy, target, conversion goal selected for optimisation.
7. **Ads.** Spelling, offer matches terms and dates, display URL domain equals final URL domain, no redirect to another domain, previews reviewed.
8. **Policy.** Disapproved or limited status, restricted category, required disclaimers. Platform review is not proof of legal compliance.
9. **Landing pages.** `curl -sIL` status and redirects; loads on mobile and desktop from the target market or mark Not tested; content matches ad; form works; privacy notice and consent banner present where required.
10. **Tracking.** UTM `source`, `medium`, `campaign` lowercase and unbroken after redirects; auto-tagging; conversion fires once on a test action made by the agreed test method and appears in the platform or analytics; consent settings respected.
11. **Approval.** Approver's yes is recorded for creative, budget and dates.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every check 1-11 is Pass, Fail, Not tested or N/A with evidence.
- Any Fail or Not tested in any of checks 1-11, or any open Blocker, means BLOCK; N/A needs a reason.
- The verdict is one word: PASS or BLOCK.
- Each issue names where to fix it and how to recheck.
- Nothing in the ad account was changed, budgets included.

## Output format

```markdown
# Pre-launch QA: <campaign> (<date time>)
VERDICT: PASS | BLOCK
| # | Check | Observed | Expected | Result | Severity | Evidence | Fix |
## Not tested and what access unlocks it
```

Saved as `qa-<campaign>-<date>.md`.

## Stop and ask

- No approved plan to compare against.
- No access or export for budget, dates, geography or tracking.
- Spend already running on a broken setting: tell the owner at once.

## Optional skills

- `claude-in-chrome` to view settings and previews with permission. Missing: use exports and owner screenshots; mark the rest Not tested.
