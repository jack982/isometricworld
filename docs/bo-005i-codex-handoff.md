# BO-005I v2 local handoff

**READY_FOR_OPERATOR_MANUAL_DEPLOYMENT.** Gate 0, A, B offline and C are complete. This is a verified local preparation package, not a deployed or publicly tested service. All Cloudflare/DNS/R2/VPS/Portainer/Traefik/Umami actions remain with the operator, even after authorization. No upload, login, SSH, token/bucket creation, remote mutation, deployment, painting or commit occurred.

The operator's `ACCEPT_FOR_EARLY_PREVIEW` decision is recorded by the supplied v2 task. Historical BO-006P1 review/PENDING metadata and BO-004S painting decisions were deliberately not rewritten. No render, scene, ground, geography or visual model was regenerated.

## Final package and review

Use **`release/bo-early-20261121-p1-68dcf8b97751-r3/`** only. Earlier local packages without suffix, `-r1` and `-r2` are retained engineering drafts, not the deployment handoff. None was uploaded. The final ID is proposed locally; the operator must confirm its remote prefix is unused, or choose another ID and build a fresh package. No globally unique prefix or DNS availability is claimed.

Key artifacts:

- [Final release manifest](../release/bo-early-20261121-p1-68dcf8b97751-r3/manifest/release.json), SHA-256 **`8e1e0da514e8faa40fe709895f231f9909cc4eeb940625dacfeb7ea9afc2a5a6`**.
- [Local QA](bo-005i-qa.json), [handoff SHA-256 inventory](bo-005i-checksums.json), [initial inventory](bo-005i-local-inventory.md).
- [Approved-preview/static-build comparison](bo-005i-production-final-comparison.jpg).
- [Final overview](bo-005i-bo-early-20261121-p1-68dcf8b97751-r3-final-overview.png), [medium](bo-005i-bo-early-20261121-p1-68dcf8b97751-r3-final-medium.png), [close](bo-005i-bo-early-20261121-p1-68dcf8b97751-r3-final-close.png), [touch emulation](bo-005i-bo-early-20261121-p1-68dcf8b97751-r3-final-touch.png).
- [Operator infrastructure runbook](BO-005I-v2-manual-infrastructure-runbook.md), [private-values template](bo-005i-operator-values.template.md).
- Package `operations/`: standalone/Swarm Portainer templates, Nginx config, CORS template, public build env example, full infrastructure manual, deploy/rollback manuals. Package `manifest/r2-upload-plan.md`: exact manual commands for every object, listing, metadata checks and three HTTPS download/hash checks.

Final package has **172 files**, of which **171** are verified by `manifest/sha256sums.txt` (the checksum file excludes itself). Verify from the package root with `sha256sum --check manifest/sha256sums.txt`. `manifest/frontend-sha256sums.txt` separately verifies dist-relative files on the VPS.

## Exact asset and URL mapping

Approved source is `data/bo-006p1-materials/web/regions/bologna/`, unchanged. Public upload root is only `release/<id>/r2-public/`; frontend, operations, logs, QA and manifests are not public R2 objects.

| Category | Files | Notes |
| --- | ---: | --- |
| Map tile AVIF | 70 | Native z8: 40; z2–7 combined: 30 |
| Photo/raw-procedural tile AVIF | 70 | Same sparse pyramid; no AI painted tile |
| AVIF previews | 2 | Landscape 768×614; portrait 480×1056 |
| JSON | 4 | world, two hashed tile indices, hashed borders |
| **Public total** | **146** | **2,765,060 bytes**, 142 total AVIFs |
| Static frontend | 14 | **403,505 bytes**, separate from R2 |

All 146 public files are byte-identical to the approved export. There are **140 tile** AVIFs, not 140 files in the entire release. No PBF, full CTC, raw DEM, GeoJSON source, AI raw/diagnostic image, `.env`, secret, log or administrative file is included in `r2-public/`.

Mapping, with final ID `bo-early-20261121-p1-68dcf8b97751-r3`:

```text
approved source: data/bo-006p1-materials/web/regions/bologna/<suffix>
package:        release/<id>/r2-public/releases/<id>/regions/bologna/<suffix>
S3 key:         releases/<id>/regions/bologna/<suffix>
HTTPS:          https://tiles.bolognaisometrica.jacopopenazzi.it/releases/<id>/regions/bologna/<suffix>
```

Actual metadata files are `data/world.json`, `data/tiles-map.248896e2d2.json`, `data/tiles-photo.248896e2d2.json`, `data/borders.97d170e155.json`. Tiles are `tiles/<map|photo>/<z>/<signed-x>/<signed-y>.avif?v=<index-hash>`. Preview files are `preview/bologna-land.77029a1b8e.avif` and `preview/bologna-port.8297b91b5a.avif`. The query identifies existing content; the release prefix supplies immutability without changing coordinates or index hashes. Every object has source path, key, expected URL, bytes, SHA-256, MIME and cache in `release.json`.

AVIF MIME is `image/avif`; JSON is `application/json`. Both use `public,max-age=31536000,immutable` because every URL includes the release ID. There is no mutable alias/pointer. Subsequent changes require a new prefix; do not overwrite an existing version's world.json. No R2 API/domain/prefix was queried to establish availability.

## Production configuration and scope

Astro is **static**, with no SSR adapter/runtime. A genuine `astro build` generated `/`, `/bologna/index.html` and `404.html`. Dedicated output is `release/<id>/frontend/dist/`, chosen instead of overwriting the protected existing `web/dist/`. It is not `astro dev`, an SSR mock or a disabled-local-guard build.

Public build variables, documented in `operations/bologna/public-build.env.example`:

```text
PUBLIC_BOLOGNA_TILES_ORIGIN=https://tiles.bolognaisometrica.jacopopenazzi.it
PUBLIC_BOLOGNA_RELEASE_ID=bo-early-20261121-p1-68dcf8b97751-r3
PUBLIC_UMAMI_SCRIPT_URL=
PUBLIC_UMAMI_WEBSITE_ID=
```

The package builder privately supplies `BOLOGNA_BUILD_WORLD` as an absolute path to the pinned approved world.json. It is never injected into browser code. `LOCAL_MAP_ROOT` is not used; combining it with the production profile is rejected. The build uses an explicit minimal environment, skips the legacy root `.env` loader and reads no R2/Umami credentials. The proposed production site is fixed to **https://bolognaisometrica.jacopopenazzi.it**. Tile origin must be HTTPS without userinfo, query, fragment or path; origin/release ID must be supplied together. Missing/wrong-region metadata is an error, never a silent default-region fallback.

The Bologna edition generates only Bologna city pages and uses the pinned local metadata input instead of fetching production at build time. Unconfigured multi-city mode retains its original origin/city dispatch, local-map guard and paths. No `places.ts`, camera, renderer, adapter or other-region dataset changed. Full other-region production builds and visual rerenders were not run; dispatch/config/local-export regressions and pipeline/web typechecks passed.

`/` explicitly redirects/links to `/bologna/`. Nginx redirects `/` and `/bologna` with query preservation; frontend root redirect also preserves query/hash. The visible label is **Early Preview · Piazza Maggiore e dintorni**, with partial coverage and simplified/missing monument information. Sparse `tileExists` logic avoids requesting absent cells; moving outside coverage shows a notice. AVIF-unsupported browsers get an explicit unavailable state rather than an absent legacy WebP fallback. No AI image is registered, no animated traffic or new coverage is enabled.

Static HTML credits remain visible before client startup and during metadata failure. The existing dynamic footer still supplies complete linked notices on successful initialization. Source/municipal/appearance credits, exact Copernicus text, camera, ENU, 39.647 m geoid and all geographic identities are preserved. Old `world.localPreview` wording is retained as historical metadata, not shown as the production release's approval state.

Optional Umami accepts a public HTTPS script URL plus a public UUID together; absent fields produce a working no-analytics build. The current package is disabled. Integration uses `data-auto-track=false`, one explicit sanitized pageview, one `map_loaded`, debounced `map_zoom` and DNT. No personal coordinate query/hash/referrer, user identifier, trail or per-frame data is sent. No real share button exists, so no `share_clicked` is emitted. Script failure does not break the map; rejected tracking promises are caught. Stub tests validate loading, event bounds and payloads; a real Umami service was not contacted. Enabling it later requires a new locally built release and operator validation of the existing installed instance.

## Validation and measured results

| Gate | Result |
| --- | --- |
| Static production build | PASS; final measured builder span **1,414.401 ms**; Astro output static |
| Public byte preservation | PASS; all 146 files match approved SHA-256 and length |
| AVIF tile validation | PASS; all **140** 512² tiles decoded, nonblank/opaque, indices and content hashes resolve |
| Previews | PASS decode/reference/source-byte checks; inherited landscape alpha min **254**, portrait **255**. This is not claimed as strict tile opacity or corrected by changing approved bytes |
| Package checksums | PASS; 171 package entries plus independent frontend checksum list |
| Privacy/public-content scan | PASS; 17 text public files scanned; no local input paths, credentials or source GIS |
| Geometry/height | Unchanged full approved root; existing material/geometry regression tests including all height arrays PASS |
| Approved P1 handoff | **351/351** inventory pins unchanged |
| Historical/unrelated preservation | **2,524** pins unchanged, with six explicit intentional source exceptions from 2,530 initial pins |
| Production browser | **11/11 PASS**, real static HTTP frontend, explicit local R2 response fixtures |
| Visual interior comparison | RGB MAE **0** at overview, medium and close, common 1440×1000 viewport/pose, box `[40,220,1360,440]`; different UI notices are outside this claim |
| Pan/zoom/touch/deep links | PASS; pointer, wheel, CDP pinch/drag, root/slash/query/hash, sparse outside-coverage state |
| Negative metadata | PASS; HTTP outage and wrong-region world show explicit error, static credits and no alternate region/viewer |
| Zoom levels | z2,3,4,5,6,7,8 observed |
| Normal-flow browser errors/unexpected network | **0/0**; all R2 response requests explicitly intercepted, no live R2 request |
| CORS | Real second localhost HTTP server: allowed origin succeeds; missing header is rejected by Chromium. No dev middleware/proxy suppresses this check |
| Checks | **177 tests PASS**, including **10 new tests**, eight documented historical checkpoint exclusions |
| TypeScript/diff | Pipeline, web, strict preparation/QA tools and `git diff --check` PASS; existing ImportMeta.env error did not reproduce |
| Templates | Standalone and Swarm `docker compose config --no-interpolate` PASS; PyYAML/no-host-port checks PASS; no daemon deployment/container start |

Final browser trace has **174 records**; first fully-loaded observation is **2,635.676 ms**, including local fixtures/software browser. This is not a public network or VPS benchmark. Chromium is the installed **151.0.7922.34** using ANGLE/SwiftShader. Browser fixture servers were temporary loopback servers and were closed; no persistent production preview URL is advertised.

Exact logs: `data/bo-005i-local/build-bo-early-20261121-p1-68dcf8b97751-r3.log`; `data/bo-005i-local/checks/2026-11-21T22-09-34.119Z/engineering.json` and its per-check logs; `data/bo-005i-local/browser-bo-early-20261121-p1-68dcf8b97751-r3-final.json`; `operations-validation.json`, `standalone-config.txt`, `swarm-config.txt`. QA/handoff inventory includes the full traces and supporting JSON.

The eight test exclusions retain the seven documented P1 historical exclusions (two consumed one-shot positive roots and five obsolete whole-code checkpoint hashes) plus `prior data and all unrelated protected sources remain unchanged`, whose P1 snapshot requires previous web source bytes. Negative provider/one-shot guards still ran. Current preservation explicitly permits only the six source edits; no old approval, journal, hash inventory or test file was weakened. The exact names/argv/reasons are recorded in the engineering JSON and `docs/bo-005i-check.ts`.

**NOT_TESTED / operator-only:** public DNS/zone, unused R2 prefix, custom domain, real R2 CORS/cache/TLS, VPS upload, nginx runtime/container, Portainer/Traefik network/resolver, physical device and actual Umami events. Nginx binary is absent, so `nginx -t` was not claimed. Compose v2 warns that Swarm's legacy `version: 3.8` is ignored by Compose; it remains in the separate Swarm template, whose actual Swarm runtime must be checked by the operator. No Docker image was pulled or container started.

## Commands and recovery evidence

Initial checkout: branch **feature/bo-005i-public-preview**, HEAD **f9e9e61d352b31bbaad12c2950387bf6174c3003**. Initially only `plans/BO-005I-v2-codex-local-preparation.md` was untracked. Node **v24.22.3** selected explicitly. A host read-only film-process check found no matching film; no user dev server was stopped. Existing `web/dist`, data/derived, web-state, previous viewer, painting and source roots remain protected.

Substantive local commands executed (from repository root unless indicated):

```sh
source /home/jacopo/.nvm/nvm.sh
nvm use 24
git status --short
git branch --show-current
git rev-parse HEAD
node --import tsx docs/bologna-materials-finalize.ts  # initial read-only P1 check
node --import tsx docs/bo-005i-prepare.ts
node --import tsx docs/bo-005i-package.ts
node --import tsx --test docs/bo-005i.test.ts
node --import tsx docs/bo-005i-check.ts
node --import tsx docs/bo-005i-browser.ts bo-early-20261121-p1-68dcf8b97751-r3 final
node --import tsx docs/bo-005i-visuals.ts
node_modules/.bin/tsc --noEmit -p pipeline
node_modules/.bin/tsc --noEmit -p web
node_modules/.bin/tsc --noEmit --target es2022 --module esnext --moduleResolution bundler --allowImportingTsExtensions --strict --skipLibCheck --types node --lib ES2023,DOM,DOM.Iterable docs/bo-005i-*.ts docs/bo-005i.test.ts
docker compose -f release/bo-early-20261121-p1-68dcf8b97751-r3/operations/portainer-stack.template.yml config --no-interpolate
docker compose -f release/bo-early-20261121-p1-68dcf8b97751-r3/operations/portainer-swarm.template.yml config --no-interpolate
# From final package root:
sha256sum --check --quiet manifest/sha256sums.txt
# From repository root:
git diff --check
node --import tsx docs/bo-005i-finalize.ts --freeze
node --import tsx docs/bo-005i-finalize.ts
```

`package.ts` invokes only the installed Astro CLI, using an absolute dedicated `--outDir`; its exact argv, timing and explicit public config are in release.json. `check.ts` records the full 14-file regression/material/release argv, not an abbreviated test claim. Local process/Git/browser sandbox restrictions required running those local checks outside the sandbox; no remote operation was substituted.

Recovery/corrections, with evidence retained: initial prepare asserted 140 total AVIFs instead of the actual 142 including previews, and stopped before data setup. A Git subprocess sandbox EPERM left an empty task root; exclusive checkpoint writes were then completed outside the sandbox. The initial checkpoint inherited three pre-P1 source hashes; `preservation-current.json` corrects only those to verified accepted P1 pins, retaining `preservation.json`. That was a stale expected hash, not overwritten source data. The first package was retained when optional tracking-promise handling was corrected. An early test wrongly applied strict tile opacity to the unchanged landscape preview; preview alpha is now measured separately. A browser harness initially checked the full URL after a legitimate deep-link hash had been added; failed `initial.json` remains, with corrected pathname checks in later runs. `-r2` fixes manual checksum command escaping. Final `-r3` additionally guarantees visible static credits during HTTP/wrong-region metadata failures. Earlier packages, passing/failed QA JSON and screenshots remain untouched. No output directory was deleted or reused to bypass a one-shot check.

Reproduction is exclusive: package builder refuses an existing release directory; evidence writers refuse existing output names. Use a new release ID and a fresh QA run suffix, never delete an old root or bypass guards. Before freeze, the finalizer can run read-only. After freeze, its no-argument mode additionally verifies all handoff pins without building, rendering, uploading or writing. The checksum manifest excludes itself.

## Changed/new/untracked inventory

Six modified tracked files: `.gitignore`, `web/astro.config.mjs`, `web/src/components/MapPage.astro`, `web/src/pages/index.astro`, `web/src/pages/[city].astro`, `web/src/scripts/map.ts`.

New production/config assets: `web/bologna-release.ts`, `web/src/scripts/bologna-analytics.ts`, `web/bologna-public/favicon.svg` (copied existing project asset; no new geographical/image source).

New tracked-candidate tools/docs: `docs/bo-005i-{common,prepare,package,browser,check,visuals,finalize}.ts`, `docs/bo-005i.test.ts`, `docs/bo-005i-local-inventory.md`, this handoff, QA/checksum JSON, operator-values template, full uppercase-name infrastructure runbook, two comparison JPGs and twelve PNG captures (four each for r1, r2 and r3). All are untracked until the operator reviews/stages them; no automatic commit.

New `operations/bologna/` files: standalone/Swarm stack YAML, nginx.conf, cors.template.json, public-build.env.example, MANUAL-DEPLOY.md, MANUAL-ROLLBACK.md. The input v2 task plan remains untracked. `release/` is newly ignored so public tiles/builds are not accidentally committed. Ignored `data/bo-005i-local/` contains baseline pins, asset inventory, original/corrected snapshots, all build/engineering/browser evidence, Compose/YAML results and package records. Four complete local release roots remain ignored; only `-r3` is the handoff. The final handoff checksum inventory enumerates every new local data/package file and all code/docs/templates; it separately verifies the approved P1 inventory. It does not include credentials or root `.env`.

## Operator prerequisites and stop

Read the complete manual and fill the values template privately. Confirm zone/DNS, public bucket/domain, unused prefix, CORS/TLS, existing VPS access, Docker mode, external Traefik network/entrypoint/resolver and previous rollback version. Then the operator personally executes uploads, rsync, Portainer changes and public smoke tests. All corresponding commands are documentation only; none was run by Codex. No account/dashboard connection or credential discovery was attempted. Official operational sources are linked at the relevant steps in the runbook.

The package is ready for manual review and deployment preparation. **No instruction in this handoff authorizes Codex to perform infrastructure operations.** Public availability, live acceptance and rollback remain unexecuted operator work. No BO-006P2, model correction, AI regeneration, export rerender, paid generation, automatic commit or push was performed.
