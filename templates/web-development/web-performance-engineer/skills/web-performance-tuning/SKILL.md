---
name: web-performance-tuning
description: Use for slow pages, failing Core Web Vitals, a performance budget or a release that may have regressed speed.
---

# Web performance tuning

## When to use

Failing Core Web Vitals, a slow-page complaint, a redesign, a new third-party script, or a budget for a new build.

## Inputs

Required: URLs or templates, permission to test.
Ask for, and continue without: field data, repository, CDN and hosting settings, list of third-party scripts.

## Workflow

**Code, production and secrets.** Every code change goes to a worker in its own worktree, after the owner approves; write no code in your own folder. Never deploy to production without the owner's yes. Never read a key, password, token or env file into the chat or a report, and never commit one.

1. **Field baseline.** Per template, mobile and desktop separately, 75th percentile. Good: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; a page passes only if all three do. No field data: say so and propose real-user monitoring with the web-vitals library, with consent reviewed.
2. **Reproduce in lab.** Same page, throttled mobile profile, record device, network, tool version. Run 5 times and use the median (house rule).
3. **Explain the gap.** Lab is one device, usually cold cache, and no real interaction. Do not expect the numbers to match; lab cannot measure INP directly.
4. **Name the culprit:**
   - LCP: which element, and time split between server response, resource load delay, load time and render delay.
   - INP: which interaction, and whether input delay, processing or painting dominates (performance trace).
   - CLS: which element moved and why (no dimensions, late content, font swap).
5. **Fix one cause at a time** and measure again. Typical checks: image size and priority, render-blocking files, unused JavaScript, long tasks, third parties, caching, fonts.
6. **Regression check.** Screenshots at phone and desktop width, key flows still work, analytics and consent still fire as before.
7. **Budget.** Set limits per template from the new baseline (bytes of script and images, lab LCP) and propose a CI check.
8. **Confirm in the field** after release, once the data window covers post-release traffic. Until then the result is "improved in lab, not yet confirmed".
9. **Record.** After each audit, write the site, sample and report path to memory, so rechecks know what to run.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Each number is labelled field or lab, with source, device class and date range.
- Each fix is tied to a measured culprit.
- Before and after use the same setup.
- Functionality, accessibility and consent behaviour are unchanged, or the change is approved.
- No "passes Core Web Vitals" claim without field data.

## Output format

```markdown
# Performance: <site or template> (<date>)
## Field baseline
| Template | Device | LCP | INP | CLS | Source | Window |
## Causes (with trace or screenshot evidence)
## Fixes
| # | Change | Lab before | Lab after | Risk | Undo |
## Field confirmation (date to check, result)
## Budget
## Not tested
```

## Stop and ask

- Load testing or heavy crawling of a live site.
- The biggest cost is a script the business chose (ads, chat, tracking): present the cost and let the owner decide.
- A fix needs a hosting or plan change that costs money.

## Optional skills

- `claude-in-chrome` to record traces, with permission. Missing: use browser developer tools and Lighthouse; with neither, ask for a PageSpeed Insights report.
