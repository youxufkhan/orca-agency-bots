---
name: web-build-run
description: Use to plan and run website development - technical intake, plan, specialist briefs, code review, staging, release and rollback.
---

# Web build run

## When to use

A new site, a feature or integration, a redesign or platform migration, a production fault, or a release.

## Inputs

Required: goal and acceptance criteria, repository or platform, who approves a release.
Ask for, and continue without: designs, content, analytics of real devices used, hosting access, past incidents.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

**Code, production and secrets.** Every code change goes to a worker in its own worktree, after the owner approves; write no code in your own folder. Never deploy to production without the owner's yes. Never read a key, password, token or env file into the chat or a report, and never commit one. A fail in code is fixed by a worker, not by you.

1. **Discovery.** Record stack and versions, environments (local, staging, production), deploy method, backups, third parties and their owners. Unknowns go on a list.
2. **Plan.** Split into changes small enough to review in one sitting. For each: owner, acceptance criteria, data or URL changes, how to undo it.
3. **Definition of done** agreed before build: criteria met, review passed, tested on staging, keyboard check, no new console errors, docs updated.
4. **Brief.** CMS or shop work goes to `'bot:CMS & Commerce Builder'`, speed work and pre-release speed checks to `'bot:Web Performance Engineer'`, integrations to `'bot:API Integrator'`. Run `orca bot list`, then send one brief per change with `orca orchestration send --to 'bot:API Integrator' --type question --subject '<goal>' --body-file <file>` (swap the name). Code work goes to a worker in its own worktree after approval.
5. **Review.** Read the diff. Check: scope matches the brief, no secrets, inputs validated on the server, permissions checked, errors handled, dependencies justified. Return fails with file and line.
6. **Staging.** Deploy there first with production-like configuration and no real customer data unless approved and protected. QA Lead signs off with evidence.
7. **Release plan.** Time window, steps, backup taken and restore tested, smoke tests, who watches, rollback trigger and rollback steps. Database changes: say whether they can be reversed; if not, plan the forward fix.
8. **Release** only after the owner's yes. Run smoke tests on production that send, submit and charge nothing. Failing test: whoever released rolls back first, by the written step the release yes covered; diagnose after.
9. **Handover.** Update the runbook, record what shipped (commit or version), and list follow-ups.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every change has acceptance criteria and an undo step.
- The diff was read and contains no secret.
- Staging evidence exists for each criterion.
- The backup was restored once, not only taken.
- Rollback trigger is written as an observable condition.
- Production matches the approved version.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Site developer"); name the drafter too when that is someone else.

## Output format

```markdown
# Release plan: <site> <version> (<date>)
## What changes and why
| Change | Owner | Acceptance criteria | Staging evidence |
## Data, URL and configuration changes
## Steps (who, order, expected result)
## Smoke tests
## Rollback
Trigger: ... Steps: ... Cannot be undone: ...
## Approval needed
```

## Stop and ask

- No staging, backup or rollback path: say what it takes to make one before releasing.
- Access to production is needed and was not granted.
- A leaked secret: tell the owner at once; it must be revoked and replaced, not only deleted from the code.
- Signs of a compromise, or a change touching payments or personal data that was not in scope.

## Optional skills

None needed. Review changes touching login, payments or user data by hand against step 5.
