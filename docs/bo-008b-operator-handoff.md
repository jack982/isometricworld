# BO-008B operator handoff

**PRODUCTION_ACCEPTED — 2026-11-23 (Europe/Rome).** The operator confirms production acceptance of release `bo-early-20261123-bo008a-umami-4ca560d09b00-r1` and completion of the Umami production test. See the [acceptance record](bo-008b-production-acceptance.md) and [current documentation checksums](bo-008b-production-checksums.json).

The remaining preparation results, `NOT_TESTED` entries and unexecuted manual instructions below are historical records of Codex's local work before operator acceptance. Codex did not independently repeat the live test or perform a deployment.

Historical local preparation status: **READY_FOR_OPERATOR_MANUAL_DEPLOYMENT — LOCAL ONLY.** Gates 0–E passed locally. One new sealed release combined the operator-approved BO-008A assets and footer with enabled, manually controlled Umami. No graphics were regenerated; no transfer or deployment was performed by Codex.

Release ID: **`bo-early-20261123-bo008a-umami-4ca560d09b00-r1`**.

Release root: [release/bo-early-20261123-bo008a-umami-4ca560d09b00-r1/](../release/bo-early-20261123-bo008a-umami-4ca560d09b00-r1/).

[Release manifest](../release/bo-early-20261123-bo008a-umami-4ca560d09b00-r1/manifest/release.json) SHA-256:
`64d863370ac73bfc37678dcab70ab9af48ee088510a046aecac1d24b83f188c8`.

168 package files, 167 checksum records (checksum file excludes itself). Frontend: 14 files. Public assets: **146 files / 2,768,289 bytes**: 140 tile AVIFs, 2 previews, 4 JSON. This is a VPS payload; `r2-public/` is a legacy directory name, not an R2 deployment.

## Review and manual update

- [Self-contained manual deployment/rollback instructions — UNEXECUTED](../release/bo-early-20261123-bo008a-umami-4ca560d09b00-r1/MANUAL-DEPLOY-BO-008B.md).
- [Machine-readable final QA](bo-008b-qa.json), [handoff checksums](bo-008b-checksums.json).
- [Approved BO-008A / new release comparison](bo-008b-approved-vs-release.jpg), [trees and footer detail](bo-008b-footer-and-trees.jpg).
- Full-resolution [new overview](../data/bo-008b-local/browser-retry3/new-overview.png), [tree close view](../data/bo-008b-local/browser-retry3/new-tree-close.png), [footer](../data/bo-008b-local/browser-retry3/new-footer.png), [mobile](../data/bo-008b-local/browser-retry3/new-mobile.png), [static credits](../data/bo-008b-local/browser-retry3/new-static.png), [metadata failure](../data/bo-008b-local/browser-retry3/new-http-error.png).
- [Browser checks and request inventory](../data/bo-008b-local/browser-retry3/qa.json), [asset/66-seam QA](../data/bo-008b-local/export-qa.json), [integrity/source changes](../data/bo-008b-local/integrity.json).
- [Final engineering commands/logs and exclusions](../data/bo-008b-local/checks/2026-11-23T20-57-00.781Z/engineering.json), [command record](../data/bo-008b-local/commands.json).

Local verification (read-only; safe to repeat):

```bash
source /home/jacopo/.nvm/nvm.sh
nvm use 24
cd /home/jacopo/projects/isometricworld/release/bo-early-20261123-bo008a-umami-4ca560d09b00-r1
sha256sum --check manifest/sha256sums.txt
(cd frontend/dist && sha256sum --check ../../manifest/frontend-sha256sums.txt)
cd ../bo-early-20261121-p1-68dcf8b97751-r3
sha256sum --check manifest/sha256sums.txt
```

## Approved assets and credits

Gate 0 verified the [operator acceptance](bo-008a-acceptance.md), all 37 footer-revision pins and 209 immutable tree/export/helper pins before edits. Source export is `data/bo-008a-post-launch/web/regions/bologna/`; all 146 packaged objects match it exactly, including the world SHA-256 `4ca560d09b00c8f493ae8bb9426d7917ca7673cc6cbf85fe5e759af7a974d6cf`. The frozen camera, geometry, source scene, height, origin, heading, crops and approved trunks/crowns remain untouched.

BO-008B Gate B repeats stale footer URLs. The operator's later direct instructions and explicit acceptance prevail: the upstream URL remains `https://github.com/krasun/isometricworld`; Jacopo remains `https://www.jacopopenazzi.it/?utm_source=bolognaisometrica`. The extra generic Source/Made-by line remains removed for Bologna. No credit wording or accepted credit helper was edited here. All OSM, Comune, Copernicus and applicable appearance notices remain, including before JavaScript and during metadata errors.

The final render uses the accepted corrected trunks, with no new visual deviations. Approved/new interior RGB MAE is exactly **0** at all three matched poses. Human inspection of both review sheets found matching trunk/crown placement, roof/street coverage and footer. Sparse outer cells match the approved coverage; the two top corner cells outside the 10-source-tile manifest are intentional, not failed tiles. All 140 pyramid tiles are nonblank and fully opaque. The inherited landscape preview has minimum alpha 254 and portrait 255; both decode, and neither preview was rewritten. All 66 AVIF seam checks pass (maximum edge MAE 18.990234375, existing threshold max(20, 3×interior)).

## Analytics behavior and configuration

Only the NEW static frontend embeds:

```dotenv
PUBLIC_UMAMI_SCRIPT_URL=https://analytics.cutero.app/script.js
PUBLIC_UMAMI_WEBSITE_ID=86da8e95-c5e5-451b-98d0-3c5534f6e659
PUBLIC_BOLOGNA_TILES_ORIGIN=https://tiles.bolognaisometrica.jacopopenazzi.it
PUBLIC_BOLOGNA_RELEASE_ID=bo-early-20261123-bo008a-umami-4ca560d09b00-r1
```

Website ID is public, not a secret. Operator must configure/verify the existing Umami website for `bolognaisometrica.jacopopenazzi.it`. Static Astro substitutes these values during building; Docker runtime variables cannot alter the built release. See [Astro environment variables](https://docs.astro.build/en/guides/environment-variables/).

Retained `data-auto-track=false` disables initialization (v2+), including automatic clicks/path changes. Added `data-auto-pageview=false` is defensive support for v3.2+, not a replacement. Explicit object payloads provide the one pageview and custom events, per [tracker configuration](https://docs.umami.is/docs/tracker-configuration) and [tracker functions](https://docs.umami.is/docs/tracker-functions). The actual self-hosted version is unknown and was not requested. Tests model both flag semantics; they do not execute downloaded tracker binaries.

A document-scoped controller prevents duplicate scripts/pageviews. `map_loaded` requires actual successful tile readiness, once. Zoom requires a recent user scroll/pinch/double-click/key gesture and uses an 800 ms debounce; startup and programmatic opening zooms remain silent. Script has `no-referrer`, async loading and a 10-second load deadline. DNT/unconfigured mode adds no script; late loading before deadline queues the initial pair. Blocked loading, absent global, thrown DOM insertion and rejected sends cannot reject through map initialization. After deadline the visit drops events. Payload keys are limited to website, hostname, static `/bologna/`, title and optional event name; no query/hash, exact coordinates, referrer, IDs, link tracking or replay is added. Remote server processing remains the operator's responsibility.

## Local validation

Node **24.22.3** via `nvm use 24`; installed Astro **7.4.7**, Chromium **151.0.7922.34**, PyYAML **6.0.2**, Docker Compose **5.1.4**. No packages were installed.

- Pipeline TypeScript: PASS.
- Web TypeScript: PASS; historical `ImportMeta.env` issue does not reproduce in this checkout.
- Dedicated strict TypeScript for all new TS tools and the adapted packager: PASS.
- 16 selected TypeScript test files: **195 tests PASS**; 10 exact historical cases excluded below. Additional Python mount-helper tests: **3 PASS**.
- Existing-root refusal: original packager AND additive finisher reject this sealed release without modifying any bytes. Original one-shot/approval guards unchanged.
- Package checksums: **167/167 PASS**; frontend 14/14. Approved public assets 146/146 match; 140 AVIF tiles plus 2 previews decode. World/indices/content hashes resolve; no mixed R3 IDs, extra public raw files, private local paths or omitted analytics settings.
- 18 browser groups PASS: real local static HTTP, synthetic old/new tracker semantics, direct/root/deep links, one pageview/loaded, wheel/pinch debounce, silent startup/pan, query/hash privacy, pointer and emulated touch navigation, coverage notice, DNT, blocked/late/missing/rejecting tracker, HTTP/wrong-region world failure and static credits. Zero unexpected external requests, zero uncaught application errors. A second actual loopback HTTP server proves positive/negative CORS enforcement locally.
- Synthetic Swarm fixture: local mount-only diff changes exactly two source strings; `docker compose ... config --quiet` PASS. No container was started and no live YAML was fetched.
- `git diff --check`: PASS.

Public host requests were fulfilled by isolated local fixtures; non-loopback DNS was disabled in Chromium. No request to the analytics service, tile service, VPS, Portainer or DNS provider was made. Official public documentation pages were read as explicitly suggested in the task.

The 10 exclusions are exact existing test names, not broadened patterns:

1. `new manifest and staged references validate; dry-run cannot start Codex` — consumed one-shot positive path.
2. `new execution validates without changing or reopening prior evidence` — consumed one-shot positive path.
3. `canonical preflight revalidates four source images and all old pins without HTTP` — frozen pre-P1 whole-source checkpoint.
4. `read-only preflight validates all preservation pins and does not mutate input files` — frozen pre-P1 whole-source checkpoint.
5. `preflight runs with Node filesystem writes and child-process execution forbidden` — frozen pre-P1 whole-source checkpoint.
6. `even hash-matched approval cannot bypass unverified native tool-call cap` — includes frozen pre-P1 whole-source preflight; other cap/approval negative tests remain selected.
7. `all historical source, painting and production artifacts remain pinned` — frozen pre-P1 whole-source checkpoint.
8. `prior data and all unrelated protected sources remain unchanged` — P1 whole-source checkpoint predating accepted frontend changes.
9. `approved data, old paintings, prior review and unrelated source files remain pinned` — BO-005I whole-source checkpoint.
10. `R3 package and approved P1 pins are preserved, with exactly two archived intentional P1 source changes` — BO-008A whole-source checkpoint predating these analytics changes.

Their original source/evidence is untouched. Replacement preservation at this gate snapshots **3,247 existing files**, verifies **3,244 unchanged**, and archives the exact three deliberate originals. R3's 171 checksum records pass before and after; manifest remains `8e1e0da514e8faa40fe709895f231f9909cc4eeb940625dacfeb7ea9afc2a5a6`. Source exception paths, full before/after SHA-256, archived pins and reasons are in integrity.json and final QA.

## Build interruption and retained evidence

The original packager produced 146 public files and 14 frontend files, but its sandboxed `spawnSync` returned status 0 with an error; `ASTRO_BUILD_PROCESS_FAILED` prevented manifest/operations/checksums. The wrapper did not record an error code; the precise OS cause is unproven. An independent direct Astro build outside the sandbox exited 0 into `data/bo-008b-local/verified-frontend/`. All 14 files matched byte-for-byte.

To preserve the one-release requirement, the original root was neither deleted nor reused by the packager. [Additive finisher](bo-008b-finish-unsealed.ts) first pinned all 160 existing files, verified the independent build, required unused manifest/operations paths, then added only operations, manual and manifests/checksums. The first finisher invocation stopped at a missing recursive-copy option before any package mutation; its recovery journal was retained and revalidated after correcting the option. The original packager's existing-root guard was never weakened. Final tests prove neither tool can reopen the sealed release. [Recovery journal](../data/bo-008b-local/unsealed-recovery.json) pins every original file; all 160 remain unchanged. This is a documented local packaging deviation, not a second release or graphics rerender.

Browser trial evidence is retained: initial callback serialization failure (`__name` in tsx fixtures), retry1's unsupported overview-pan assertion, retry2's incorrect assumption that the accepted frontend used R3 rather than its verified `bo-008a-local-qa-v1` ID. Corrected fixtures use the accepted HTML's pinned ID and supported close-scale navigation; retry3 passes. No production source or package bytes changed during those fixture fixes. See incidents.json.

## Existing Swarm update: operator only

The repository/R3 historical template has service `bolognaisometrica`, a single frontend mount, versioned Nginx config, resolver/network placeholders and no tile host. It is not the live `bolognaisometrica_web` configuration described by the operator. The package explicitly documents this discrepancy rather than substituting a guessed full-stack YAML.

[Mount-only helper](bo-008b-mounts.py) reads an operator-exported live YAML, validates service `web`, read-only distinct bind targets, `traefik-public`, `websecure`, `leresolver`, and emits a two-source diff while preserving all other YAML bytes. The operator provides the actual existing container targets and saves the exact old paths for rollback. Synthetic targets in tests are NOT claimed as live targets. The manual supplies read-only SSH checks, exclusive mkdir, rsync without delete, full remote checksums, existing-stack Portainer update, both-host/cache/CORS smoke, an intentional live Umami check and R3 rollback.

**NOT_TESTED:** live Swarm YAML/mount targets, DNS/TLS, Hetzner runtime, production Nginx/CORS/cache, real Umami version/delivery, physical mobile. These are explicit operator checks, not local blockers falsely presented as remote validation. STOP if actual stack/storage mapping differs; do not replace config, labels, networks, resolver or Traefik.

## Changed and new files

Modified existing files only:

- `web/src/scripts/bologna-analytics.ts`: singleton/manual flags/error isolation/privacy/deadline.
- `web/src/scripts/map.ts`: Bologna readiness/intentional zoom gate; other regions retain their existing behavior.
- `docs/bo-005i-package.ts`: opt-in BO-008B source/provenance/operations job; historical defaults and exclusive guard retained.

New untracked handoff files: `docs/bo-008b-{common,prepare,finish-unsealed,export-qa,integrity,browser,check,visuals}.ts`, `docs/bo-008b.test.ts`, `docs/bo-008b-mounts.py`, `docs/bo-008b-mounts.test.py`, `docs/bo-008b-manual.template.md`, this handoff, final QA/checksums JSON and the two review JPGs. The task file `plans/BO-008B-umami-release-codex-task.md` was already untracked at start and remains untouched.

New ignored local output: `data/bo-008b-local/` (Gate 0 preservation, originals, job, independent build, recovery journal, checks/logs, browser attempts/screenshots/JSON, integrity/commands); the one 168-file `release/<NEW_ID>/` package. Existing data/release roots, acceptance and sources outside the three exceptions remain pinned. No generated data was deleted; a new Python bytecode cache was moved into local evidence rather than left in docs.

No remote action, no deployment, no provider requests, no automatic commits. STOP at operator review.
