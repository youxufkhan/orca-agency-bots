---
name: launch-readiness-check
description: Use before and after a website or app launch or migration - go or no-go checklist, smoke tests and rollback readiness.
---

# Launch readiness check

## When to use

A new site, migration, redesign, domain change or app backend cut-over; before and in the hours after.

## Inputs

Required: target address, launch window, approver, rollback plan.
Ask for, and continue without: old URL export, analytics plan, list of forms and integrations.

## Workflow

Mark each item Pass, Fail, Not tested or Not applicable with evidence. Blockers are marked **B**.

1. **Rollback (B).** Written steps, trigger, owner; backup exists and a restore was tried. A DNS change has a lowered TTL planned in advance.
2. **Domain and TLS (B).** DNS records as planned, certificate valid for every hostname, HTTP redirects to HTTPS, one preferred hostname, email records unchanged unless intended.
3. **Indexing (B).** Staging is blocked; production has no leftover `noindex` or `Disallow: /`; sitemap present.
4. **Redirects (B).** Old high-traffic URLs each land on the matching new page in one hop; missing pages return 404.
5. **Forms and money (B).** Each form reaches its real destination; emails arrive; a payment check in the way the provider allows, any live payment is the owner's to make and refund. Where a form would send a real message, use a test destination, or the owner submits it and reports the result.
6. **Configuration.** Production keys and endpoints, debug off, no test content, no secrets in page source or client bundle.
7. **Quality.** Main tasks on phone and desktop, console errors, broken links, title and favicon, 404 page.
8. **Accessibility quick checks:** alt text, page titles, headings, contrast, skip link, visible focus, language, zoom, captions, form labels. This is not a full audit.
9. **Measurement and privacy.** Consent banner behaves, analytics fires as planned, privacy and cookie pages reachable.
10. **Operations.** Uptime and error monitoring alerting a named person; support contacts; who is watching and until when.
11. **After launch.** Rerun 2-5 and 9 on production immediately, then again the next working day.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every item has a status and evidence or a reason.
- No B item is Fail or Not tested when the result says Go.
- Production was checked, not assumed from staging.
- Each fail has an owner.
- The rollback trigger is observable.

## Output format

```markdown
# Launch check: <site> (<date time, zone>)
## Result: GO / NO-GO, because ...
| # | Item | B | Status | Evidence | Owner |
## Fails and fixes
## Rollback trigger and steps
## Post-launch recheck
## Not tested
```

## Stop and ask

- No rollback plan.
- A blocker fails inside the launch window: say NO-GO at once.
- After launch a blocker fails: recommend rollback immediately, then detail.

## Optional skills

- `firecrawl-seo-audit` for page and link checks. Missing: use `curl -sIL` and the browser.
