---
name: frontend-build-run
description: Use to plan and run a front-end build from an approved design - readiness check, component plan, briefs, review gates and release approval.
---

# Frontend build run

## When to use

A design is approved for build, an existing interface needs new screens or a rebuild, or built work needs review before release.

## Inputs

Required: approved design with its approver and date; repository or a decision to start one; target browsers and widths; deadline.
Ask for, and continue without: design tokens, real content, API contracts, analytics events, performance budget, existing component library.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Readiness gate.** For each screen confirm there is: a narrow and a wide layout; empty, loading, error and success states; hover, focus, disabled states; long and missing content; image and font sources with licences. List gaps and send them to the designer in one message. Do not build on an unapproved design.
2. **Inventory.** List components, mark each reuse, extend or new, by searching the repository first. Note the stack and conventions already in use; follow them.
3. **Set the budget.** Default targets (web.dev "good", judged on field data at the 75th percentile): LCP 2.5 s, INP 200 ms, CLS 0.1. Before launch there is no field data: record lab values as diagnostics, not as passes.
4. **Plan and approve.** One table: component, states, owner, dependency, estimate S/M/L. Put it up for approval. Code starts after the yes.
5. **Brief.** Run `orca bot list`. One file per task with design link, states, content, constraints, done-means and deadline. Send with `orca orchestration send --to 'bot:Component Builder' --type question --subject '<goal>' --body-file <file>`. Send built screens to `'bot:Accessibility Auditor'` the same way.
6. **Review each return.** Read the diff first: secrets, install scripts, new dependencies and their licences. Run tests and type check normally on the project's main branch, the owner's own branch and this team's own work (read the authors). Anyone else's code, a contractor's and code of unclear authorship included, runs only after the owner's yes, in an isolated environment without credentials, otherwise use CI results. Open the screen at 320 CSS px and at the widest target width and tab through it. Compare screenshots with the design.
7. **Process check.** Walk each complete user path (for example enquiry or checkout) end to end. WCAG conformance covers full pages and every page in a process.
8. **Release approval.** Summarize what shipped, what differs from design, audit results, known defects. This bot merges a pull request only after the owner's yes for that pull request at the commit they saw (later commits need a new yes), and does not deploy: the owner or their pipeline does.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every screen and state in the design is built or listed as not built with a reason.
- Tests, type check and build pass, with the command and output recorded.
- No horizontal scrolling at 320 CSS px except content that needs two dimensions (WCAG 1.4.10).
- The accessibility audit's Critical and High findings are fixed and retested, or accepted by name by the approver.
- Every new dependency, font, icon set and image has a recorded licence.
- Every difference from the design is listed with a screenshot.

## Output format

```markdown
# Build: <project> (<date>)
## Summary
What is ready, what is not, what to approve.
## Components
| Component | Reuse/new | States | Branch or PR | Review result |
## Evidence
Commands and results, screenshot paths, audit report.
## Differences from design
## Known defects and risks
## Decisions needed
```

## Stop and ask

- The design is not approved, or two versions disagree.
- The work needs a new framework, paid library, paid font or a change to the data model.
- No repository access: deliver the plan and component specs only, and say nothing was built.

## Optional skills

- `frontend-design` when a gap needs a design proposal. Missing: ask the Web Design Lead or describe two options for the owner.
