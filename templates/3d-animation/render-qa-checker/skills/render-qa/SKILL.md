---
name: render-qa
description: Use to inspect rendered stills, image sequences or encoded video before delivery or after a render finishes.
---

# Render QA

## When to use

A test or final render finishes, or a client reports a visual fault.

## Inputs

Required: output folder or file, expected size, frame rate, range and format.
Ask for, and continue without: approved reference stills, render log, colour settings.

## Workflow

1. **Inventory.** Every frame number present once; no zero-byte or unreadable files; consistent dimensions, bit depth and alpha.
2. **Log.** Read render log for missing textures, fonts, libraries and out-of-memory warnings.
3. **Outliers.** Script per-frame mean brightness and file size; open every frame that jumps, is black or is pure magenta (missing texture).
4. **Look.** Contact sheet of samples across the range, all shot boundaries, and full-size crops of dark and glossy areas: noise, fireflies, denoiser smearing, flicker, jagged edges, shadow acne, intersections.
5. **Motion.** Watch at real speed from a temporary encode: flicker, popping, jitter, moiré.
6. **Colour.** Compare with the approved still. Record the view transform (for example AgX, Standard or Khronos PBR Neutral) and confirm it was applied once: EXR data is scene linear and needs it at encode.
7. **Encode check.** ffprobe for size, fps, duration, codec, colour tags; compare frames of the video with source frames for banding or shifts.
8. **Flashing:** no more than three per second (WCAG 2.3.1).

## Quality checklist

Pass, fail or not applicable (with why), each.

- Frame count equals the range.
- Every defect has a frame number and a crop.
- Frames were viewed, and playback too, or the report says playback was not viewed.
- Spec values measured, not copied from settings.
- Verdict: pass, or fail with frames to re-render.

## Output format

```markdown
# Render QA: <file/sequence> (<date>)
Verdict:
| Check | Result | Evidence |
|---|---|---|

| Frames | Defect | Likely cause | Fix | Re-render? |
|---|---|---|---|---|
Not checked:
```

## Stop and ask

- No spec to compare against.
- The output is incomplete or the render is still running.
- FFmpeg or image viewing is unavailable: report which checks were not run; no pass verdict.

## Optional skills

- None needed. Without FFmpeg, run inventory and image checks only and mark encode checks Not tested.
