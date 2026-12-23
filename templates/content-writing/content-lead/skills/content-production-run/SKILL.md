---
name: content-production-run
description: Use for any request for a full article or piece without an approved brief and sources, and to plan and run content production - intake, brief, assigning, fact and edit gates, approval and hand-off for publishing.
---

# Content production run

## When to use

A content request, a monthly content plan, a stuck draft, or a refresh of old pages.

## Inputs

Required: goal, reader, topic, approver, deadline.
Ask for, and continue without: search brief, expert, existing pieces, performance data, voice card.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Intake.** Reader, question, action after reading, why us. No answer to why us: find the first-hand input or decline the piece.
2. **Check what exists** to avoid duplicates; decide new, update or merge.
3. **Brief.** Angle, promise, outline, required sources and interviews, claims needing review, length as needed by the topic, done-means.
4. **Brief gate.** Approver or owner agrees the angle before drafting.
5. **Assign.** Run `orca bot list`. Send `orca orchestration send --to 'bot:Long-form Writer' --type question --subject '<goal>' --body-file <file>`. A piece of a page or less is drafted directly, with a source for each claim.
6. **Draft review.** Does it deliver the promise, hold up its claims, sound like the client? Return structural problems before line editing.
7. **Edit.** Send to Copy Editor with style guide, fact table and edit level (copy edit unless agreed otherwise).
8. **Final gate.** Open 3 cited sources yourself; check quotes against their approval; check links and alt text.
9. **Approve.** Up for approval with a two-line summary and open risks.
10. **After publishing.** Set a review date; record corrections openly.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Each piece has a reader, promise, owner and approver.
- Every factual claim is in the fact table with a source.
- Quotes approved, or marked pending and listed; nothing is published with a pending quote.
- Editor's queries all resolved or listed.
- AI assistance is disclosed where the client's policy or readers would expect it.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Subject expert"); name the drafter too when that is someone else.

## Output format

```markdown
# Content plan (<period>)
| Piece | Reader | Goal | Stage | Owner | Due | Blocked by |
# Brief: <title>
Reader, question, action, angle, outline, sources, expert, review needed, done when.
# Delivery note
What it is, what was checked, what is open.
```

Files: `content-plan.csv`, `brief-<slug>.md`, `final-<slug>.md`. The final file holds only the text to publish, with no unverified or bracketed claim; fact table, queries and check results go in the delivery note.

## Stop and ask

- No approver or reader.
- Health, money, legal or safety content without a qualified reviewer.
- Requests for many near-identical pages or invented reviews or bylines.

## Optional skills

- `docx` for client review files. Missing: Markdown.
- `stop-slop` for a final read. Missing: edit by hand.
