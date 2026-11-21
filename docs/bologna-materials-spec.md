# Bologna Early Preview material specification

One bounded surface iteration, no roof reconstruction. All colors are illustrative hypotheses, not measured/historical building materials.

Six seeded warm plaster variants range from pale lime/cream to muted ochre and dusty rose. Existing explicit brick/church classifications use subdued brick; palace tags share one identity seed. Existing window masks retain their original positions/counts, with neutral dark warm glazing and restrained contrast. No new architectural detail or opening mesh.

Only **existing non-horizontal roof faces** receive directional antialiased tile courses. Ordinary flat/unknown caps remain pale stone/terrace grey with under2% quiet grain; no diagonal strips, fake ridges, additional shadow geometry or inferred slope. Horizontal plateaus/caps already belonging to an explicit warm architectural roof retain warm color, without directional tile courses. Existing roof furniture is retained, muted in color only. Known roof estimates remain estimates.

Piazza/paving surfaces use warm pale stone and subtle clipped orthogonal joints, 1.6m×0.8m, globally phased in ENU. Roads retain exact widths/lanes/markings, with slightly warmer greys; parks retain boundaries with muted greens. Existing canopy geometry/species selection/matrices/counts remain unchanged; only green tonal/shading treatment replaces neon placeholder colors. Sun and renderer lighting positions remain frozen.

Identity: FNV-1a of existing landmark group, `ctc/<id>` (shared by split pieces), or canonical sorted geometry+height when metadata is absent. No order-dependent random state. Reusable materials: two building shaders (generic/architectural), existing tree shader with opt-in uniform, existing ground texture; **zero new Three.js image textures or per-building texture instances**. One shared 64×32 CPU CanvasPattern supplies the ENU-phased plaza pattern. Shader attributes add appearance metadata only, no position/normal/index changes.

Texture coordinates are ENU metres, stable facade-along metres or actual face normal-derived eave direction; never tile pixels. `fwidth` filters fine mortar/tile patterns; color render remains SS2 and Lanczos3. Ground joints are drawn in ENU before roads/shadows; no joints cross an original surface hole. No displacement, alpha discard, transparent materials, camera change or post-process outline/AO change. The existing override height material remains the final height pass; every candidate height tile must match baseline decoded pixels or the task is blocked.

Activation: explicit `--materials bologna-early` plus Bologna and the dedicated isolated root. Default normal, neutral, Tel Aviv and Stuttgart paths remain available. Deactivate by omitting the profile flag; do not overwrite any existing candidate/baseline files. Human choice at handoff: ACCEPT_FOR_EARLY_PREVIEW / ONE_MORE_POLISH_PASS / REJECT; always PENDING until the operator decides.
