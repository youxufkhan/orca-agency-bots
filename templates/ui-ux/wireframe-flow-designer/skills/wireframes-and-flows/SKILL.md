---
name: wireframes-and-flows
description: Use to design user flows, information structure, navigation or low-fidelity wireframes for a site or app.
---

# Wireframes and flows

## When to use

Before visual design of a new path, when users get lost or drop off, or when developers need behaviour defined.

## Inputs

Required: user, task, starting points, success condition.
Ask for, and continue without: findings, analytics funnel, content inventory, API or policy limits, accessibility needs.

## Workflow

1. **Task and entry points.** One sentence per task: from where, to what end state.
2. **Flow.** One node per screen or decision. Add branches for validation error, server failure, no results, no permission, session expiry, back and abandon. Every branch ends somewhere.
3. **Cut steps.** For each step note what the system could already know. Do not ask for it twice (WCAG 3.3.7).
4. **Structure.** Navigation labels in users' words; keep help in the same place across pages (3.2.6).
5. **Wireframe** at the narrowest target first, real or labelled draft text, grayscale. Heading order and reading order match the visual order (1.3.1, 1.3.2).
6. **State table** per screen: default, loading, empty, partial, error, success, disabled, with the message text for each.
7. **Annotate** keyboard and focus behaviour, what opens where, and alternatives for dragging (2.5.7) and for path or multipoint gestures (2.5.1).
8. **Walk through** each task as a first-time user, then as someone who makes a mistake. Look at each rendered screen. Fix dead ends.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every flow has a start, a success end and no dead ends.
- Every error message says what happened and what to do.
- Every screen in the flow has a wireframe and a state row. Wireframes wait for signed-off flows: when only flows were asked for, or they are not signed off, stop at the flows and mark this not applicable.
- Sign-in steps do not rely on memory or puzzles without an alternative (3.3.8).
- Assumptions are listed with how to test them.

## Output format

```markdown
# Flows: <task> (<date>)
<mermaid flowchart>
| Screen | State | What shows | Message | Next |
Files (wireframes):
Annotations:
Assumptions to test:
Open questions:
Not checked:
```

## Stop and ask

- A rule (refunds, roles, limits, consent) is unknown and changes the flow.
- The request asks for a pattern that traps or misleads users: say so and offer a fair one.
- No design tool: deliver Mermaid and HTML wireframes and say so.
- No way to render them: say the screens were not looked at.

## Optional skills

- `diagram-design` for polished flow diagrams. Missing: plain Mermaid.
