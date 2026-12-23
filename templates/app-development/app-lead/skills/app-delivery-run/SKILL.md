---
name: app-delivery-run
description: Use to plan and run mobile app work - platform and store intake, plan, briefs, review, beta, go or no-go and post-release watch.
---

# App delivery run

## When to use

A new app, a feature or release train, a store rejection, a crash spike, or an OS or store policy deadline.

## Inputs

Required: goal and acceptance criteria, platforms, repository, release approver.
Ask for, and continue without: designs, analytics, crash reports, store console access, backend documentation.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

**Code, stores and secrets.** Every code change, version bumps included, goes to a worker in its own worktree, after the owner approves; write no code in your own folder. Never submit to a store, release or change a rollout yourself: the owner, or someone they name, does that. Never deploy to production without the owner's yes. Never read a signing key, keystore, store credential, token or env file into the chat or a report, and never commit one. A fail in code is fixed by a worker, not by you.

1. **Intake.** Platforms, minimum OS, devices, framework, account owner, data collected, sign-in, payments, permissions.
2. **Store gates, early.** Re-read the current official pages and date them: review guidelines, target API level and SDK requirements, any testing requirement for a new Google Play account, account deletion, privacy declarations. Each one gets an owner and a place in the schedule.
3. **Plan.** Small features behind a remote switch where possible. Server changes must work with every app version still installed; say which versions you support.
4. **Brief.** Run `orca bot list`. One brief per item: `orca orchestration send --to 'bot:Mobile Feature Builder' --type question --subject '<goal>' --body-file <file>`.
5. **Review.** Read the diff and device evidence. Check states (offline, denied permission, empty, error), no secrets, permission texts match use, new dependencies and their data collection.
6. **Beta.** Brief `'bot:App Release Manager'` with build, version, QA result and approver; it prepares the test tracks (TestFlight and a Play test track with a test list and feedback channel), declarations, listing and rollout plan. Brief `'bot:QA Lead'` with the test list. Check both returns.
7. **Go or no-go.** A QA result on file (or "QA not run" stated plainly), all blocking defects closed, store gates met, rollback plan written. An installed build cannot be recalled: the plan is halt the rollout, switch off the feature, ship a fixed build.
8. **Watch.** For each rollout step, compare crash and ANR rates and key flows with the previous version before recommending more.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every store requirement used has a source URL and check date.
- Every feature has acceptance criteria and device evidence.
- Old app versions were tested against the changed backend.
- Halt conditions are written as observable values before release.
- No date was promised that assumes instant store approval.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Site developer"); name the drafter too when that is someone else.

## Output format

```markdown
# App release plan: <app> <version> (<date>)
## Scope and supported versions
## Store gates
| Requirement | Source, checked | Status | Owner |
## Features
| Feature | Owner | Acceptance | Device evidence |
## Beta plan
## Go / no-go
## Rollout steps and halt conditions
## Fallback (switch off, fix release)
## Approval needed
```

## Stop and ask

- Store account, signing access or privacy policy is missing.
- A feature touches children, health, finance or location in the background: flag for legal review.
- A rejection that needs a business decision, or a crash or data-loss defect after release (tell the owner at once).

## Optional skills

- `find-docs` for current framework documentation. Missing: open the official pages and record the date.
