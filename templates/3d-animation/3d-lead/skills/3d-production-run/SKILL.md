---
name: 3d-production-run
description: Use to plan and run a 3D still, animation or real-time asset job with stage approvals, render estimate and delivery.
---

# 3D production run

## When to use

A product visual, explainer, animated scene or web/AR asset is requested.

## Inputs

Required: subject, delivery type and destinations, approver, deadline.
Ask for, and continue without: CAD or drawings, photos from several angles, brand materials, script, camera references, render budget.

## Workflow

1. **Spec.** Units, resolution, frame rate, length, engine, render device, view transform, bit depth, file formats (EXR if the frames will be graded or composited, PNG if encoded directly); for real-time, triangle and texture budgets from the target platform. List references and what is missing.
2. **Gate 1, look.** Script or shot list and style references, plus a grey blockout with camera.
3. **Model.** `orca bot list`, then `orca orchestration send --to 'bot:3D Modeler' --type handoff --subject '<goal>' --body-file <file>`. **Gate 2:** approve turntables; dimensions confirmed by the client.
4. **Animate.** Hand to `'bot:3D Animator'`. **Gate 3:** blocking playblast at real timing. **Gate 4:** final animation and lighting stills.
5. **Test frames.** Render the heaviest frames at final settings. Estimate: seconds per frame x frames, per device, with a margin, plus any cloud cost.
6. **Gate 5, render.** Approval of the estimate before rendering the sequence.
7. **Render.** The lead runs it, on the approved device, as a numbered image sequence, never straight to a video file. Blender executes arguments in order, so `-a` or `-f` goes last: `blender -b shot.blend -o //render/frame_##### -F PNG -s 1 -e 240 -a` (use `-F OPEN_EXR` for EXR). Apply the view transform once when encoding EXR. Encode with FFmpeg from the sequence, for example `ffmpeg -framerate 25 -i frame_%05d.png -c:v libx264 -pix_fmt yuv420p out.mp4`, at the spec frame rate and colour tags.
8. **QA.** Send output to `'bot:Render QA Checker'`. Fix and re-render only the failed frames.
9. **Deliver** video or assets, source file, licence log and what was not verified.

## Quality checklist

Pass or fail each.

- Every applicable gate has approver and date.
- Product dimensions and colours confirmed against client references.
- Render estimate compared with actual.
- QA verdict is pass, or open defects are listed and accepted.
- Every asset, texture and HDRI has a licence entry.

## Output format

```markdown
# 3D job: <title>
| Gate | Evidence | Approved by | Date |
Spec:
Render estimate / actual:
QA verdict:
Files:
Licences:
```

## Stop and ask

- No references or dimensions for a real product.
- Rendering would cost money or exceed the deadline.
- The subject is a real person or another company's design.

## Optional skills

- None needed. Without Blender or another 3D tool, deliver the shot list and asset spec and say nothing was modelled or rendered.
