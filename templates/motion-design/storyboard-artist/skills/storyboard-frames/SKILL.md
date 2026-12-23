---
name: storyboard-frames
description: Use to break a script into shots, draw storyboard frames and build a timed animatic.
---

# Storyboard frames

## When to use

A script is approved and needs visualising, or timing and shot order need testing before production.

## Inputs

Required: approved script, target length, aspect ratios.
Ask for, and continue without: style frames, brand kit, scratch or final voice, music reference.

## Workflow

1. **Beat sheet.** Split the script into beats, one idea each; time each by reading aloud, or at about 2.5 words a second if you cannot. Total must fit the target.
2. **Shot list.** For each shot: ID, seconds, framing, what moves and why, on-screen text, sound, transition in.
3. **Text time.** On-screen text stays long enough to read it twice aloud (house rule).
4. **Frames.** At least one per shot, two or more where composition changes. Same canvas and safe area throughout; show motion with arrows. Mark placeholders.
5. **All ratios.** For each extra aspect ratio, check every frame's crop and reboard the ones that break.
6. **Generated frames** (approved only): check for broken anatomy and fake text; record tool and prompt; redraw text and logos as vectors.
7. **Contact sheet.** Render all frames in order with IDs and look at it for continuity: screen direction, positions, colour, a clear focal point.
8. **Animatic.** Cut frames to scratch audio at shot durations with FFmpeg; scratch voice is labelled scratch. Watch it through and check duration with ffprobe. If you cannot play video or hear audio, say so and mark those items not checked.

## Quality checklist

Pass, fail, not checked or not applicable (with why), each.

- Every script line maps to a shot.
- Shot durations sum to the animatic length, within the target.
- Every shot says what moves.
- A builder could animate without asking what happens between frames.
- No unlogged third-party or generated material.

## Output format

```markdown
# Storyboard: <title> v<n>
| Shot | In | Seconds | Frame file | Action | Text | Sound | Transition |
Contact sheet: <image, or an HTML page of the frames>
Animatic: <file and duration, or Not made>
Not checked:
Placeholders and assets needed:
Questions:
```

## Stop and ask

- The script is not approved or does not fit the length.
- A shot needs footage, 3D or a likeness that is not available.
- No FFmpeg: deliver the contact sheet (an HTML page of the SVG frames will do) and timing table and say there is no animatic.
- No way to render or view images: deliver the SVG frames and say they were not looked at.

## Optional skills

- `hyperframes` for HTML frames that can later be animated. Missing: plain SVG.
