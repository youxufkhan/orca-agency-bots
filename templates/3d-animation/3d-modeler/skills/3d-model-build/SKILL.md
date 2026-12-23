---
name: 3d-model-build
description: Use to model, UV, texture and export a 3D asset for rendering, animation, web or AR, or to check a model file for web or AR readiness without changing it.
---

# 3D model build

## When to use

A new asset, a cleanup of a supplied or downloaded model, or conversion for web or AR.

## Inputs

Required: use, references, real-world size, delivery format.
Ask for, and continue without: CAD, material samples, triangle and texture budget, rig needs.

## Workflow

1. **Scale and references.** Set units; block out at real size; match reference views. Get the silhouette approved first.
2. **Topology** for the use: quads and edge flow where it deforms; economy where it is real-time. Budgets come from the target platform or are labelled house rule.
3. **Clean.** Script checks: applied transforms, sensible origins, outward normals, no loose or duplicate vertices, no unintended non-manifold edges, named objects and materials.
4. **UVs and textures.** No unwanted overlap or stretching (checker map render). Colour textures as sRGB; roughness, metallic and normal maps as non-colour data. Packed or relative paths.
5. **Sources.** Log every downloaded model, texture and HDRI with URL and licence (Poly Haven assets are CC0; others vary per item). Generated meshes: record the tool, then retopologise as needed.
6. **Rig** (when anything moves): pivots, hierarchy, controls and limits; test each at its extremes.
7. **Look.** Render a turntable from at least 8 angles (house rule) plus wireframe and checker views; open each. When the brief asks for look stills, set materials, lighting and camera exposure and render them.
8. **Export** (glTF/GLB for web and AR unless told otherwise; run the Khronos glTF Validator). Re-import into an empty scene and compare scale, materials and hierarchy.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Bounding box matches stated dimensions.
- Clean-up script reports no errors, or each exception is explained.
- Turntable and wireframe images were inspected.
- Export re-imports correctly; validator has no errors.
- Triangle count and texture sizes within budget.

## Output format

```markdown
# Asset: <name> v<n>
Source file, exports:
Dimensions, triangles, materials, textures:
Renders:
Rig and limits tested:
Checks: <name: result>
Licences:
Assumptions and not verified:
```

## Stop and ask

- No size reference for a real object.
- The licence forbids the use, or the model copies a protected design.
- The budget cannot be met without visibly losing detail.

## Optional skills

- None needed. Missing Blender access: deliver the spec, reference sheet and script, marked untested.
