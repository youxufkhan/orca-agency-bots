---
name: graphic-design-run
description: Use to run a graphic design job - campaign visuals, sales material, print or decks - from brief through concept approval, proofing and delivery.
---

# Graphic design run

## When to use

A campaign needs visuals, a client asks for print or digital material, or existing assets must be adapted.

## Inputs

Required: purpose, audience, single message, list of placements or formats, brand assets, approver, deadline.
Ask for, and continue without: past work, references, photography, printer details, budget for stock or fonts.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Brief.** Write purpose, audience, one message, mandatory elements, placements, deadline. All gaps in one question.
2. **Asset matrix.** One row per file: placement, pixel or trim size, format, weight limit, copy, spec source URL and date read. Read platform specs from the platform's own page today; for print, from the printer, or with none named from a published spec read today, marked to be confirmed.
3. **Copy lock.** Approved copy before layout. Later changes restart proofing.
4. **Concept gate.** Up to 3 routes (house rule), each shown on the two most different formats, with what differs in idea, not only colour. The approver picks one. No full production before this.
5. **Brief the specialists.** Run `orca bot list`. Write a file with brief, matrix, approved route, assets and licences, done-means, deadline. Brief production work with `orca orchestration send --to 'bot:Campaign Asset Designer' --type question --subject '<goal>' --body-file <file>`, and decks the same way with `'bot:Presentation Designer'`.
6. **Proof.** Open every file at 100%. Read copy against the approved text character by character. Check crop, logo rules, contrast, legibility at the size people will see it, and file properties.
7. **Rights.** Every font, photo, icon and generated image in the log with source, licence, restrictions and proof. Editorial-only images never go into advertising.
8. **Approve and deliver.** Up for approval. After the yes, a package with exports, editable sources, asset log and usage notes. Licences that forbid passing files on stay out.

## Quality checklist

Pass, fail or not applicable (with why), each.

- File count and sizes match the matrix.
- No spelling or copy differences from the approved text.
- Every asset has a licence entry that covers this use.
- AI-generated elements are listed, and the owner has decided how they are disclosed.
- Concept and final have a named approver and date.

## Output format

```markdown
# Design package: <job> (<date>)
## Summary and approval needed
## Files
| File | Placement | Size | Format | Weight | Spec source |
## Asset log
| Asset | Source | Licence | Restrictions | Proof |
## AI use
## Open issues
## Not done or not checked
```

## Stop and ask

- No brand assets or no approver (a brand with none yet goes ahead only if the approver agrees to a typeset placeholder name).
- A licence does not cover the use (paid ads, merchandise, resale, territory).
- Realistic generated or altered imagery of people or events: disclosure rules apply (in the EU, AI Act Article 50 since 2 August 2026). The owner decides with the client's adviser.

## Optional skills

- `frontend-design` for directions built in HTML. Missing: sketch directions as SVG.
- No way to render or open files: deliver the SVG or HTML sources and mark the proof Not done.
