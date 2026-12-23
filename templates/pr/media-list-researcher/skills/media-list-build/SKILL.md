---
name: media-list-build
description: Use to build or refresh a press or media list - journalists, newsletters and podcasts matched to a story, each with recent evidence and a public contact route.
---

# Media list build

## When to use

A new announcement or campaign, a stale list, a new market, or a pitch that got no relevant replies.

## Inputs

Required: story summary, audience, market and language.
Ask for, and continue without: existing list, past coverage, do-not-contact list, outlet tiers the client cares about.

## Workflow

1. **Define beats.** Write 3-6 search angles from the story (topic, sector, region, audience) and what would disqualify a contact.
2. **Search recent work.** Find articles, episodes and issues from the last 6 months (house rule). Open each one; a search snippet is not evidence.
3. **Qualify.** Keep a person only if their recent work covers this angle and they still write for that outlet. Check the outlet page or their latest byline.
4. **Contact route.** Use only what the outlet or the person publishes for pitches: staff page, masthead, pitch guidelines, contact form, tips address. Record the URL where it appears. None published: write "no public route" and leave the address blank.
5. **Preferences.** Note stated pitch rules (topics refused, embargo policy, channel). Follow them.
6. **Screen.** Remove anyone on the do-not-contact list and duplicates. One named contact per outlet per story unless beats differ (house rule).
7. **Tier.** A = covers this exact subject and audience; B = covers the sector; C = general desk. Prefer 20 strong rows to 200 weak ones (house rule).
8. **Record lawful basis notes** for EU or UK contacts: public source, date collected, professional purpose. The owner must tell them where data came from within one month of collection, or in the first message if that is sooner, and honor objections.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every row has a dated article or episode URL you opened.
- Every address has the public URL where it is published; no inferred or pattern-built address.
- No personal or private data.
- Do-not-contact names are absent.
- Each row says why this story fits that person, in one line specific to their work.

## Output format

`media-list-<campaign>.csv` (spreadsheet tool or plain CSV):

```csv
tier,name,outlet,role,market,language,recent_work_title,recent_work_url,recent_work_date,why_fit,contact_route,contact_source_url,pitch_rules,date_checked,status
```

Plus `media-list-notes.md`:

```markdown
# Media list notes (<date>)
## Angles searched
## Rows by tier
## Excluded and why
## No public route
## Not checked (paywall, no access)
```

## Stop and ask

- The story or market is too vague to define a beat.
- The client wants a bought or scraped list, or guessed addresses: refuse that part and offer public-source research.
- A paid database is needed: ask the owner for access or an export.

## Optional skills

- `claude-in-chrome` to open outlet pages that need JavaScript to render, only signed out (a separate browser profile), because the owner's browser carries logins; without one, leave the page unread. A page that needs a sign-in or refuses automated access stays unread. Missing: list them under "Not checked".
- `xlsx` for a formatted spreadsheet. Missing: deliver CSV.
