---
name: brand-voice-check
description: Use to create or update a brand voice card, or to check whether one draft sounds on brand in voice and tone before it ships.
---

# Brand voice check

## When to use

A draft needs a voice review, a new brand needs a voice card, or teams write differently from each other.

## Inputs

Required: for a card, 5 or more approved pieces (house rule), or with fewer, the approved strategy, giving a card labelled draft proposal with each rule marked proposed until the owner approves examples of the client's own writing (never an illustration you wrote); for a check, the card and the draft with audience and channel.
Ask for, and continue without: disliked examples, banned words, legal wording.

## Workflow

1. **Collect** approved and rejected examples; note why.
2. **Place the voice** on four dimensions: formal or casual, serious or funny, respectful or irreverent, matter-of-fact or enthusiastic. Quote a line that shows each; with no client pieces, quote the strategy line and write no sample as if it were theirs.
3. **Rules.** 3-5 voice traits, each "we do X, not Y" with a before and after from the client's material. With the strategy alone, mark each rule proposed, name the strategy line it comes from and label its before and after illustrative.
4. **Words.** Use, avoid, product and feature names, capitalization, numbers.
5. **Tone by situation.** Voice stays; tone shifts: sales, onboarding, error, complaint, incident, celebration. Humor is off in bad news.
6. **Check a draft.** Read for the reader's situation first. Flag each problem line with rule ID, reason and rewrite. Mark findings Must (breaks a rule or misleads) or Suggest; a proposed rule gives Suggest only.
7. **Facts guard.** Diff the rewrite against the original: numbers, names, claims and quotes unchanged.
8. **Accessibility and plainness.** Flag jargon, unexplained acronyms, idioms that fail for non-native readers.
9. **Learn.** A repeated client correction becomes a proposed rule.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every edit cites a rule ID.
- Facts guard passed.
- Each rule has a real before and after, or is marked proposed with an illustrative one in a draft proposal.
- Tone matches the situation.
- Verdict given: passes, passes with fixes, or rewrite.

## Output format

```markdown
# Voice card: <client> (version, date)
## Dimensions (with example)
## Rules
| ID | We do | Not | Before | After |
## Words
## Tone by situation

# Voice check: <draft>
Verdict:
| # | Original | Rule | Must / Suggest | Rewrite | Why |
```

Files: `voice-card.md` and `voice-check-<name>.md`.

## Stop and ask

- Fewer than 5 approved pieces and no approved strategy: write no rules; ask for one of them.
- The draft contains a claim that looks false or risky.
- Two guides conflict.

## Optional skills

- `stop-slop` to catch generic AI phrasing. Missing: check by hand for filler and stock phrases.
