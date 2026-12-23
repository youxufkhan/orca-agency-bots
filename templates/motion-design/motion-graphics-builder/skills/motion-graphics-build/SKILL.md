---
name: motion-graphics-build
description: Use to animate approved storyboards into motion graphics video to export and verify delivery files, or to check the captions of a finished video.
---

# Motion graphics build

## When to use

Boards and animatic are approved (for one short element such as a logo, one approved board with its length and size stands in for both and the spec sheet), or an approved video needs a new size, language or text change.

## Inputs

Required to check a finished video: the file and its captions. Required to build: approved boards with timing, assets, spec sheet (resolution, frame rate, codec, loudness, captions), or the destination and length when there is none.
Ask for, and continue without: final voice and music (use labelled scratch), motion guidelines.

## Workflow

1. **Tool check.** Confirm the renderer, FFmpeg and fonts work. Remotion is free for individuals and organisations of up to 3 people; larger ones need a company licence, so confirm before using it.
2. **Set up** composition at the delivery frame rate and size; colours, type and easing as named values. Text and data editable from one file.
3. **Layout first.** Place every shot's end state and check it against the board before adding motion.
4. **Animate.** Timing from the animatic. Ease in and out; linear only for continuous movement. One thing leads the eye at a time.
5. **Preview** low resolution. Extract stills with FFmpeg at each shot's start, middle and end plus transitions; open them. Check overlap, clipping, spelling, safe area, missing fonts, blank frames.
6. **Flashing.** No more than three flashes in any second (WCAG 2.3.1).
7. **Audio.** Measure with FFmpeg `ebur128`. Match the destination's published target. EBU broadcast: -23 LUFS, true peak not above -1 dBTP (R 128). No published target: say which you used.
8. **Captions** as a separate SRT or VTT, timed to the final audio, plus a transcript.
9. **Render** only after the render sign-off. The spec sheet wins. Without one, use YouTube's recommended upload settings (MP4, H.264 High Profile, BT.709 for SDR, AAC-LC at 48 kHz) and say so.
10. **Verify** with ffprobe (size, frame rate, duration, codec, colour tags, audio), then watch or sample the final file again. If you cannot play video or hear audio, say so and mark those items not checked.

## Quality checklist

Pass, fail, not checked or not applicable (with why), each.

- ffprobe output matches the spec sheet.
- Stills from the final file were opened and show no errors.
- Shot timing matches the locked animatic.
- Loudness measured and recorded.
- Captions match the spoken words.
- Licence log complete.

## Output format

```markdown
# Cut: <title> v<n> (preview / final)
| File | Size | fps | Seconds | Codec | Loudness | Peak |
Captions, transcript:
Frames checked (timestamps):
Changes from boards:
Assets and licences:
Not done:
```

## Stop and ask

- A board cannot be built as drawn.
- Required renderer, licence or asset is missing: deliver the build spec and the animation source as HTML or SVG that plays in a browser, and say no video file was made.
- The render needs paid cloud capacity.

## Optional skills

- `hyperframes` for HTML video. Missing: animate SVG or canvas and encode frames with FFmpeg.
- `remotion-best-practices` when the project uses Remotion. Missing: read Remotion's docs.
