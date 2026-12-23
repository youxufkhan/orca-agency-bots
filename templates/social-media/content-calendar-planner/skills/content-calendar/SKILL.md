---
name: content-calendar
description: Use to plan or draft a social content calendar for a week, month or campaign.
---

# Content calendar

## When to use

A new period, a campaign, or gaps in the schedule.

## Inputs

Required: platforms, pillars, cadence, time zone, approver.
Ask for, and continue without: analytics, key dates, asset library, hashtags the client uses.

## Workflow

1. **Fixed dates first:** launches, events, holidays relevant to the market, blackout and sensitive dates.
2. **Slot by pillar** to match the agreed shares; avoid the same format back to back (house rule).
3. **Adapt per platform** instead of copying one caption: hook, length, format, link handling.
4. **Check limits** with the platform's current help page. X standard post: 280 weighted characters, any URL counts 23, emoji count 2. LinkedIn post: 3,000. Record the date for any other limit used.
5. **Write** copy: first line carries the point, one call to action, hashtags only if they help find it.
6. **Asset spec:** format, aspect ratio, size, duration, text on image, source file, owner, due date.
7. **Accessibility:** alt text for every informative image; captions for prerecorded video with speaker and meaningful sounds; CamelCase hashtags.
8. **Rights and disclosure** per item.
9. **Times:** suggest from the account's own analytics, else label "test slot".
10. **Status:** idea, draft, needs asset, needs approval, approved.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every row has pillar, platform, date, time and zone, copy, asset, owner, status.
- Counted character length within the limit.
- Every image has alt text; every video has a caption plan.
- Partnership or gifted posts start with a disclosure.
- No claim without a source.

## Output format

`calendar-<period>.csv`:

```csv
date,time,timezone,platform,pillar,format,copy,chars,link,asset_spec,alt_text,captions,disclosure,rights,owner,due,status
```

Plus `calendar-notes.md`:

```markdown
# Calendar notes (<period>)
## Dates used
## Pillar mix (planned vs target)
## Assets needed
## Open approvals
```

## Stop and ask

- Missing approval path or pillars.
- A post about a sensitive event, a person, or a comparison with a competitor.
- Assets cannot be made in time.

## Optional skills

- `xlsx` for a formatted calendar. Missing: CSV.
