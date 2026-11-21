# BO-006P1 implementation and handoff

**READY_FOR_HUMAN_REVIEW · HUMAN_VISUAL_ACCEPTANCE=PENDING.** One bounded procedural material pass is complete. Engineering gates pass; this does not approve the appearance or a public release. No BO-006P2 roof work, AI painting, paid image/provider call, publishing, deployment or commit was performed.

Review the [aligned original/candidate](bologna-materials-before-after.jpg), [four detail pairs](bologna-materials-detail-crops.jpg), [three-column reference board](bologna-materials-reference-board.jpg), [all 13 source borders](bologna-materials-seams-final.jpg), [overview](bologna-materials-viewer-overview.png), [medium](bologna-materials-viewer-medium.png), [close](bologna-materials-viewer-close.png) and [emulated touch](bologna-materials-viewer-touch.png). The third board column reuses an old AI image, explicitly **unregistered/non-aligned, style reference only**; it is never sampled by the renderer or used for geographic QA.

## Checkout, inputs and preservation

Implemented on `feature/bo-006pq-visual-polish`, HEAD `3f580b2075d3adaa13025a0112a494f1962b7e8a`, with Node **v24.22.3** selected explicitly through `nvm use 24`. The task plan was initially untracked; no tracked file was initially dirty. See the [preflight](bologna-materials-preflight.md) and [material specification](bologna-materials-spec.md).

Exact baseline: `data/bo-003f-landmarks/derived/piazza-maggiore/manifest.json`, SHA-256 **`db35c6235740548041eea730c6d4ae2c965e3d5517785ead3287da2f00421b09`**, 3,349 bytes. Candidate manifest: SHA-256 **`68dcf8b9775174ae2606de4fd9342be0b5859b859902b55f3650cdc9950ffc89`**, 3,422 bytes. Full baseline inventory is in `data/bo-006p1-materials/baseline.json`.

Frozen origin is `(44.4938,11.343,h=0)`, heading 315°, pitch 45°, 0.25 m/art-pixel, 1,024-pixel tiles; geoid undulation remains 39.647 m. Bbox remains `[44.4893,11.337,44.4983,11.349]`. The fixed painter comparison window is `(-1,-1)`, global pixel box `[-896,-896,128,128]`.

Expected tiles: `(-1,-2),(0,-2),(-2,-1),(-1,-1),(0,-1),(1,-1),(-2,0),(-1,0),(0,0),(1,0)`. Upper cells `(-2,-2)` and `(1,-2)` are outside the manifest: intentional composition blanks, not failed render tiles.

All new rendering/export/diagnostics live in **`data/bo-006p1-materials/`**. Preparation copied the accepted scene, ground and manifest without invoking fetch/ground/scene. Before edits, 2,184 historical files were pinned. **2,181 remain byte-identical**, with exactly three deliberate source-code exceptions listed below. Existing BO-001…BO-006P0 data, source imagery, approvals, journals, paintings, proofs, manifests, prior generated bundles and accepted `data/bo-005p-viewer` remain unchanged. No historical checksum inventory was rewritten. The previous painting's `FAILED_NO_RETRY` status remains intact.

The first complete candidate render and its renderer bundle, manifest, QA and log are retained under `data/bo-006p1-materials/iteration-first/`. Inspection found that flat plateaus within already explicit architectural roof families needed to retain their warm family color; the bounded correction also completed semantic plaza/asphalt treatment. Only the new candidate render/height outputs were then rerendered with `--force`. No protected baseline output was overwritten or removed. There was no second open-ended polish cycle.

## Code and activation

The three modified production files are:

- `pipeline/page/renderer.ts`: Bologna-only shared materials, deterministic per-feature appearance attributes, optional crown color/shading uniform and read-only geometry/resource diagnostics. Original geometry construction, tree species selection and instance matrices, portico assembly, sunlight and height override stay intact.
- `pipeline/page/ground.ts`: an optional default-false profile argument, muted semantic fills, world-phased stone joints and plaza pattern, warmer road greys. Surface rings/holes, road paths/widths, crossings and shadow geometry remain intact.
- `pipeline/src/render.ts`: explicit `--materials bologna-early`, allowed only for Bologna in the dedicated isolated data root; isolated bundle; copied source attribution retained in the candidate manifest, with profile/PENDING metadata. Default normal/neutral execution remains available.

Two new production modules are `pipeline/src/bologna-materials.ts` (pure selection/seed/palette) and `pipeline/page/bologna-materials.ts` (shared fragment shaders). No web source, geographic configuration, municipal adapter, landmark identity mapping or architectural mesh generator changed.

The profile is active only with `--materials bologna-early` and `PIPELINE_DATA_ROOT=data/bo-006p1-materials`. Omitting that flag selects the original normal path; `--materials neutral` remains separate. Do not use a fallback command to overwrite the old baseline or completed candidate: the probe demonstrates the normal path in separate control files. Other region dispatch remains unchanged, and opting this profile into another region is rejected.

Appearance uses six modest cream/ochre/rose plaster variants, existing explicit brick/church classifications and warm dark glazing with the original deterministic window masks. Existing actual sloped roof faces receive muted terracotta courses; flat/unknown ordinary caps remain quiet pale stone. Explicit architectural warm roof plateaus keep warm color without directional courses. No ridges, roof planes, clock/portico details, openings, clutter meshes or guessed historical geometry were added.

Seeds are FNV-1a of existing landmark group, otherwise CTC ID, otherwise existing metadata ID or canonical geometry/height identity; split pieces with the same CTC ID share a seed. There is no new random-state dependence on tile/job order. Roof/facade patterns use ENU metres or stable facade-along coordinates; ground joints are globally phased at 1.6 m × 0.8 m. Shader `fwidth`, original SS2 and Lanczos3 provide filtering. Courtyard holes retain even-odd clipping. Existing foliage is shaded green without moving/changing crowns or species metadata.

## Measured QA and resources

Machine-readable results: [QA](bologna-materials-qa.json), [SHA-256 handoff inventory](bologna-materials-checksums.json), `data/bo-006p1-materials/{tile-qa-final,reproducibility,viewer-qa-final,engineering,final-verification}.json`. The QA document's own SHA-256 is `3112640ba4552c482b0289850044ebcfb3c34d18a45ba6cd604e3693db9c975e` (113,432 bytes); its pin is also in the candidate root's `manifest.json`.

| Check | Observed result |
| --- | --- |
| Scene/ground/camera/bbox/tile identities | Exact copied source hashes and manifest fields match baseline |
| Height invariant | **10/10** 256² height PNGs both container-byte-identical and decoded RGBA-identical |
| Expected rendered tiles | **10/10** 1,024² color PNGs and 10/10 height PNGs opaque, nonblank, present; no extra tile coordinates |
| Source seams | **13/13 PASS**, `edgeMae <= max(12,3*adjacentInteriorMae)`; maximum edge MAE 11.479167 RGB units |
| Default control | Representative `(-1,-1)` normal color pixels exactly equal original BO-003F |
| Candidate determinism | `(-1,-1),(0,-1),(-1,-1)` re-render hashes exactly match full-render PNGs; repeated geometry signatures identical |
| Geometry in browser | Normal/candidate vertex/index signatures, instance matrices and counts equal; municipal identities and 17 portico columns preserved |
| Export | **146 region files**, including **140 AVIFs** (70 map + 70 photo), four metadata files and two previews; **10 rendered, 0 painted** |
| AVIF validation | All 140 opaque 512² images valid, expected z2–8 index coordinates exact; all content/index filename hashes verified |
| AVIF native seams | **66/66 PASS**, `edgeMae <= max(20,3*interiorMae)`; native decoded RGB MAE versus source crop below 15 |
| Browser acceptance | **8/8 PASS**: overview/medium/close, pan, wheel zoom, deep-link reload, attribution/static layers, emulated pinch/drag and local-only requests |
| Browser failures | **0** console/page errors, **0** failed required requests, **0** external requests |
| TypeScript | Pipeline, web and strict new QA-tool checks PASS; the old `ImportMeta.env` issue did not reproduce in this checkout |
| Tests | **168 selected tests PASS**, including **11 new material tests**; historical exclusions described below |
| Whitespace | `git diff --check` PASS |

All 13 source-edge strips were inspected alongside the common-frame/detail comparisons and viewer captures. No new border-aligned material phase jump, missing expected panel or courtyard fill was found. Natural facade/road edges explain nonzero adjacent-pixel MAE; these metrics are continuity checks, not a claim of visually perfect materials. The full source border contact sheet is `bologna-materials-seams-final.jpg`; earlier draft sheets remain preserved as `-seams.jpg` and `-seams-credited.jpg`.

Resource accounting: **two** new shared building materials; **six** plaster palette choices; **zero** new Three.js image textures and no external texture assets. One cached **64×32 CPU CanvasPattern**, 8,192 RGBA bytes, supplies plaza paving through the existing ground texture. The representative candidate scene has **four active material instances, three live textures, six shader programs** (normal control: seven programs). Repeated render order shows no growing texture cache. A temporary original architectural material is disposed when replaced by the shared profile. Diagnostics count live resources, not a browser-wide memory allocation benchmark.

Color PNG total is **15,237,210 bytes**, versus **12,635,514** baseline (about +20.6%); height total is **694,451 bytes**, unchanged. Candidate exported region is **2,765,060 bytes**, versus **2,977,763** for the accepted old local viewer (same 146-file shape; compression can shrink despite larger source PNGs).

Rendering used Chromium **151.0.7922.34**, ANGLE/SwiftShader, installed at `/home/jacopo/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome`. Full first/final render log creation-to-last-write spans were approximately **28.327 s / 34.061 s**; export was **25.981 s**. These are observed tee-log filesystem spans, not calibrated function wall-clock timings. The browser probe measured normal **3,246.692 ms**, first candidate **3,306.110 ms** (+1.8%) and repeated candidate **3,416.783 ms** (+5.2%) for the representative tile; compilation/cache effects and this tiny sample prohibit a full-city performance conclusion.

Viewer first fully loaded observation was **1,979.792 ms**. There were **138 response records**, totaling **12,233,575 decoded body bytes**, including dev modules, reloads and mobile context; these are not compressed-wire bytes or a production loading benchmark. All region responses had `x-source: local-cache`.

Seven exact historical positive tests were excluded, without modifying their old test files or inventories. Two require now-consumed native execution/recovery roots: `new manifest and staged references validate; dry-run cannot start Codex`; `new execution validates without changing or reopening prior evidence`. Five old checkpoint tests require historical bytes of the three intentionally edited source files: `canonical preflight revalidates four source images and all old pins without HTTP`; `read-only preflight validates all preservation pins and does not mutate input files`; `preflight runs with Node filesystem writes and child-process execution forbidden`; `even hash-matched approval cannot bypass unverified native tool-call cap`; `all historical source, painting and production artifacts remain pinned`. Their negative safety guards remain selected. The current preservation gate independently checks 2,181 protected files; the new material tests cover the deliberate source changes. Exact selected tests, commands, logs, exclusions and exit codes are in `engineering.json` and `docs/bologna-materials-check.ts`.

Physical touch hardware, full Tel Aviv/Stuttgart visual rerenders and a production Astro build are **NOT_TESTED**. Touch was tested through Chrome CDP emulation. Other-region protection has dispatch tests, unchanged geometry generators and exact normal Bologna control evidence; it is not a claim of a full other-city render. The existing `LOCAL_MAP_ROOT` guard deliberately permits dev only; it was not weakened to run a production build or reach production tile services.

## Local viewer

Running candidate: **http://127.0.0.1:4376/bologna**. The candidate alone displays **Isometric Bologna · Early Preview · Human visual acceptance pending** through its existing local-preview banner. After export, unlabelled metadata was backed up as `world-unlabelled.json`; **only `world.localPreview.areaTitles` changed**. `viewer-label.json` records both hashes; final verification asserts that all other metadata is identical. A future re-export regenerates that field, so the notice step must be repeated before review.

The current task-created Astro daemon PID is **46115**; `data/bo-006p1-materials/viewer-server.json` records it. Stop only this daemon with `kill -TERM 46115` after verifying its identity if reviewing later. Never use a global Astro stop command. `viewer.pid` is the original launcher PID, not the live server. Initial task-created server PID44008 was started from repository root and returned 404; only that verified task server was stopped, then the server was started from `web/`. Its failed `viewer-qa.json` is retained separately from passing `viewer-qa-final.json`. Root `.astro/` files retain that initial launch's metadata and are not current server controls. No existing user server was stopped.

Start command, if the current server has been stopped (run from repository root):

```sh
source /home/jacopo/.nvm/nvm.sh
nvm use 24
cd web
LOCAL_MAP_ROOT=data/bo-006p1-materials/web node ../node_modules/astro/bin/astro.mjs dev --host 127.0.0.1 --port 4376
```

The installed Astro CLI may daemonize and return the actual server PID. Preserve that returned PID rather than assuming the shell launcher's PID. No viewer/web source change or production fallback is required.

## Executed commands and reproduction

From repository root, the substantive commands below were executed with Node24. Shell log capture and process-start bookkeeping are retained in the isolated root. Preparation and evidence writers are single-use/exclusive; **do not replay them into this completed root**. Reproduction requires a separate checkout/output environment retaining the frozen input data; never erase the old root to defeat guards. The render CLI's `--force` is not generally preservation-safe: it was used only for this task's isolated outputs after retaining the first render.

```sh
git status --short
git branch --show-current
git rev-parse HEAD
source /home/jacopo/.nvm/nvm.sh
nvm use 24
node --version
node --import tsx docs/bologna-materials-prepare.ts

# Both full candidate runs used this source/backend/root; the correction used --force.
CHROME_PATH=/home/jacopo/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome CHROME_ARGS="--no-sandbox --use-gl=angle --use-angle=swiftshader --disable-dev-shm-usage" PIPELINE_DATA_ROOT=data/bo-006p1-materials node --import tsx pipeline/src/render.ts piazza-maggiore --materials bologna-early -j 2
CHROME_PATH=/home/jacopo/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome CHROME_ARGS="--no-sandbox --use-gl=angle --use-angle=swiftshader --disable-dev-shm-usage" PIPELINE_DATA_ROOT=data/bo-006p1-materials node --import tsx pipeline/src/render.ts piazza-maggiore --materials bologna-early -j 2 --force

node --import tsx docs/bologna-materials-tiles.ts
node --import tsx docs/bologna-materials-probe.ts
node --import tsx docs/bologna-materials-visuals.ts
PIPELINE_DATA_ROOT=data/bo-006p1-materials node --import tsx pipeline/src/export.ts piazza-maggiore --local-preview
# Apply only the candidate Early Preview notice, preserving unlabelled world.json.
# Start the viewer from web/ as above, then:
node --import tsx docs/bologna-materials-viewer.ts
node --import tsx docs/bologna-materials-check.ts
node --import tsx docs/bologna-materials-seams.ts
node_modules/.bin/tsc --noEmit -p pipeline
node_modules/.bin/tsc --noEmit -p web
node_modules/.bin/tsc --noEmit --target es2022 --module esnext --moduleResolution bundler --allowImportingTsExtensions --strict --skipLibCheck --types node --lib ES2023,DOM,DOM.Iterable docs/bologna-materials-*.ts docs/bologna-materials.test.ts
git diff --check
node --import tsx docs/bologna-materials-finalize.ts --freeze
node --import tsx docs/bologna-materials-finalize.ts
```

`check.ts` executes the full explicit 13-file regression/material test command and all three TypeScript checks; see its checked-in source and recorded argv in `engineering.json` rather than a lossy abbreviated test command. The final strict tool check additionally covers `seams.ts`/`finalize.ts`, added after that check runner. `--freeze` writes the handoff checksum inventory once; subsequent no-argument finalizer calls perform only read-only hash validation and do not render/export/paint. The checksum file does not hash itself; all its entries are SHA-256 plus byte length.

For a fresh export only, the exact reproducible notice operation is equivalent to:

```js
// From repo root, Node ESM. Refuses to replace an existing backup or label journal.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = 'data/bo-006p1-materials';
const path = root + '/web/regions/bologna/data/world.json';
if (existsSync(root + '/world-unlabelled.json') || existsSync(root + '/viewer-label.json')) throw Error('ALREADY_LABELLED');
const before = readFileSync(path), world = JSON.parse(before.toString());
if (!world.localPreview) throw Error('LOCAL_PREVIEW_REQUIRED');
writeFileSync(root + '/world-unlabelled.json', before, { flag: 'wx' });
world.localPreview.areaTitles = ['Isometric Bologna · Early Preview · Human visual acceptance pending'];
const after = JSON.stringify(world, null, 2) + '\n';
const sha = b => createHash('sha256').update(b).digest('hex');
writeFileSync(path, after);
writeFileSync(root + '/viewer-label.json', JSON.stringify({ beforeSha256: sha(before), afterSha256: sha(after), onlyFieldChanged: 'localPreview.areaTitles', sourceViewerCodeChanged: false }, null, 2) + '\n', { flag: 'wx' });
```

The notice is not part of source geometry or content-addressed AVIF indices. Existing source licence notices and all source/asset IDs remain inherited from the copied manifest and normal local exporter.

## File inventory and licences

Modified tracked files: exactly the three production files listed above. No staging or commit.

New/untracked production files: `pipeline/page/bologna-materials.ts`, `pipeline/src/bologna-materials.ts`.

New/untracked documentation/tool/evidence files, all under `docs/`:

```text
bologna-materials-preflight.md          bologna-materials-spec.md
bologna-materials-implementation.md     bologna-materials-qa.json
bologna-materials-checksums.json        bologna-materials-before-after.jpg
bologna-materials-detail-crops.jpg      bologna-materials-reference-board.jpg
bologna-materials-viewer-overview.png   bologna-materials-viewer-medium.png
bologna-materials-viewer-close.png      bologna-materials-viewer-touch.png
bologna-materials-seams-final.jpg       bologna-materials-seams-credited.jpg
bologna-materials-seams.jpg             bologna-materials-seams.ts
bologna-materials-common.ts             bologna-materials-prepare.ts
bologna-materials-probe.ts              bologna-materials-tiles.ts
bologna-materials-visuals.ts            bologna-materials-viewer.ts
bologna-materials-check.ts              bologna-materials-finalize.ts
bologna-materials.test.ts
```

Also untracked: the pre-existing task input `plans/BO-006P1-procedural-visual-polish.md` and three task-generated initial-launch files `.astro/{dev.json,settings.json,types.d.ts}`, retained rather than cleaned. New ignored generated files are confined to `data/bo-006p1-materials/`: copied ground/scene, both full render iterations, height PNGs, manifest, browser bundles, controls, common-frame inputs, cropped/seam diagnostic PNGs, full local AVIF viewer build, QA/check/log JSON, metadata backups, label and server journals. The checksum manifest enumerates every generated file in that root, every new `bologna-materials` document/tool/artifact, the five production source files, task plan and root `.astro` files. Preservation inventory separately enumerates the old protected paths. No previous raw/derived/local viewer file was removed.

No new geographical dataset, satellite image, material pack or downloaded texture is used. All new patterns are generated deterministically in code. Existing source obligations remain: **© OpenStreetMap contributors (ODbL)**; Comune di Bologna SIT/CTC and Settore Ambiente e Verde/tree inventory, **CC BY 4.0**, modifications acknowledged; existing BO-003F appearance references **Zairon / Congolandia.g / Raffacossa, CC BY-SA 4.0** and project style **Dmytro Krasun, CC BY 4.0**. The complete Copernicus notice remains:

> © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved

Proof footers and the viewer keep source credits; the AI reference column is labelled Painted with AI. Earlier P0 orthophoto observations remain non-metric broad-category evidence only: no orthophoto is embedded as a texture. Source/licence and attribution rules in `ATTRIBUTION.md`, region credits and the linked footer remain intact.

## Deferred visual imperfections and decision

1. Original facade window masks still produce generic repetitive bands/grids on some masses. Warmer shading reduces the blue/glass effect but does not redesign facades.
2. Close-up surface detail is deliberately restrained; broad flat/unknown caps stay pale, and the current geometry does not become a reconstructed terracotta-roof city.
3. Crowns remain visibly faceted at close zoom because mesh geometry and source dimensions are frozen.

A separately approved small material pass could address contrast/pattern density after human review. It is not required by a failed engineering gate and has not been started. Geometric roof/crown remodeling belongs to another task. Operator choice remains **ACCEPT_FOR_EARLY_PREVIEW / ONE_MORE_POLISH_PASS / REJECT**, with **HUMAN_VISUAL_ACCEPTANCE=PENDING**. BO-005I, public QA and any deployment remain future work after explicit human acceptance; this local engineering pass makes no production-readiness claim.
