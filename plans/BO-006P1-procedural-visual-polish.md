# BO-006P1 — Bologna Procedural Materials & Textures (Early Preview)

**Project:** `jack982/isometricworld` · **Operator:** Codex CLI · **Runtime:** Node.js 24 · **Reasoning:** High  
**Status:** Implementation task, **one bounded visual iteration** followed by human acceptance.  
**Target:** the existing Piazza Maggiore Bologna patch, including the validated `(-1,-1)` reference window.  
**Priority:** presentable, navigable **Isometric Bologna · Early Preview**, not historically exact roof reconstruction.  
**Next planned milestone:** BO-005I (VPS/R2/Umami public infrastructure), then public QA and soft launch.

## 0. Mission and success definition

Upgrade the **procedural, non-AI** visual quality of the existing Bologna scene so that it is pleasant enough for a limited, clearly labelled public Early Preview. Improve **surface appearance only**: roof/facade/paving/road materials, controlled variation, vegetation shading and restrained lighting. Keep the accepted municipal geometry, scene data and viewer behaviour intact.

Use the original procedural render as the geometric reference, BO-006P0's 2023 orthophoto observations as **non-metric evidence** of broad roof categories, and BO-004S-D's painted image as a **palette/style inspiration only**. The AI image is **not registered** and must **never** serve as a geographic or architectural control.

**Completion means:** working code + repeatable local rendering + side-by-side visual evidence + objective regression tests + a human-review-ready result. **Codex must not self-approve the final aesthetic or publish it.**

### Explicit scope and timebox

- **One complete implementation and visual iteration** over the existing finite Bologna patch. No whole-city work. Correct blocking defects within that iteration; if the desired look is not reached, document a **small, ranked list** for at most one later, separately approved polish iteration.
- Focus on a restrained material language: warm plaster, brick/terracotta, modest masonry and tile textures, stone piazza, restrained roads, vegetation. No cinematic relighting or photorealism requirement.
- Reuse the existing renderer, architectural meshes and Three.js utilities. Add a narrow Bologna-specific opt-in material profile rather than a general-purpose theming framework.
- **Do not execute BO-006P2** (roof geometry); metric ridge reconstruction, additional landmark modeling, inferred clock or portico details, facade redesign, and new volumes are deferred.
- No new AI painting, no Images API, no `codex exec` image generation, no paid provider calls, no R2/Cloudflare/Hetzner operations, no deploy, no automatic commit.

## 1. Inputs Codex must inspect (Gate 0)

Read the real **local checkout** first. Its branches may have advanced beyond the public GitHub `main`. Do not assume an exact filename exists: follow imports and current npm scripts.

1. `AGENTS.md`, `README.md`, `ATTRIBUTION.md`, package manifests and scripts.
2. `docs/bologna-roof-benchmark.md`, `docs/bologna-roof-source-audit.md`; inspect `docs/bologna-roof-sample.json` / QA if present. Specific source lessons: CTC 17870 may have a pitched roof, 59679 appears terrace-like, 53153 is unknown, 19327 may be pitched. **These are not permissions to remodel.**
3. `docs/bologna-paint-offline-report.md` and comparison (appearance only); current BO-003F geometry/audit, BO-002 municipal adapter QA, BO-005P local viewer and export QA.
4. Existing renderer/material/shader creation, including `pipeline/page/renderer.ts`, custom architectural rendering if present (`pipeline/page/architecture.ts`, `neutral.ts`), scene/tuple serialization, vegetation and ground, height/color passes, tile manifest and camera. Find where materials are chosen and where world-space coordinates are available. Reuse rather than clone rendering logic.
5. Inspect the actual available baseline and **select its exact manifest**; candidate roots include `data/bo-003f-*`, `data/bo-005p-*` and their preserved successor, but **verify in repo**. Identify the frozen geographic region, `(-1,-1)` input, tile coords, expected color/height tiles, exported AVIF pyramid and local viewer route.
6. Record `node --version`, current branch/HEAD, `git status --short`, source snapshots/checksums and currently running processes. Select Node 24 explicitly (`nvm use 24`) and verify. Do not change branches when working-tree changes make this unsafe.

**Output:** `docs/bologna-materials-preflight.md` with exact inspected paths, active render source, selected baseline hash inventory, code extension points, expected render commands and source/licence constraints. Document existing dirty files without resetting, staging, deleting or modifying them.

### Protection and isolation contract

- Preserve *all* previous BO-001…BO-006P0 raw/derived datasets, painting runs, QA, approvals, frozen tile manifests, user files and prior local viewer builds. No broad `rm`, `clean`, `reset`, `git checkout --`, or in-place rerender of protected directories.
- Use a fresh **nonexistent** output root such as `data/bo-006p1-materials/` for newly rendered scenes, exported assets and diagnostics; keep original data roots untouched. If a standard script deletes an output subdirectory, run it **only** inside a newly created and dedicated root after confirming its semantics.
- Snapshot baseline paths/checksums before processing and verify them afterward. Report additions and modifications separately; no fictitious "all files unchanged" claim when source changes are intentional.
- Keep the source geometry and existing geographic credit obligations. Treat externally sourced textures only with source-specific licensing and attribution; prefer deterministic generated patterns (no third-party image downloads for production).
- Retain an opt-in switch or isolated renderer profile so other cities, prior Bologna baseline and upstream renderer defaults are unaltered.

## 2. Material design contract (Gate A)

Create a small, documented **Bologna Early Preview** material specification in `docs/bologna-materials-spec.md`. The palette below is an *initial illustrative hypothesis*, **not measured building colors**. Tune only after observing a real test render:

| Material / context | Suggested direction | Important constraint |
| --- | --- | --- |
| Confirmed existing pitched roof faces | muted terracotta / weathered brick; subtle tile rhythm; varied individual buildings | **Do not add ridges, eave uplift, roof slope or new roof planes** |
| Source-flat or unknown roof caps | pale lime/stone/terrace grey, restrained occasional warm caps | **Do not imply a pitched roof with diagonal stripes, cast shadows or decorative fake gables** |
| Warm plaster facade | cream / ochre / subdued yellow; softened openings | do not add balconies, new windows or historic ornamentation as geometry |
| Brick facade / landmark mass | warm reddish masonry with subtle mortar and scale-appropriate noise | do not replace geometry, identities or measured source heights |
| Piazza / courtyard paving | warm pale stone, very subtle aligned paving joints | preserve all original walkable surfaces and courtyard gaps |
| Roads / sidewalks | coherent grey/asphalt/stone contrast and readable junctions | preserve lanes, road outlines, crossings and map hierarchy |
| Existing trees | more organic but correctly located green deciduous crowns; avoid neon accents | no palms, new trees, moved crowns or changes to counts/positions |
| Existing portico | preserve visible clearance and existing supports; controlled material shading | no guessed arches, blocked passage or new columns |

Visual rules:

- Avoid generic modern blue/glass facades, over-saturated orange, excessive high-frequency noise, cartoon outlines, random rooftop clutter, uniform red roofs and identical yellow on every building.
- Variation should be **seeded deterministically by immutable CTC/source ID** where available and by stable geometry identity otherwise. No `Math.random()` per render/tile/window; no order-dependent PRNG drift.
- Anchor procedural hatching/textures in consistent **world/ENU or stable object-local UV** coordinates rather than individual tile pixels, to avoid repeating or shifting patterns at tile borders. Document transforms and offsets.
- Keep patterns appropriately scaled at the actual art resolution (0.25 m/art-pixel). Avoid aliasing at low zoom; use deterministic filtering/antialiasing/mipmaps if supported.
- Handle courtyard holes, ring winding, side walls, eave planes and face orientation correctly. Texture must not paint over a void or create false parallax.
- Materials **must not encode historic certainty** absent from BO-006P0. A color/texture is a stylistic choice; record that distinction.

### Suggested implementation approach

Inspect current Three.js/renderer setup and pick the **smallest** workable approach, e.g. shared material factory + deterministic procedural texture canvases or small generated DataTextures with repeat/mipmap handling; simple shader extensions only if needed. Do not introduce a complex asset pipeline, enormous per-building unique textures or external material packs.

Build a compact `bologna` profile (filename chosen to match existing conventions) with:

1. Material family identification from **existing explicit scene classifications** and known architectural tags; no guesses from nearest-neighbour OSM names or uncertain CTC categories.
2. Stable seed and palettes with modest per-feature variation.
3. Reusable texture instances / caching and controlled memory use. Create once per material variant rather than one canvas/texture for each building.
4. Visual profile activation **only** for the Bologna candidate run. Prior renderer path remains the default.
5. A clear reversible change and preservation mechanism; no source geometry mutation to influence appearance.

**Mandatory separation:** material/texture changes affect the **color pass only**. If lighting influences the height pass, refactor so the height pass is isolated and exactly equivalent to the baseline. Geometry, IDs, footprints, roof shapes, court holes, eaves, ENU, camera and height encoding must remain unchanged.

## 3. Surface work packages (Gate B)

Implement in this order, stopping at a functional cohesive result rather than expanding indefinitely:

### B1. Roof materials

- Distinguish pitched roofs **already present** from flat/unknown existing caps using available geometry/metadata; if classification unavailable, leave safe defaults rather than inventing roof form.
- Add modest terracotta tile rhythm on actual pitched faces, with coherent direction and scale. Do not project slopes onto flat caps.
- Flat terrace treatment: quiet stone/grey/cream variation, optional low-contrast texture only. No false cast roof shadows or new skylights.
- Preserve San Petronio and Palazzo d'Accursio procedural roof estimates as geometry; materials are allowed to make them more legible but not more historically "certain".

### B2. Facade materials

- Set warm, muted facade families and restrained deterministic per-building variation; avoid one color per CTC part if adjacent parts belong to one visual building group unless grouping is already supported by stable IDs.
- Improve facade shading and windows **within the existing wall planes**. If the current renderer emits procedural windows, keep their count/placement deterministic and ensure new styling does not introduce inappropriate modern glass grids on key historic masses. No new openings in the geometry in this sprint.
- Keep brick/plaster transitions subtle and maintain legibility at different zoom levels.

### B3. Streets, paving, courtyards, porticoes

- Improve piazza/pedestrian stone and sidewalk-road contrast; subtle joints aligned to stable coordinates, not per-tile UV resets.
- Confirm road surfaces, zebra crossings, parks and courtyard floors remain visible and unaltered geometrically.
- Portico pilot: surface shading only; visually retain the 17 already modeled columns and existing passage. Do not add arches/supports/roof masses.

### B4. Vegetation and atmosphere

- Reduce artificial plastic/neon crowns with soft tonal and shading variation **on existing crown meshes** only; do not adjust species, canopy radius/height, counts or positions.
- Keep frozen sun/camera/terrain unless a strictly render-only lighting adjustment is safe. If lighting changes, use one modest global tweak and report before/after; no dramatic dark AO, contact shadow halos, fog, or color shifts that reduce map readability.
- No traffic, buses, birds, pedestrians, labels, interactivity changes, live data, Umami or transit in this sprint.

## 4. Rendering, QA and comparisons (Gate C)

1. **Use the exact existing camera, origin, pitch, heading, pixels-per-metre and tile set.** Render the full existing Piazza Maggiore patch, including the `(-1,-1)` diagnostic window. Confirm expected rendered-tile manifest entries before processing. The two blank upper-corner composition cells are outside the manifest, not tile failures.
2. Force/use the known-working software WebGL (SwiftShader) path where necessary; record renderer/Chromium version. Fail if the required render outputs are missing or transparent.
3. Produce an isolated new color render and a **separate new height pass** for objective comparison; preserve original baseline artifacts and all previous exported AVIF.
4. Compare height images decoded pixel-by-pixel with the selected baseline. Target **byte-identical pixel arrays and dimensions** for every corresponding height tile (if container encoding differs, compare decoded RGBA values). Any geometry/height discrepancy is **blocking**. Do not explain it away with a visual judgement.
5. Verify per-tile counts and alpha: all manifest-required color and height tiles present, valid opaque PNGs, no black/blank panels, no out-of-manifest registration, no unintended file changes.
6. Review **all actual shared tile edges** for geometry/color discontinuities, including new procedural texture phase, UV seams, anti-aliasing and unexpected light/shadow jumps. Run existing QA and report thresholds as actually implemented; failing a threshold is a blocker or documented non-acceptance, not an automatic override.
7. Run original vs candidate visual comparison on a **common identical frame**, not loosely aligned screenshot crops. Include a side-by-side and at least two useful detail crops: San Petronio / nearby roofs, Palazzo d'Accursio / courtyard, optionally portico/piazza.
8. Include a **three-column reference board**: original procedural, **candidate procedural**, and prior AI painting **clearly labelled unregistered/non-pixel-aligned style reference**. Do not directly pixel-diff the old AI image as a geographic control.
9. Re-export **local-only candidate tiles** if necessary for viewer preview using a fresh root; never update the user's accepted BO-005P viewer default or public assets. Verify export metadata and any AVIF path mapping. Test pan/zoom/touch/deep link/attribution/console in local viewer at overview, medium and close zoom.
10. Record reproducible render and export timings, tile sizes, browser loading/performance observations and candidate-vs-baseline overhead. No invented performance numbers; if a browser/device test is unavailable, mark it `NOT_TESTED`.

### Objective acceptance gates

| Gate | PASS condition | Result if not met |
| --- | --- | --- |
| Reproducibility | Same source state + fixed seed => stable representative color tile hashes across repeated candidate rerender (where deterministic environment supports it) | `FAIL` or scoped deterministic exception with evidence |
| Geometry | Exact baseline source IDs, footprints, camera, holes/eaves and pixel-equivalent height tiles; no reprojected/registered AI pixels | `BLOCKED` |
| Manifest/tiles | Every expected tile passes size, opacity and nonblank checks; no missing manifest entries | `BLOCKED` |
| Seam continuity | No new visible texture/material jumps or gaps across every known shared border | `FAIL` |
| Local viewer | Functional overview/medium/close, pan/zoom/touch/deep links, correct credits and no new console errors | `FAIL`/`NOT_TESTED` |
| Regression | Pipeline and web typechecks, relevant unit/integration tests, `git diff --check`; other-city rendering path untouched or verified equivalent | `FAIL` |
| Human visual | Operator chooses `ACCEPT_FOR_EARLY_PREVIEW / ONE_MORE_POLISH_PASS / REJECT` after seeing side-by-side | **Always `PENDING` at handoff** |

**Qualitative intent (not a fake numeric metric):** recognizably warmer historic Bologna color/materials, better legibility than BO-003F, fewer visually generic modern facades, coherent texture scale and pavement, not necessarily painter-level detail.

## 5. Output artifacts (Gate D)

Create the following under `docs/` (exact suffixes may follow local conventions, but report paths must be explicit):

```text
docs/bologna-materials-preflight.md
docs/bologna-materials-spec.md
docs/bologna-materials-implementation.md
docs/bologna-materials-qa.json
docs/bologna-materials-checksums.json
docs/bologna-materials-before-after.jpg
docs/bologna-materials-detail-crops.jpg
docs/bologna-materials-reference-board.jpg
docs/bologna-materials-viewer-overview.png
docs/bologna-materials-viewer-close.png
```

Implementation report must include:

- Code changes and how the Bologna appearance profile is activated/deactivated (including fallback to baseline).
- Exact commands used, relevant Git HEAD/branch, Node version, chromium backend, input and output roots.
- Counts of material families/instances, any added assets, resource sizes, texture caching, rendering/export timing and real viewer observations.
- QA results **as measured**, blocked/unknown checks, image comparison notes, attribution and file hashes.
- A full inventory of changed, new, untracked files and preserved source roots. Do not claim the project is production-ready based solely on QA success.
- A short, ranked list of **at most three** deferred visual imperfections. Do not automatically start a second iteration.
- Explicit decision `READY_FOR_HUMAN_REVIEW` only if engineering gates pass; `HUMAN_VISUAL_ACCEPTANCE=PENDING` always.

If a screenshot or asset cannot be produced, report why and retain all successful outputs; no empty placeholder treated as proof. Ensure source imagery/credit labels are visible where required. Do **not** embed unlicensed imagery as the procedural texture source; the earlier ortho is benchmark-only.

### Tests

Implement narrow tests for at least:

1. Bologna profile opt-in vs unchanged non-Bologna defaults.
2. Same source ID / geometry => deterministic palette and texture choice regardless of tile/job ordering.
3. Flat/unknown roof treatment never generates a new roof plane (assert no extra vertices/meshes or geometry diff).
4. World-space texture consistency across tile boundaries for repeat/sample coordinates.
5. Height pass invariant under candidate materials (decode and compare complete candidate vs baseline tiles).
6. Material cache boundedness and resource re-use, plus no uncontrolled external image/network loading.
7. Correct attribution and preserved 17-column portico/municipal tree identities and geometry.
8. Read-only preservation check for all chosen baseline root files.

Run all relevant previous Bologna regression tests, TypeScript pipeline and web, standard repo checks/build if feasible, plus `git diff --check`. Some earlier one-shot tests require unused output roots: do not delete consumed roots to make such tests pass; document these exemptions and still run negative-guard tests.

## 6. Stop conditions / out of scope (Gate E)

**Stop immediately and report** if:

- Any existing baseline/source file is overwritten or a protected hash differs unexpectedly;
- The renderer's height pass or geometry changes because of materials;
- A material requires guessed roof geometry, new structural details or expansion of source-ID mappings;
- The local viewer only works with a production R2 URL or unexpectedly triggers external production APIs;
- Unapproved paid image generation or publication would be required.

Do **not**:

- attempt BO-006P2 roofs/DSM/LiDAR, resolve historical clock identity or add building features;
- regenerate previously failed AI images or register them into the viewer;
- start traffic/animated layer, TPER API, R2 configuration, VPS/Traefik deployment or Umami instrumentation;
- publish a public preview, mutate the upstream project's city defaults, commit or push automatically;
- run an open-ended visual refinement cycle.

**Expected final response from Codex:**

1. Concise status (`READY_FOR_HUMAN_REVIEW`, `ENGINEERING_BLOCKED`, or `PARTIAL`).
2. Material changes actually implemented, existing source/height invariants and exact QA results.
3. Clickable local viewer URL/start-stop instructions if available.
4. Links to before/after, detail crops, 3-way reference board, screenshots, report, QA, checksum manifest.
5. Top three outstanding issues, whether one more small polish pass is warranted, and confirmation of zero paid generation / zero deployment / no auto-commit.

## 7. Release handoff (for planning only, not execution)

If human accepts the result, close BO-006P1 and move **directly** to BO-005I. That later infrastructure task covers public AVIF tile publishing to versioned Cloudflare R2 prefixes, private source snapshots in a separate restricted R2 bucket, Astro/OpenSeadragon on Hetzner VPS behind HTTPS, credits, smoke tests, Umami analytics and rollback. Dynamic traffic, TPER live layer, deeper monument and roof fidelity can follow the Early Preview. **No requirement that all Bologna or the city inside the viali be complete for launch.**

---

**Codex execution instruction:** "Implement BO-006P1 Gate 0 through Gate D autonomously in this checkout, with a single bounded visual pass; run engineering checks, produce the visual comparisons and stop before committing, public deployment, AI painting or BO-006P2. Do not claim human acceptance. If a genuine blocker appears, preserve outputs and report a scoped PARTIAL rather than asking for broad rewrites."
