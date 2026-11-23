# BO-008A — tree trunks and credits

**CREDITS: PASS · TREE_TRUNKS: PASS · REGRESSIONS: PASS**  
**HUMAN_VISUAL_ACCEPTANCE: PENDING · READY_FOR_OPERATOR_UMAMI_SETUP: YES**  
**REMOTE_ACTIONS: 0 · DEPLOYMENT: NOT_PERFORMED · COMMIT: NOT_PERFORMED**

The requested owner credit and a bounded Bologna-only trunk fix are implemented and verified locally. R3 remains untouched. No release package, upload, infrastructure change, Umami setup, AI painting, commit or push was performed.

## Evidence and provenance

Read the actual task at `plans/BO-008A-post-launch-tree-trunks-and-credits.md` (`plan/` does not exist), root/web AGENTS, README, ATTRIBUTION, BO-005I handoff, BO-006P1 implementation, saved bundles, manifests, checksums and current renderer/viewer. Remote documentation/services were not used under this task's local-only instruction. No film process was found in the host check; no existing dev server was stopped.

Initial checkout: branch `feature/bo-008A-post-launch-tree-trunks-and-credits`, HEAD `6279ac7b4989b62f7aeb076f7d4aa4b4805a91d0`; only the input plan was untracked. All commands used Node **24.22.3** through `nvm use 24`.

The supplied production baseline is the **local R3 artifact**, not a new live download: `release/bo-early-20261121-p1-68dcf8b97751-r3/`. Its manifest SHA-256 remains **`8e1e0da514e8faa40fe709895f231f9909cc4eeb940625dacfeb7ea9afc2a5a6`**. Its 171 checksum entries pass `sha256sum --check --quiet manifest/sha256sums.txt` and independent verification. All 146 R3 public object hashes map exactly to the preserved P1 export: 140 tile AVIFs, two preview AVIFs and four JSON files.

That export's source is `data/bo-006p1-materials/derived/piazza-maggiore/`: ten color PNGs, height maps, scene/ground and the saved original renderer. Before fixing anything, the saved bundle re-rendered **all ten original color PNG hashes exactly** in Chromium. There is no ambiguity about which procedural pipeline generated the baseline. `data/bo-008a-post-launch/provenance.json` records the complete source chain and pins.

All new diagnostic/render/export/build evidence is under **`data/bo-008a-post-launch/`**, with versioned phase directories. Scene/ground were copied; fetch, scene and ground generators were not invoked. No old directory was cleared or rerendered.

## Root cause and bounded fix

The proposed color issue was real, but incomplete. The preserved renderer's actual instance data shows:

- **346 tree instances**, representing **338 unique source tuples**; overlap between tile bins explains the difference.
- **281 instances** used the non-palm branch, which explicitly assigned the trunk matrix scale `(0,0,0)`. These stems had no renderable volume. Recoloring alone cannot recover them.
- **65 instances** already had nonzero stem matrices. Their brown `instanceColor` was discarded by the shared Bologna fragment branch, which substituted green for both crowns and stems. Three baseline-visible stem controls demonstrate this color defect.

The fix is limited to `bologna-early`:

1. Non-palm stems use the existing unit cylinder, anchored at the existing tree XY and sampled ground. Radius is `clamp(crownRadius * 0.055, 0.10, 0.22)` metres, giving a **0.20–0.44 m diameter**. Height reaches the **unchanged crown center**, overlapping the crown rather than stopping below it. These dimensions are explicit procedural estimates, not municipal trunk measurements.
2. One shared clone of the existing tree material disables the green override for bark, retaining its existing brown instance color. Crowns continue using the original approved green material. Existing nonzero stem matrices remain exact.

The GPU comparisons verify **all 346 crown matrices unchanged**, **all 65 pre-existing stem matrices unchanged**, identical building/portico position/index buffers and exact source scene/ground files. No tree moved; no new species, crown, building, roof, support, landmark or coverage was introduced. The existing renderer's legacy species/shape choices remain unchanged and are not newly claimed as botanical truth.

The default normal renderer still reproduces its old control PNG hash exactly. Full Tel Aviv/Stuttgart city rerenders were not run; the non-Bologna branches retain their old material/matrix behavior, and profile/default regression tests pass.

## Reproducible sample and visual review

Primary proofs: [nine-case native-AVIF comparison](bo-008a-tree-comparison-final.jpg), [4× close diagnostic](bo-008a-tree-close-final.jpg), [same-pose medium/close browser comparison](bo-008a-viewer-comparison-final.jpg), [credits browser screenshot](bo-008a-credits-browser-v5.png), [credits state comparison](bo-008a-credits-states-final.jpg).

The six problem cases and three controls were selected from depth-visible stem evidence. Their projected stem axes do not overlap another stem's sampling interval. Source IDs are joined unambiguously to the frozen municipal report or original OSM snapshot: municipal matches are exact, OSM matches are within **0.038 m**, accounting for original tuple rounding. Scene tuples themselves do not embed these IDs. Full ENU/lat-lon, tile, tuple index, ground/crown pixels, global art pixels and fixed-window coordinates are in `trees-qa-v2.json` and [QA](bo-008a-qa.json).

| Sample | Source ID | Tile; tuple index | Ground pixel in tile |
| --- | --- | --- | --- |
| P1 | Municipal 136384 | (-1,-1); 16 | 748.09, 405.90 |
| P2 | Municipal 136385 | (-1,-1); 30 | 739.10, 396.65 |
| P3 | Municipal 136386 | (-1,-1); 31 | 707.25, 372.64 |
| P4 | Municipal 1562 | (-2,0); 54 | 325.73, 512.52 |
| P5 | Municipal 49813 | (1,0); 3 | 940.15, 362.20 |
| P6 | Municipal 49814 | (1,0); 4 | 895.14, 376.64 |
| C1 | Municipal 33702 | (-1,-1); 24 | 240.80, 517.62 |
| C2 | OSM 6482152909 | (-1,-1); 3 | 797.16, 339.43 |
| C3 | OSM 2130094732 | (-1,-1); 2 | 804.23, 318.75 |

P1–P3 and all controls lie inside the original `(-1,-1)` comparison window; P4–P6 use other already approved source tiles. Original scene-margin points can extend beyond the area bbox; no source point or rendered tile was added. The gallery uses decoded **R3 and candidate native AVIFs**, identical crops, and labelled nearest-neighbor 2×/4× display magnification. Actual browser comparisons also use matching viewport, center and medium/close zoom.

The controls had already visible stems, not necessarily correct bark color; the fix preserves their geometry and makes their bark brown. Existing crown shapes and class-based height estimates remain limitations. In the complete inventory, **141 in-tile instances have no depth-visible stem**; they remain occluded by the existing scene. Other overlap instances can lie outside the tile view. Nothing forces stems over buildings, courtyards or crowns. No recovered case is selected merely because a tree tuple exists.

## Exact footer requirement

The visible text is exactly:

> Based on Isometric World by Dmytro Krasun (MIT). Bologna adaptation and procedural rendering by Jacopo Penazzi.

Actual anchors retain the requested literal destinations, including the query string:

- `https://github.com/krasun/isometricworld?utm_source=chatgpt.com`
- `https://www.jacopopenazzi.it`

The initial Astro HTML and DOM factory share literal text/URL constants. Dynamic initialization retains the initial node and appends it after the existing dataset footer is rebuilt. A class observer moves that **single** node into video credits and back; no duplicate owner sentence is created. New content uses DOM text/anchor creation, not untrusted `innerHTML`. The existing dataset footer text is **exactly equal** to R3 after removing only the new owner node.

Static HTML, pending metadata, loaded viewer, HTTP failure, wrong-region metadata, refresh, video mode, hostile attribution text, desktop keyboard and mobile touch were tested. Both links activate through desktop click, mobile tap and video click; six destination navigations were intercepted locally. Browser normalization adds `/` to the author root URL during navigation, while the HTML attribute remains exactly as requested. No remote site was contacted by these tests.

The new footer links use a darker blue that passes small-text contrast against the worst 85%-white footer background; video links use a contrasting opaque panel. Native focus and semantic anchors remain. No `target="_blank"` is used. Existing OSM, municipal, Copernicus, author and CC BY/CC BY-SA notices remain accessible; the new MIT wording does not relicense their assets. Other cities do not receive this Bologna-release-only credit.

## Render/depth/export QA

The approved tile set, bbox, origin `(44.4938,11.343,h=0)`, heading 315°, pitch 45°, 0.25 m/art-pixel and geoid 39.647 m remain fixed. Ten source tiles were rendered in the new root with SS2/Lanczos3 using installed Chromium **151.0.7922.34** and ANGLE/SwiftShader flags. The two upper composition cells absent from the manifest remain intentional blanks.

| Check | Result |
| --- | --- |
| Source color/height | 10/10 each, correct dimensions, opaque and nonblank |
| Source seams | **13/13 PASS**; `edgeMae <= max(12,3*adjacentInteriorMae)`; maximum 11.479167 |
| Candidate export | **140 tile AVIFs + 2 previews + 4 JSON = 146 files**, 2,768,289 bytes |
| Tile AVIF | 140/140 opaque/decodable, content hashes and signed coordinate indices verified |
| AVIF seams | **66/66 PASS**; `edgeMae <= max(20,3*interiorMae)`; maximum 18.990234 |
| Native AVIF quality | Implemented source-crop RGB MAE <15; same pyramid/index coordinate sets as R3 |
| Tree geometry | 281 former zero-scale instances restored; 346 crowns and 65 old stems retain exact matrices |
| Non-tree geometry/data | Building/portico buffers, scene/ground source hashes, geographic identities unchanged |
| Height changes | **99 decoded pixels across 8 tiles**; 2 tiles identical. **Not byte-identical overall** |
| Color changes | **13,336 native PNG pixels**, supported by visible-stem masks and filtering halo |
| Outside-mask differences | **0**, with a stated 3-art-pixel color / 1-height-pixel halo |
| Default renderer | Accepted normal control PNG hash reproduced |
| Browser | **12/12 checks PASS**, no normal-flow console/page errors or unexpected asset requests |
| Regression tests | **187 PASS**, including **11 new tests**, nine explicit historical exclusions |
| TypeScript/diff | Pipeline/web/new tools PASS; `git diff --check` PASS |

Depth masks render actual candidate stems white and other geometry black with original depth/camera occlusion. Color-mask MSAA matches the default framebuffer, and height masks match the height pass's DoubleSide/no-MSAA behavior. Lanczos/AA support is explicitly covered by the halos; this is not an assertion of exact identity outside mathematical cylinder surfaces without filtering. All measured differences outside those masks are zero. No terrain or building geometry changed; the changed depth samples are caused by the new stems.

Initial mask v1 flagged 13 color-edge pixels because it omitted color MSAA. Its outputs and failure JSON are retained. Matching MSAA in v2 resolves the discrepancy **without increasing either halo or relaxing a seam threshold**. The first browser harness also blocked normalized link/favicons; URL handling was corrected in the fixture, not in the requested hrefs. Failed v2 and passed v3/v5 browser evidence remain. A tighter v4 DNS guard also denied the loopback fixture and stopped before testing; that failed run is retained. Final v5 explicitly exempts the loopback IP and additionally disables non-loopback DNS resolution/proxy/background networking to cover preconnect hints, besides intercepting all public asset/link requests. Temporary HTTP servers are closed; no live preview was deployed.

The first engineering run found one additional historical whole-source test requiring the pre-fix renderer hash. That exact case is excluded in the final run, without changing its test or baseline hashes. Nine exclusions comprise the earlier eight documented consumed-root/whole-code checkpoint tests plus BO-005I's `approved data, old paintings, prior review and unrelated source files remain pinned`. Its failure was specifically the intentionally changed current `render.ts` hash. Current tests independently verify all old data/R3 pins and original archived source bytes. Exact names, reasons, argv, logs and exit codes are in `checks/2026-11-23T11-12-32.179Z/engineering.json`.

## Preservation, files and commands

The initial audit checked all **351 P1 pins**. At handoff **349 original paths remain byte-identical**; the original `renderer.ts` and `render.ts` bytes are preserved at `source-before/<path>` and verified against the initial hashes. This accounts for all 351 pins rather than falsely claiming the edited code is unchanged. **2,998** of 3,002 initial protected files remain unchanged; only the following four intentional source paths differ:

- `pipeline/page/renderer.ts`: profile-only bark material and restoration of zero-scale non-palm stems.
- `pipeline/src/render.ts`: adds only the exact BO-008A isolated root to the existing Bologna output-root allowlist.
- `web/src/components/MapPage.astro`: initial owner credit and scoped accessible styles.
- `web/src/scripts/map.ts`: retains/installs the one shared credit node after dataset initialization.

New production files: `pipeline/src/bologna-tree-trunks.ts`, `web/src/components/BolognaProjectCredit.astro`, `web/src/lib/bologna-project-credit.ts`. No analytics, hosting, stack, DNS, dataset, camera, roof, municipal adapter or other-region configuration was changed.

New untracked tools: `docs/bo-008a-{common,prepare,render-probe,masks,tiles,export-qa,build,browser,trees-qa,check,proof,finalize}.ts` and `docs/bo-008a.test.ts`. New docs are this report, QA/checksum JSON, release handoff, versioned credits screenshots and tree/viewer/credit-state boards. Earlier draft boards and screenshots remain with their original names; review the `-final` boards and `-v5` screenshot linked above. The task plan remains untracked. Ignored generated files stay under the new BO-008A root. Full new file inventories and hashes are in [checksums](bo-008a-checksums.json); no file was staged or committed.

Substantive commands (repository root unless stated):

```sh
source /home/jacopo/.nvm/nvm.sh
nvm use 24
git status --short
git branch --show-current
git rev-parse HEAD
# From R3 directory:
sha256sum --check --quiet manifest/sha256sums.txt
# From repository root:
node --import tsx docs/bo-008a-prepare.ts
node --import tsx docs/bo-008a-render-probe.ts baseline
CHROME_PATH=/home/jacopo/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome CHROME_ARGS='--no-sandbox --disable-dev-shm-usage --use-gl=angle --use-angle=swiftshader' PIPELINE_DATA_ROOT=data/bo-008a-post-launch node --import tsx pipeline/src/render.ts piazza-maggiore --materials bologna-early -j 2
node --import tsx docs/bo-008a-render-probe.ts candidate
PIPELINE_DATA_ROOT=data/bo-008a-post-launch node --import tsx pipeline/src/export.ts piazza-maggiore --local-preview
node --import tsx docs/bo-008a-masks.ts v2
node --import tsx docs/bo-008a-render-probe.ts normal
node --import tsx docs/bo-008a-tiles.ts
node --import tsx docs/bo-008a-export-qa.ts
node --import tsx docs/bo-008a-trees-qa.ts
node --import tsx docs/bo-008a-build.ts v2
node --import tsx docs/bo-008a-browser.ts v5
node --import tsx docs/bo-008a-check.ts
node --import tsx docs/bo-008a-proof.ts
node_modules/.bin/tsc --noEmit -p pipeline
node_modules/.bin/tsc --noEmit -p web
node_modules/.bin/tsc --noEmit --target es2022 --module esnext --moduleResolution bundler --allowImportingTsExtensions --strict --skipLibCheck --types node --lib ES2023,DOM,DOM.Iterable docs/bo-008a-*.ts docs/bo-008a.test.ts
git diff --check
node --import tsx docs/bo-008a-finalize.ts --freeze
node --import tsx docs/bo-008a-finalize.ts
```

Earlier mask/browser/build/sample-layout runs are preserved as v1/v2/v3/v4 artifacts. Evidence writers use exclusive creation. Do not replay into completed output paths or delete them to bypass guards. Rendering used no `--force`. Reproduction needs a separate fresh checkout/output environment with the same frozen inputs; packaging can consume this validated candidate directly without rerendering. Finalizer read-only mode verifies pins without invoking rendering/building/publication.

## Limits and stop

Human visual acceptance is pending. Physical touchscreen hardware and live services were not tested; Chromium touch emulation, local static HTTP, local tile fixtures and intercepted link navigation were tested. Existing large/faceted crowns, legacy shape choices and class-estimated heights remain; this task does not remodel them. No complete upstream city was rerendered. No new geographical or image source was downloaded, so existing attribution/licence obligations remain intact.

The operator can now review this work and manually prepare the existing Umami website. [Release handoff](bo-008a-release-handoff.md) gives exact future inputs and limits. Tile hosting remains the existing VPS hostname, not a new R2 workflow. A later authorized task will prepare one new release combining accepted BO-008A output and operator-provided public Umami values. **Stop here: no live release creation, configuration or deployment.**
