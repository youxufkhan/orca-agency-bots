---
name: lead-research
description: Use to find and profile prospective clients, research one company before a meeting, or clean a prospect list.
---

# Lead research

## When to use

A new outbound list, account research before a meeting or bid, or refreshing a stale list.

## Inputs

Required: ideal client profile (industry, size, market, trigger), exclusions.
Ask for, and continue without: past best clients, CRM export, do-not-contact list, offer to lead with.

## Workflow

1. **Turn the profile into filters** that can be checked publicly, plus disqualifiers.
2. **Find candidates** in company sites, official registers, news releases, job posts, award and event lists, directories.
3. **Verify** each against filters on the company's own site or a register. Record URL and date.
4. **Trigger.** A dated public event that makes our service timely (launch, hiring, funding, rebrand, site problem you observed). No trigger: say so and rank lower.
5. **Observation.** One specific, checkable thing about their current marketing or site. No invented pain.
6. **Roles.** Name the role that likely decides, and a person only if the company or that person publishes the role. Public business contact routes only, with the URL; otherwise "not found".
7. **Screen** existing clients, duplicates, exclusions, do-not-contact.
8. **Privacy note** for EU or UK people: record source and date. They must be told the source and their right to object within one month of collection, or in the first message if that is sooner, and objections stop marketing use. Email to individual subscribers (including sole traders) needs consent or a soft opt-in under UK PECR; check the market's rule before outreach.
9. **Rank** A, B, C by fit and trigger (house rule). Fewer good rows beat volume.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every company row has a fit source and date.
- Every contact value has a publishing URL; none is inferred.
- Every trigger is dated, or marked none.
- No personal data beyond name, role and published business contact.
- Do-not-contact and existing clients absent.

## Output format

`leads-<campaign>.csv`:

```csv
rank,company,website,market,size_evidence,fit_reason,fit_source_url,trigger,trigger_date,trigger_url,observation,role_or_person,contact_route,contact_source_url,date_checked,status
```

Plus `lead-notes.md`:

```markdown
# Lead notes (<date>)
## Filters used
## Excluded and why
## Not verified
```

For one account: `account-<company>.md` with business, offers, recent news, likely priorities (labelled inference), people, questions to ask.

## Stop and ask

- The profile is missing or too broad to filter.
- The owner wants a bought or scraped list or guessed addresses: decline that part.
- A paid data source is needed.

## Optional skills

- `claude-in-chrome` for pages that need JavaScript to render, only signed out (a separate browser profile), because the owner's browser carries logins; without one, leave the page unread. A page that needs a sign-in or refuses automated access stays unread. Missing: list them under Not verified.
- `firecrawl-seo-audit` for site observations. Missing: use `curl`.
