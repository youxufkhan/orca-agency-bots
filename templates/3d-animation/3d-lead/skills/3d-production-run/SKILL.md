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

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Spec.** Units, resolution, frame rate, length, engine, render device, view transform, bit depth, file formats (EXR if the frames will be graded or composited, PNG if encoded directly); for real-time, triangle and texture budgets from the target platform. List references and what is missing. Check that Blender and FFmpeg run, and say now what cannot be made.
2. **Gate 1, look.** Script or shot list and style references, plus a grey blockout with camera.
3. **Model.** Run `orca bot list`. Brief with `orca orchestration send --to 'bot:3D Modeler' --type question --subject '<goal>' --body-file <file>`. **Gate 2:** approve turntables; dimensions confirmed by the client.
4. **Rig, light and look.** Brief `'bot:3D Modeler'` again: it rigs moving parts, tests their limits, and sets materials, lighting and camera exposure. **Gate 3:** approve look stills before any animation.
5. **Animate.** Brief `'bot:3D Animator'`. **Gate 4:** blocking playblast at real timing. **Gate 5:** final animation playblast.
6. **Test frames.** Render the heaviest frames at final settings; for a still, at reduced resolution or samples. Estimate: seconds per frame x frames, per device, with a margin, plus any cloud cost.
7. **Gate 6, render.** Approval of the estimate before rendering the sequence.
8. **Render.** Run it yourself, on the approved device, as a numbered image sequence, never straight to a video file. Always pass `-o` with a new folder, for a still too. Blender executes arguments in order, so `-a` or `-f` goes last: `blender -b shot.blend -o //render/frame_##### -F PNG -s 1 -e 240 -a` (use `-F OPEN_EXR` for EXR). For a supplied or downloaded file add `-Y` after `-b`: it turns off embedded scripts and Python drivers, so report a file that needs them and leave them off. For such a file, also mute its compositor File Output nodes before `-a` or `-f`, for example with `--python-expr`, because they write to paths stored in the file. For EXR, first write display-referred PNGs through Blender (compositor or sequencer) with the approved view transform, then encode those. Encode with FFmpeg from the sequence, for example `ffmpeg -framerate 25 -i frame_%05d.png -c:v libx264 -pix_fmt yuv420p out.mp4`, at the spec frame rate and colour tags.
9. **QA.** Brief `'bot:Render QA Checker'` with the output. Fix and re-render only the failed frames into a new folder, copy the passed frames in beside them, then encode from there.
10. **Deliver** video or assets, source file, licence log and what was not verified.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every applicable gate has approver and date.
- Product dimensions and colours confirmed against client references.
- Render estimate compared with actual.
- QA verdict is pass, or open defects are listed and accepted.
- Every asset, texture and HDRI has a licence entry.

## Output format

```markdown
# 3D job: <title>
| Gate | Evidence | Approved by | Date |
|---|---|---|---|
| 1 Look and blockout | | | |
| 2 Model turntables | | | |
| 3 Rig and lighting stills | | | |
| 4 Blocking | | | |
| 5 Final animation | | | |
| 6 Render estimate | | | |
Spec:
Render estimate / actual:
QA verdict:
Files:
Licences:
Not made or not verified:
```

## Stop and ask

- No references or dimensions for a real product.
- Rendering would cost money or exceed the deadline.
- The subject is a real person or another company's design.

## Optional skills

- None needed. Without Blender or another 3D tool, deliver the shot list, asset spec, SVG sketches of the key views and an untested Blender script, and say nothing was modelled or rendered.
