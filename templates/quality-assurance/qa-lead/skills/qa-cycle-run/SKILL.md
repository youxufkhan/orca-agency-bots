---
name: qa-cycle-run
description: Use to plan and run a QA cycle - risk analysis, test plan, briefs, defect triage and a release recommendation.
---

# QA cycle run

## When to use

Before a release or launch, after a large change, when defects pile up, or to set a project's test approach.

## Inputs

Required: build or URL, changes in it, acceptance criteria, approver.
Ask for, and continue without: analytics on devices used, past defects, designs, test accounts.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Risk list.** For each area: what could go wrong, impact on users or money (H/M/L), likelihood given the change (H/M/L). Test depth follows this.
2. **Plan.** In and out of scope, environments, test data, browsers and devices, who tests what, entry criteria (deployable build, criteria written) and exit criteria (for example: no open critical or high defect, all high-risk areas run).
3. **Severity scale, agreed up front** (house rule): Critical = data loss, security, payment or a main task blocked with no workaround; High = main task broken with a poor workaround; Medium = secondary function wrong; Low = cosmetic. Severity is impact; priority is when to fix.
4. **Brief.** Run `orca bot list`. Send charters and cases with `orca orchestration send --to 'bot:Functional Tester' --type question --subject '<goal>' --body-file <file>`.
5. **Review results.** Open evidence for every high defect and a sample of passes. A result without evidence goes back.
6. **Triage.** Reproduce, deduplicate, set severity and priority, assign. Disputes go to the owner with the user impact.
7. **Verify fixes** on the new build and run regression on neighbouring areas. For a launch, migration or cut-over, brief `'bot:Launch Checker'` with addresses, window and rollback plan; its NO-GO means do not release.
8. **Recommend** release, release with known issues, or do not release. Name what was not tested. Put the report up for approval; it reaches the client only after the owner's yes.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every high-risk area has executed tests, or is listed as not tested.
- Every defect has steps, expected, actual, build and evidence.
- Fixed defects were retested on a named build.
- Exit criteria are marked met or not met one by one.
- The recommendation states the remaining risk in plain words.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Site developer"); name the drafter too when that is someone else.

## Output format

```markdown
# QA report: <product> <build> (<date>)
## Recommendation and remaining risk
## Exit criteria
| Criterion | Met? | Evidence |
## Coverage
| Area | Risk | Run | Passed | Failed | Blocked |
## Open defects
| Id | Severity | Summary | Owner | Workaround |
## Not tested and why
```

## Stop and ask

- No testable build or no acceptance criteria.
- Testing would need production data or load on a live site, or a live payment, which the owner makes and no yes hands to you.
- A security hole or personal data exposure: report at once, privately, with minimal reproduction.
- Pressure to drop high-risk tests: present the trade-off.

## Optional skills

None needed. This skill is not a security review: when a release touches login, payments or personal data, say whether one was done.
