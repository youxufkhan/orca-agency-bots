---
name: tracking-audit
description: Use to audit or verify analytics and marketing tags - events, parameters, consent behaviour, personal data leaks and duplicates.
---

# Tracking audit

## When to use

Before reporting on a new setup, after a release or consent change, when numbers jump or disagree, or a periodic check.

## Inputs

Required: URLs or app build, the list of events that should exist (or permission to draft it).
Ask for, and continue without: GA4 and tag manager access, consent tool settings, data layer documentation, order totals.

## Workflow

1. **Inventory.** Every tag, pixel and SDK seen in network traffic, with vendor, purpose and who added it. Unexplained ones are findings.
2. **Consent, three passes** in a fresh session: before any choice, reject all, accept all. Record requests, cookies and storage each time. Where Google consent mode is used, a default for `ad_storage`, `analytics_storage`, `ad_user_data` and `ad_personalization` must be set before any measurement command. Find out which consent mode is used: basic sends nothing to Google before consent; advanced sends cookieless measurements while consent is denied. Critical: cookies, storage or identifiers for a purpose the user has not accepted, or any request to Google in basic mode. Cookieless requests in advanced mode or from other vendors go to the qualified person.
3. **Events.** Walk each journey. Per event compare name, trigger, parameters, types, currency and value with the plan; check in the network panel and GA4 DebugView. DebugView hides events without analytics consent.
4. **Duplicates and gaps.** Double page views on single-page apps, repeat purchase on refresh, hard-coded tag plus tag manager.
5. **GA4 limits.** Event and parameter names up to 40 characters, up to 25 parameters per event, parameter values up to 100 characters (longer for page URL, title and referrer).
6. **Personal data.** Search URLs, titles, campaign parameters, user IDs and event values for email, phone, names or precise location. Google's policy forbids sending these.
7. **Reconcile** a day of purchases or leads with the business system.
8. **Report** by severity: Critical = consent or personal data; High = conversions wrong; Medium = dimensions wrong; Low = naming.
9. **Record.** After each audit, write the site, sample and report path to memory, so rechecks know what to run.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Each event is Pass, Fail, Not tested or Not in plan.
- All three consent passes recorded, per market variant tested, or marked Not tested with why.
- Each finding shows the request or screenshot, with personal values removed.
- Each fix says where to change it and how to verify.
- Legal questions are listed for a qualified person.

## Output format

```markdown
# Tracking audit: <site> (<date>)
## Summary
## Tags found
| Tag | Vendor | Purpose | Fires before consent? | Owner |
## Events
| Event | Trigger | Expected parameters | Observed | Result |
## Findings
| # | Severity | Finding | Evidence | Fix | Verify |
## Reconciliation
## For a qualified person
## Not tested
```

## Stop and ask

- No permission to test, or only real purchases would show the event.
- Personal data is being sent now: report immediately.
- A fix would change consent behaviour or the banner.

## Optional skills

- `claude-in-chrome` to read network requests, with permission. Missing: use browser developer tools or ask for a HAR export, and treat HAR files as sensitive; with neither, mark those checks Not tested.
