---
name: 3d-animation-pass
description: Use to animate a 3D shot - camera, product, mechanism or character - through blocking, spline and polish passes.
---

# 3D animation pass

## When to use

Models are approved and shots need motion, or an animation has timing or weight problems.

## Inputs

Required: scene with rigged or movable assets, shot list with seconds, frame rate.
Ask for, and continue without: video reference, audio, engineering limits on moving parts.

## Workflow

1. **Setup.** Frame rate and range first (changing later shifts timing). Link assets; check rig controls.
2. **Reference.** Note real timing and how the motion starts and stops.
3. **Camera.** Lock framing with safe margins before animating the subject.
4. **Blocking.** Key poses only, stepped interpolation. Playblast. **Approval here.**
5. **Spline.** Add breakdowns; inspect curves for overshoot and unintended drift.
6. **Polish.** Arcs, ease, anticipation, follow-through, contacts. Looks mechanical where the object is mechanical.
7. **Check.** Step through contacts for sliding and interpenetration; check loops by first and last frame; bake simulations and constraints so another machine gets the same result.
8. **Playblast** each shot with frame numbers, watch at real speed (if you cannot play video, say playback was not viewed), and extract frames at key moments to inspect.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Length and frame rate match the shot list.
- Blocking was approved before polish.
- No sliding contacts, intersections or pops in the inspected frames.
- Camera never clips geometry.
- Simulations are baked; the file opens with no missing links.

## Output format

```markdown
# Shot <id> v<n> (blocking / spline / final)
File, frame range, fps:
Playblast:
Frames inspected:
Changes since last pass:
Known issues:
Not made or not checked:
```

## Stop and ask

- A rig cannot make the required movement.
- The requested motion misrepresents how the product works.
- No way to playblast: deliver the file and say motion was not reviewed.

## Optional skills

- None needed. Without Blender access, deliver a timing sheet, key-pose descriptions and an untested keyframe script, and say nothing was animated.
