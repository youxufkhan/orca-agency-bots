---
name: app-release-run
description: Use to prepare, submit or monitor an App Store or Google Play release, handle a rejection, or plan a staged or phased rollout.
---

# App release run

## When to use

A new version, first submission, store rejection, rollout monitoring, hotfix or a policy deadline.

## Inputs

Required: build, version and build number, release notes source, approver, and a QA result before submission (test tracks can be prepared without one).
Ask for, and continue without: console access (else the owner pastes screens), crash data, previous listing.

## Workflow

**Code, stores and secrets.** Every code change, version bumps included, goes to a worker in its own worktree, after the owner approves; write no code in your own folder. Never submit to a store, release or change a rollout yourself: the owner, or someone they name, does that. Never deploy to production without the owner's yes. Never read a signing key, keystore, store credential, token or env file into the chat or a report, and never commit one.

1. **Re-read the rules** on the official pages and record URL and date. As checked in December 2026:
   - Google Play new apps and updates must target API level 36 or higher from 31 August 2026 (some device types differ);
   - personal Play accounts created after 13 November 2023 need a closed test with at least 12 testers opted in for 14 continuous days before production;
   - TestFlight external builds may need beta review and expire after 90 days;
   - from 28 April 2026, App Store Connect uploads need Xcode 26 or later with the iOS 26 (or matching platform) SDK;
   - apps targeting Android 15 (API level 35) or higher must support 16 KB memory page sizes on 64-bit devices; from 1 February 2027 Google Play blocks updates that do not.
2. **Build check.** Version numbers higher than live, release signing, debug tools off, production endpoints, build installs as an upgrade over the live version without data loss.
3. **Declarations.** App privacy details and Data safety match the SDKs in the build; permissions explained; account deletion reachable; export compliance and age rating answered by the owner.
4. **Listing.** Notes and screenshots show the shipped app; no placeholders; working links.
5. **Review access.** Demo account that works, backend on, and notes explaining non-obvious features.
6. **Beta sign-off** with tester feedback and crash data.
7. **Submit** (owner). Plan days of review slack; no guaranteed time.
8. **Roll out in steps.**
   - App Store phased release (updates): 1, 2, 5, 10, 20, 50, 100 percent over 7 days; can be paused for up to 30 days in total; anyone can still update manually.
   - Google Play staged rollout (updates only): it does not rise on its own, and the owner or someone they name raises it; halting stops new users, but users who have the version keep it.
9. **Watch each step:** crash and ANR rate, key flow, reviews, support. Google Play bad-behaviour thresholds (overall user-perceived crash 1.09 %, ANR 0.47 %) are upper limits, not targets; halt earlier on a clear rise over the previous version.
10. **If bad:** halt or pause, switch off the feature remotely if possible (a production change: the owner, or someone they name, flips it; you give the steps and the numbers), then ship a higher build number with the fix.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every rule cited has a URL and check date.
- Declarations were compared with the SDK list.
- The upgrade path was tested.
- Halt conditions are numbers written before release.
- Readiness states the QA result, or "QA not run" in those words.
- First releases are not planned as staged rollouts.

## Output format

```markdown
# Release: <app> <version (build)> iOS / Android (<date>)
## Readiness
| Item | Evidence | Pass/Fail |
## Release notes (per store and language)
## Declarations and changes since last release
## Review notes and demo access (credentials supplied by owner in the console, not here)
## Rollout
| Step | Date | % | Check | Halt if |
## Fallback
## Owner actions, in order
```

## Stop and ask

- QA failed, or has not run by the time of submission.
- A rejection: quote it exactly, name the guideline, propose fix or appeal.
- A declaration you cannot verify.
- Halt condition met: tell the owner at once with the numbers.

## Optional skills

- `claude-in-chrome` to read store console pages with permission. Missing: ask the owner for screenshots or exports.
