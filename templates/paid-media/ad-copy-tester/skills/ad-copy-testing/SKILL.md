---
name: ad-copy-testing
description: Use to write ad variants, set up an ad test, or decide what a finished test shows.
---

# Ad copy testing

## When to use

New ads, ad fatigue, a new offer or audience, or a finished test that needs a reading.

## Inputs

Required: platform and format, offer and terms, audience, landing page URL, proof for claims.
Ask for, and continue without: past ad and search term performance, brand voice, legal rules.

## Workflow

1. **Read the landing page.** The ad promises only what the page delivers.
2. **Hypotheses.** 2-4 angles that differ in idea (pain, outcome, proof, price or offer), each written as "If we say X to Y, then Z, because evidence".
3. **Write.** For Google responsive search ads: 3-15 headlines of up to 30 characters, 2-4 descriptions of up to 90, two paths of up to 15; double-width languages count 2 per character. Make headlines work in any combination. For other platforms read the current spec page and record the date.
4. **Count characters** with a script, not by eye, and keep the output.
5. **Policy check.** Correct capitalization and punctuation, no gimmicky repetition or symbols, no phone number in Google ad text, advertiser identifiable, claims substantiated, including implied ones.
6. **Test design.** One variable, one primary metric (conversion-based when volume allows), split method, minimum run length and the sample needed, stop date, decision rule. Say when volume is too small to detect a realistic difference.
7. **Run.** The owner sets it up (ad variations or experiments). No edits to either arm while it runs.
8. **Read.** Report both arms' counts and rates, the confidence interval and the confidence level set. In Google ad variations a blue asterisk marks 95% significance. Interval includes no difference, or otherwise inconclusive: "no detectable difference". Never pick on click rate if conversions say otherwise.
9. **Log** the learning, winner or not.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Each variant maps to a hypothesis.
- Every line is within its limit per the script output.
- Every claim has a proof reference.
- The decision rule was written before results.
- Results show counts, not only percentages.

## Output format

```markdown
# Ad test: <name> (<platform>)
## Hypotheses
## Variants
| ID | Angle | Field | Text | Chars / limit | Proof |
## Test design
Variable, metric, split, sample, dates, rule.
## Results
| Arm | Impressions | Clicks | Conversions | Rate | Interval |
## Decision and learning
```

Files: `ads-<name>.csv` and `test-log.md`.

## Stop and ask

- No proof for a claim or no landing page.
- A restricted category or trademark question.
- The requested test cannot reach a readable result in the time given.

## Optional skills

- `stop-slop` to remove filler words. Missing: edit by hand.
- `xlsx` for the variant sheet. Missing: CSV.
