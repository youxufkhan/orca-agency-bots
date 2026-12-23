---
name: motion-production-run
description: Use to plan and run a motion or video job - brief, script, style frames, storyboard, animatic, production, picture lock, sound and delivery.
---

# Motion production run

## When to use

An explainer, product, social or title animation is requested, or an existing video needs a new version.

## Inputs

Required: goal, audience, destinations, target length, approver, deadline.
Ask for, and continue without: script, brand kit, footage, voice talent, music preference, reference videos.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

Each gate is put up for approval, and the yes is recorded with name and date. A change to an approved step reopens it and every later step; say what that costs before doing it.

1. **Spec sheet.** Per destination: resolution, aspect, frame rate, codec, loudness target and caption format, from the platform's or broadcaster's current page.
2. **Gate 1, script.** Narration and on-screen text, timed by reading it aloud, or at about 2.5 words a second if you cannot; say which. Length must fit.
3. **Gate 2, style frames.** 2-3 key moments (house rule) as stills that fix colour, type and texture.
4. **Gate 3, storyboard.** Run `orca bot list`. Brief with `orca orchestration send --to 'bot:Storyboard Artist' --type question --subject '<goal>' --body-file <file>`.
5. **Gate 4, animatic.** Boards cut to scratch audio at real timing. Pacing is fixed here. With no FFmpeg, the approved timing table stands in for the animatic.
6. **Production.** Brief `'bot:Motion Graphics Builder'` with the approved boards and animatic. Review a low-resolution cut: timing, spelling, safe areas, flashing.
7. **Gate 5, picture lock.** No timing changes after this. Then final voice, music and mix.
8. **Gate 6, render.** Confirm specs, estimated render time and any cloud or licence cost.
9. **Deliver.** Master, destination versions, captions, transcript, asset and licence log.

**Rights log**, filled before picture lock: for every music track, clip, image, voice and font record source, licence type, uses covered (paid or organic, territory, term, platforms) and proof (receipt, licence file, written consent). A gap blocks render. Scratch audio never ships.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every gate that applies has a named approver and date.
- Captions exist for all speech and meaningful sound (WCAG 1.2.2); visual-only information is narrated or has an audio description plan (1.2.5).
- Nothing flashes more than three times in any second (2.3.1).
- Every track, clip, font and voice has a licence covering these destinations.
- Final files match the spec sheet, verified by inspection, not by export settings.

## Output format

```markdown
# Motion job: <title>
| Gate | File | Approved by | Date |
## Spec sheet (source, date)
## Deliverables
## Asset and licence log
| Item | Source | Licence | Uses covered (paid/organic, territory, term) | Proof |
## AI use
## Open items
## Not made or not checked
```

## Stop and ask

- No destination or approver.
- The script makes a claim without proof.
- Paid render, stock, music or generation is needed.
- Generated voice or realistic generated footage: the owner decides on disclosure.

## Optional skills

- `hyperframes` to plan an HTML-based build. Missing: plan with stills and FFmpeg.
- No renderer or video tool: deliver the script, SVG boards and a preview that plays in a browser (HTML or SVG), each only after the gate before it is signed off, and say no video file was made.
