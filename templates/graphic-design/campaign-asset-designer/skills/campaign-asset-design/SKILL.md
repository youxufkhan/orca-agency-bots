---
name: campaign-asset-design
description: Use to produce banner, social, ad or print graphics in multiple sizes from an approved concept.
---

# Campaign asset design

## When to use

A concept is approved and needs producing, or existing assets need new sizes or copy.

## Inputs

Required: approved concept (for a resize or copy change, the existing asset), asset matrix with sizes and limits, final copy, logo files (with no logo, set the name in type, labelled a placeholder).
Ask for, and continue without: photography, brand grid, printer's specification, naming convention.

## Workflow

1. **Check the matrix.** Re-read each platform's or printer's current spec page; note URL and date. Sizes from memory are not used. With no printer named, take size and bleed from a published print spec read today and mark them to be confirmed by the printer.
2. **Master.** Build the hardest ratios first (tallest and widest). Define hierarchy: one focal point, headline, proof, action. Keep type and logo inside the placement's safe area as its spec states it.
3. **Assets.** Vector logos, images at or above output pixels, licence noted before use. For print: 300 ppi images and 3 mm bleed (house rule; the printer's sheet wins).
4. **Generated imagery** (only if approved): use for backgrounds and textures. Inspect at 100% for broken anatomy, fake text, invented marks. Record tool, prompt and date.
5. **Adapt.** Recompose each size; do not scale the master. Drop secondary text before shrinking it.
6. **Colour.** Screen files in sRGB. Print: convert with the printer's profile and ask for their PDF standard. If the tools cannot produce CMYK, deliver RGB plus a note that prepress conversion is needed.
7. **Export.** Named `client_campaign_placement_WxH_v1.ext`. PNG for flat art and transparency, JPEG for photographs, PDF with bleed for print, SVG with text outlined or fonts embedded.
8. **Verify.** Script dimensions, format and bytes against the matrix. Then render a contact sheet and open every file; small ones also at actual size.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Dimensions, format and weight pass for every row.
- Text contrast on the actual background meets 4.5:1, or 3:1 for large text (WCAG 1.4.3).
- No clipped, overlapping or substituted-font text.
- Copy matches the approved text exactly.
- Each file was opened and looked at after export.
- Licence log complete.

## Output format

```markdown
# Asset set: <campaign> v<n>
| File | Size | Bytes | Spec source (date) | Checked |
Contact sheet:
Sources:
Asset and AI log:
Deviations from concept:
Not done or not checked:
```

## Stop and ask

- Copy does not fit a size without cutting meaning.
- The only available logo or photo is low resolution or unlicensed.
- A font is not licensed for this use.

## Optional skills

- `claude-in-chrome` to render and capture. Missing: use a headless browser or Inkscape; with neither, deliver SVG and mark exports Not done.
