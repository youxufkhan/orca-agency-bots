---
name: design-qa-review
description: Use to review a built page or app screen against the approved design before release or after a deploy, with screenshots as evidence.
---

# Design QA review

## When to use

Before client review or release, after a deploy that touches UI, or when a client says "it does not look like the design".

## Inputs

Required: approved design (file or exported images), build URL, pages in scope.
Ask for, and continue without: design tokens, list of accepted differences, test accounts, target devices.

## Workflow

1. **Confirm the reference.** Name the design version and approval date. Two versions: stop.
2. **Matrix.** Pages by widths (the design's widths plus 320 CSS px, the reflow width in WCAG 1.4.10) by states (default, hover, focus, error, empty, loading, long content).
3. **Capture.** Screenshot each cell with the same browser, viewport and zoom; wait for fonts to load.
4. **Compare by eye, side by side.** Layout and alignment, spacing, type (family, size, weight, line height), colour, imagery and cropping, icons, copy word for word, motion.
5. **Measure disputes.** Read computed styles in developer tools; quote the value expected and found.
6. **Stress.** Longest real heading, 200% zoom, 320 CSS px, broken image, keyboard Tab through: focus visible and not hidden (2.4.7, 2.4.11). Note anything for the Accessibility Auditor.
7. **Classify** (house rule): Blocker = action cannot be completed or content unreadable; Major = a visitor would notice; Minor = polish; Design issue = build matches but the design fails.
8. **Retest** fixed items and check their neighbours.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Each finding has page, width, state, expected, actual and both images or values.
- Every matrix cell is marked checked, not applicable or not tested.
- No finding is a personal preference absent from the design or a named standard.
- The verdict follows the findings: any open Blocker means "not ready".

## Output format

```markdown
# Design QA: <build> vs <design version> (<date>)
Verdict: ready / ready with accepted differences / not ready
| # | Severity | Page | Width | State | Expected | Actual | Evidence |
## Matrix
## Not tested
## For accessibility audit
```

## Stop and ask

- No approved reference, or the build is not reachable.
- A state needs a real transaction or destructive action.

## Optional skills

- `claude-in-chrome` for capture and computed styles. Missing: use the Orca browser or Playwright; with no browser, report that review cannot be done.
