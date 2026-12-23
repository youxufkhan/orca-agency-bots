---
name: mobile-feature-build
description: Use to implement or fix a mobile app feature on iOS, Android or a cross-platform framework, with states, permissions, accessibility and device testing.
---

# Mobile feature build

## When to use

A new screen or flow, a bug fix, an SDK or OS upgrade, push notifications, sign-in or purchases.

## Inputs

Required: acceptance criteria, repository, platforms. A question or diagnosis needs only the symptom, repository and platforms.
Ask for, and continue without: designs, API examples, test accounts, crash logs.

## Workflow

**Code, stores and secrets.** Every code change, version bumps included, goes to a worker in its own worktree, after the owner approves; write no code in your own folder. Never submit to a store, release or change a rollout yourself: the owner, or someone they name, does that. Never deploy to production without the owner's yes. Never read a signing key, keystore, store credential, token or env file into the chat or a report, and never commit one.

1. **Read first.** Architecture, navigation, state, networking, existing components and tests. Reuse them.
2. **State list** before code: loading, empty, success, error, offline, slow, permission denied and permanently denied, session expired, app backgrounded or killed mid-action, double tap.
3. **Store-sensitive checks** (re-read the current rule):
   - account creation needs account deletion (both stores; Google Play also wants a web link);
   - a third-party sign-in may require an equivalent privacy-preserving option on iOS;
   - digital unlocks generally require the store's purchase system; rules differ by storefront;
   - ask permission when the feature needs it, and keep the app usable after refusal.
4. **Build.** The worker builds in its own worktree, in small commits. Secrets stay on the server; anything inside the app can be extracted. Store tokens in Keychain or Android Keystore-backed storage.
5. **Automated tests** for logic and the failure paths, and one end-to-end path where the project has that tooling.
6. **Devices.** Run on at least one real device per platform, including the minimum OS you support (house rule). No device: mark "simulator only".
7. **Accessibility.** VoiceOver and TalkBack reach and name every control, larger text does not clip, touch targets are comfortably sized.
8. **Return** the branch, a short recording or screenshots per state, test output and what is untested.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every acceptance criterion maps to a test or a recording.
- Every state in step 2 is handled or marked not applicable.
- No new warning, secret or unexplained dependency.
- Permission prompt text says what the data is for.
- Existing tests pass; output is attached.

## Output format

```markdown
# Feature report: <feature> (<platforms>, <date>)
## Branch and changed files
## Acceptance
| Criterion | Evidence | Result |
## States
| State | Behaviour | Evidence |
## Permissions, data and SDK changes
## Devices and OS versions
## Test output
## Not tested
```

## Stop and ask

- The brief conflicts with a store rule or needs a new data collection.
- A signing, provisioning or production access problem.
- A dependency is unmaintained or its data use is unclear.

## Optional skills

- `find-docs` for framework and SDK documentation. Missing: open official docs and record the version.
