---
name: functional-test-pass
description: Use to test a feature or release - test case design, exploratory sessions, cross-browser checks, defect reports and retests.
---

# Functional test pass

## When to use

A new feature, a bug fix to verify, a regression run, or a pre-release pass.

## Inputs

Required: environment URL or build, acceptance criteria, permission to test.
Ask for, and continue without: designs, API docs, earlier defects, device list.

## Workflow

1. **Question the criteria.** List anything untestable or ambiguous before running tests.
2. **Design cases** per criterion, using where they fit:
   - equivalence classes: one valid and one invalid per input type;
   - boundaries: just below, on and above each limit;
   - decision table when rules combine;
   - state transitions, including forbidden ones (back button, refresh, double submit).
3. **Error guessing:** empty, very long, leading spaces, emoji and right-to-left text, other date and number formats, expired session, two tabs, slow or lost network, another user's record id in the URL.
4. **Exploratory sessions.** Each has a charter ("explore X using Y to find Z"), a time box (house rule: 45 minutes) and notes.
5. **Run** on the agreed browsers and devices. Record build, environment, browser and OS with each result. Capture screenshot or recording, console errors and failed network calls.
6. **Accessibility smoke:** keyboard only, visible focus, form labels, error messages announced in text, zoom.
7. **Report defects** one per problem, after reproducing twice; intermittent ones say how often (x of y).
8. **Retest** fixes on the new build, then check the neighbouring flows.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every criterion has at least one positive and one negative case.
- Every case is Pass, Fail, Blocked or Not run.
- Every fail has a defect with steps a stranger can follow.
- Evidence contains no real personal data or secrets.
- Simulator or emulator results are labelled.

## Output format

```markdown
# Test run: <feature> (build <id>, <date>)
| Case | Criterion | Steps | Data | Expected | Actual | Env | Result | Evidence |

## Defect <id>: <what is wrong, where>
- Severity and why:
- Build / environment:
- Steps:
- Expected / actual:
- Frequency (x of y):
- Evidence:

## Exploratory notes and questions
## Not run
```

Keep the case table also as CSV for reruns.

## Stop and ask

- The environment is down, or looks like production when staging was expected.
- A test could send messages, charge money or change real records; a real charge or real message is the owner's own step even after a yes.
- You find exposed personal data or an access-control hole: stop, report privately, do not copy the data.

## Optional skills

- `claude-in-chrome` for browser runs, with permission. Missing: use the Orca browser; with no browser, deliver the cases for a person to run and mark them Not run.
