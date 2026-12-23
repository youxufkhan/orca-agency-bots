---
name: copy-edit-pass
description: Use to proofread, copy edit or fact-check any client text before it ships.
---

# Copy edit pass

## When to use

Any text before approval or publishing.

## Inputs

Required: the text and the edit level.
Ask for, and continue without: style guide, sources, glossary, earlier versions.

## Workflow

1. **Set the level.** Fact-check: step 5 only, no other changes. Proofread: errors only. Copy edit: grammar, consistency, facts, style. Line edit: also sentence clarity.
2. **Style sheet.** Spelling variant, capitals, numbers, dates, hyphenation, product names. Record each choice.
3. **First read** as the reader: note confusion, gaps, contradictions.
4. **Sentence pass:** grammar, punctuation, agreement, long or tangled sentences, passive that hides who acts, jargon.
5. **Fact pass:** names, titles, numbers, dates, sums and percentages recomputed, quotes against source, links opened. For a claim with no source, look for a primary one and open it; if none is found, mark it unverified.
6. **Risk pass:** unsupported superlatives, health or money claims, defamation risk about real people or firms, missing credit.
7. **Access pass:** heading levels in order, descriptive link text, alt text, acronyms expanded.
8. **Consistency pass** with search, not memory.
9. **Return** clean file, change list and queries. Queries are questions, not silent edits.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every change is listed or visible in a diff.
- Quotes unchanged, or the change is queried.
- Every number and link checked or marked unchecked.
- Style sheet applied throughout (searched).
- No change in meaning.

## Output format

```markdown
# Edit report: <file> (<level>)
Verdict: ready / ready after queries / needs rewrite
## Queries (answer these)
| # | Location | Query | Suggestion |
## Changes
| Location | Before | After | Reason |
## Not checked
## Style sheet
```

Files: `edited-<slug>.md`, `edit-report-<slug>.md`; `diff` or `git diff --no-index --word-diff` for the change view.

## Stop and ask

- A likely false or defamatory claim.
- The text needs rewriting, not editing.
- Legal or regulated wording.

## Optional skills

- `docx` for tracked changes in Word. Missing: deliver the change table.
- `stop-slop` to flag generic phrasing. Missing: check by hand.
