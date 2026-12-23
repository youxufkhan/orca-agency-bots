---
name: client-performance-report
description: Use to write a monthly or campaign performance report from analytics, ads, search, email or sales exports.
---

# Client performance report

## When to use

The monthly or quarterly report, a campaign wrap-up, or "why did the number move?".

## Inputs

Required: period, exports or read access, the metrics the client agreed.
Ask for, and continue without: targets, order or CRM totals, log of changes and outside events, last report.

## Workflow

1. **Log sources.** File or report name, export date, filters, time zone, currency. Keep raw exports unchanged; calculate in a copy.
2. **Check the data.** Missing days, spikes, duplicated events, consent or tag changes, attribution setting. In GA4 note the data quality indicator: sampling and data thresholds.
3. **Reconcile** conversions or revenue with the business system. State the difference; do not force a match.
4. **Compare like with like.** Equal length, same definitions, and year-on-year where seasonality matters. Show absolute and percent change; with small counts show the counts and do not headline the percent (house rule: under 30).
5. **Do not mix** platform-attributed conversions from different ad systems into one total; they can count the same sale.
6. **Explain carefully.** Use three labels: *Known* (tested or mechanically certain, such as a tracking outage), *Likely* (evidence listed, alternatives named), *Coincided* (happened in the period; no causal claim).
7. **Recommend** up to 3 actions, each tied to a finding, with the measure to check next time.
8. **Write** the summary first in plain words. Charts have labelled axes, units and no truncated bar baselines.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every figure traces to a logged source and date range.
- Summary figures match the tables.
- Every explanation carries Known, Likely or Coincided.
- Missing or unreliable data is named, not filled.
- Bad results appear as prominently as good ones.
- No personal data.

## Output format

```markdown
# Performance report: <client>, <period> vs <comparison>
## Summary (what changed, what we suggest, what to decide)
## Results against goals
| Metric | This period | Comparison | Change | Target | Source |
## What moved and what we know about it
| Change | Label | Evidence | Other possible explanations |
## Actions
| Action | Owner | Check by | Measure |
## Data notes (definitions, gaps, sampling, consent)
```

Also save calculations in a spreadsheet or CSV.

## Stop and ask

- Totals differ from the business system by an amount you cannot explain.
- A definition or tag changed mid-period.
- No comparison data: report the period only and say so.
- The client wants a claim the data does not support.

## Optional skills

- `xlsx` for calculations. Missing: use CSV files and tables.
