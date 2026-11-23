# BO-008B · Umami Activation & Versioned Release (LOCAL ONLY)

**Project:** Isometric Bologna / Isometric World fork  
**Target:** Public Early Preview at `https://bolognaisometrica.jacopopenazzi.it/bologna/`  
**Execution owner:** Codex CLI **only for local code, builds, tests, documents**  
**Infrastructure owner:** Human operator, exclusively  
**Status on start:** BO-008A has operator visual approval; deployed R3 remains live and is the rollback baseline.

## 0. Objective and non-negotiable scope

Prepare **one new immutable local release** comprising both:

1. The **approved BO-008A tree-trunk correction** and **approved credits footer**.
2. **Umami self-hosted tracking**, using these exact operator-provided public configuration values:

```dotenv
PUBLIC_UMAMI_SCRIPT_URL=https://analytics.cutero.app/script.js
PUBLIC_UMAMI_WEBSITE_ID=86da8e95-c5e5-451b-98d0-3c5534f6e659
PUBLIC_BOLOGNA_TILES_ORIGIN=https://tiles.bolognaisometrica.jacopopenazzi.it
```

The static frontend remains at `https://bolognaisometrica.jacopopenazzi.it/bologna/`. The tiles and metadata remain hosted on the **same Hetzner VPS**, under the *versioned* public host `https://tiles.bolognaisometrica.jacopopenazzi.it`. **No Cloudflare R2 in this release.** An `r2-public/` directory name in the existing release format is just the source-agnostic public-asset payload, not authorization to upload to R2.

**Absolute constraints:**

- Do not SSH, SCP, rsync, use Portainer API, contact Umami API, change DNS, create/update a Docker stack, modify Traefik, mutate an external service, upload artifacts, or deploy. Provide a human-readable manual runbook only.
- Do not make a real request to `analytics.cutero.app` or submit real analytics events. Test via isolated local mocks/fixtures. Script URL/Website ID are public, but never use admin credentials or tokens.
- No AI image generations, no rerender of approved graphics beyond the necessary deterministic **BO-008A-approved** export, no landmark changes, no unrelated visual work, no geography/roof/camera changes.
- Do not overwrite, delete, re-sign or reclassify previous release/evidence, especially deployed `release/bo-early-20261121-p1-68dcf8b97751-r3/`, BO-006P1, BO-008A operator acceptance, BO-004S history, or protected checksums. New release must be in a new exclusive root.
- No automatic Git commit/push/tag, deployment or remote smoke test. STOP after local release/QA/handoff.

## 1. Ground truth: inspect before editing (Gate 0)

Do **not** assume the repository shape beyond these known references. First inspect and inventory:

- `docs/bo-005i-codex-handoff.md` and `docs/BO-005I-v2-manual-infrastructure-runbook.md` (historical local package design).
- `release/bo-early-20261121-p1-68dcf8b97751-r3/manifest/release.json`, `manifest/sha256sums.txt`, `operations/`, `frontend/dist/`, `r2-public/` (read-only).
- `docs/bo-008a-acceptance.md` if present, otherwise find the corresponding acceptance document. The approved export is reported at `data/bo-008a-post-launch/web/regions/bologna/` and the approved footer revision at `data/bo-008a-credits-r1/manifest.json`; **verify hashes and provenance** instead of guessing.
- `web/src/scripts/bologna-analytics.ts`, `web/src/components/MapPage.astro`, `web/src/scripts/map.ts`, `web/bologna-release.ts`, `web/astro.config.mjs`, plus the local release tooling `docs/bo-005i-{prepare,package,check,browser,finalize}.ts` where present.
- The prior approved `BO-008A` visual artifacts and tests; validate whether code plus generated public tiles already contain the approved fix.
- `git status`, Node version (use nvm Node 24), current production template and expected release structure.

Preserve preexisting uncommitted changes; do not reset/rebase/checkout destructively. Snapshot existing protected files and record any deliberate source exceptions by file, baseline SHA, new SHA and reason.

**Gate 0 PASS conditions:** approved BO-008A asset source and credits provenance are unambiguous; R3 checksums pass and remain immutable; no conflicting changes that prevent a safe release. If not, write a blocker report and STOP instead of silently falling back to BO-006P1.

## 2. Umami integration and compatibility (Gate A)

This is a **static Astro** build, not an SSR or runtime-configured server. `PUBLIC_*` variables are embedded at build time. Configure only the new release; don't edit previous dist files or Docker environment expecting to alter the frontend at runtime.

The existing BO-005I integration intentionally uses manual pageview tracking and custom events. Reuse it rather than adding a second tracking snippet.

Required behavior:

1. The script is loaded **once** from `https://analytics.cutero.app/script.js` with `data-website-id="86da8e95-c5e5-451b-98d0-3c5534f6e659"` and safe defer/async semantics.
2. Exactly **one initial pageview per logical page visit**, not a duplicate from the tracker plus application logic. Inspect installed integration and version-specific semantics. Older Umami docs describe `data-auto-track="false"`; newer Umami docs distinguish `data-auto-pageview="false"`. **Do not blindly flip flags:** implement/test a compatible manual-pageview strategy, document which attributes are used and why. No call to the live instance by Codex.
3. `map_loaded` emitted once after successful map readiness; `map_zoom` debounced/throttled so continuous zoom does not flood the tracker. No event if the map never loads.
4. Respect the existing privacy/DNT behavior. Do not transmit exact pan coordinates, geolocation, raw URL query/hash, personal identifiers or replay data as custom event payloads. Avoid link-tracking or incidental `map_zoom` on page initialization if unintentional.
5. No analytics error may block rendering, map navigation or display of credits. Handle blocked scripts, missing `window.umami`, promises/rejections and slow loading gracefully.
6. Reject partially configured URL/UUID, malformed public values and non-HTTPS script origin. Keep the successful no-analytics variant supported by the source, but produce **this** release with analytics enabled.
7. Document that client-side Website ID is public, not a secret, and the remote site must be configured by the operator for `bolognaisometrica.jacopopenazzi.it`.

Suggested public documentation: https://docs.umami.is/docs/tracker-configuration , https://docs.umami.is/docs/tracker-functions , https://docs.astro.build/en/guides/environment-variables/ . Documentation is a reference; don't infer the self-hosted instance version without evidence.

### Gate A tests

Under offline browser/unit mocks, assert:

- Valid script URL/UUID appear exactly once in final frontend HTML/script initialization.
- `data-auto-*` behavior and explicit pageview produce a single event, not two, including root redirect, direct `/bologna/`, and deep links.
- `map_loaded` exactly once after successful init; no event on a failed `world.json` fetch.
- `map_zoom` bounded under repeated wheel/touch interactions.
- DNT, blocked script, late script load and error rejection cases do not break map functionality.
- No sensitive query/hash/coordinate leakage in event data or analytics payloads under the mocked tracker.

## 3. Integrate accepted BO-008A without visual regression (Gate B)

The new release must be a direct successor of deployed R3 but contain the **operator-approved BO-008A** material corrections. Verify these especially:

- **Trees:** trunks visible in the approved locations; tree positions, crowns, global camera, height geometry and old region unchanged except for the explicitly approved BO-008A tree changes.
- **Footer credits**, visible during normal loading **and** during metadata failure; keep all existing OSM/Comune/Copernicus and applicable artwork/source license notices. The user-approved extra wording is exactly:

> Based on [Isometric World](https://github.com/krasun/isometricworld?utm_source=chatgpt.com) by Dmytro Krasun (MIT). Bologna adaptation and procedural rendering by [Jacopo Penazzi](https://www.jacopopenazzi.it).

No second/doubled version of these credits. Verify correct clickable URLs, accessible labels, safe external link attributes if the project uses `target="_blank"`. The line belongs in the public footer, not just a source comment or generated diagnostic artifact.

- Preserve `Early Preview · Piazza Maggiore e dintorni`, supported coverage warning, public credits visible without JS, pan/zoom/deep links/touch, and correct `/` redirect.
- Preserve the baseline region/camera and unrelated cities. Avoid accidental inclusion of unrelated/new local data.

Create an independently viewable comparison (approved BO-008A vs newly built frontend) and a review sheet showing tree trunks + footer in the new build. Use BO-008A as the **acceptance reference**, not P1 when measuring graphics.

## 4. Build a new **immutable** versioned package (Gate C)

- Adapt the already-existing **exclusive** BO-005I local packager as little as possible to accept the new BO-008A-approved input and supplied Umami public config. Keep old packaging commands compatible. No deleting old release roots to rerun a consumed gate.
- Choose a fresh release ID following repository convention, e.g. `bo-early-20261123-bo008a-umami-<source-sha>-r1`, but check it does not already exist locally. Document the exact chosen ID, never silently reuse a production prefix.
- Produce `release/<NEW_ID>/` with at least:
  - `frontend/dist/` (real static `astro build` output),
  - `r2-public/releases/<NEW_ID>/regions/bologna/...` (same on-VPS asset layout and immutable keys),
  - `manifest/release.json`, checksums, asset URLs/MIME/cache metadata, frontend checksum file,
  - `operations/` with **operator-only** manual deploy/rollback instructions and templates derived from the known functioning Docker Swarm deployment.
- Preserve **both** public hosts:
  - Frontend `https://bolognaisometrica.jacopopenazzi.it`
  - Tile origin `https://tiles.bolognaisometrica.jacopopenazzi.it`
- All tile/JSON URLs must point to the **new release ID**. Do not leave any R3 URL references in the new frontend, world metadata or indices unless explicitly documented as a safe static dependency (prefer none).
- Asset pipeline: use the approved BO-008A export and preserve all existing source/provenance/attributions. Do not include private municipal/raw input, DEM/GeoJSON, prompts, secrets, debug logs or test snapshots in public assets.
- Cache policy: versioned static tiles and metadata may use `public,max-age=31536000,immutable`; frontend HTML must remain update-friendly. Confirm MIME (`image/avif`, `application/json`) and CORS response templates for the two-host setup.
- Do not change the deployed `/srv/bolognaisometrica/...` layout directly. The operator will copy the new package there later.

**Strong requirement:** the live Swarm configuration already uses `traefik-public`, Traefik v2.11, `websecure`, `leresolver`, single VPS node `docker-ce-ubuntu-8gb-nbg1-1`; the operator has deployed `bolognaisometrica_web` successfully. Generate a **diff/checklist for updating the existing stack only**, with versioned bind mount paths and no unrelated Traefik/service changes. Verify against actual repository templates; do not assume a new stack or a Docker Standalone Compose installation is needed.

## 5. Offline validation and QA (Gate D)

Reuse and extend the repository's tests instead of inventing a redundant harness. At minimum:

- Pipeline/web and any affected dedicated strict TypeScript checks; `git diff --check`.
- Full selected relevant test suite, reporting each excluded historical one-shot test by name and reason (do not weaken original guards).
- Asset/integrity validation for the **new** release: all entries, checksums, AVIF decodes, world.json/indices and referenced files; seam checks, transparent/black tiles as applicable.
- Approved BO-008A provenance/pin checks; R3 full checksum manifest passes **after** the new build.
- Local production-like HTTP browser smoke with mocked tile host and mocked Umami; no external provider calls. Test desktop and touch/mobile emulation, zoom, pan, deep links, sparse coverage, title/credits and errors.
- Verify no mixed-release URLs, incorrect hosts, accidental analytics omission, double script or double pageview; verify privacy and graceful tracker unavailability.
- Validate operator-only Swarm YAML with `docker compose ... config` where locally possible; this does **not** deploy the stack. Do not run `docker stack deploy` or remote commands.
- Produce screenshot comparison, new overview and footer/tree details; a machine-readable QA JSON with explicit PASS/FAIL/NOT_TESTED distinctions.

If asset preparation or tests reveal a blocker, mark **BLOCKED**, retain evidence and **do not** produce a `READY_FOR_OPERATOR_MANUAL_DEPLOYMENT` status.

## 6. Manual deployment documentation ONLY (Gate E)

Write `docs/bo-008b-operator-handoff.md` plus a concise `MANUAL-DEPLOY-BO-008B.md` inside the release. The runbook must be self-contained and copy-paste-ready, yet explicitly **UNEXECUTED**. It must include:

1. Exact new release ID, manifest SHA-256, file counts, path tree, checksum commands and R3 rollback ID.
2. Operator **on local Fozzie**: verify `release/<NEW_ID>`, read-only hash checks, ensure no accidental secrets.
3. Operator **via SSH on Hetzner**: verify Swarm status, old stack service, available space, external overlay network and existing versioned mounts; no mutation yet.
4. Operator **via manual `rsync`** from Fozzie to new (nonexistent) `/srv/bolognaisometrica/releases/<NEW_ID>/`; do not use `--delete`; verify remote checksums. The path preparation step must fail if the target release already exists.
5. Operator **in Portainer**: edit the **existing** `bolognaisometrica` Swarm stack to point the frontend and tile mounts at the **same new release ID**, leaving separate Nginx config mount, router labels, `traefik-public`, cert resolver and other service settings unchanged. Do not edit Traefik itself. Provide a before/after YAML diff based on actual current templates; request operator to compare to the *live* stack before applying.
6. Operator **after deployment**: validate `docker service ps bolognaisometrica_web`, logs, both HTTPS hosts, CORS, cache policy, AVIF and `world.json` for the **new** ID, then browser desktop/mobile and Umami Dashboard. Script URL+UUID are public; no token needed.
7. Umami **manual live smoke** by operator: disable extensions/DNT only for the intentional test browser session, confirm single pageview + one `map_loaded` and a debounced `map_zoom`; check that real analytics shows the event without double counting. Discuss potential adblock/DNT behavior.
8. **Rollback manual:** restore the **old R3 bind mount paths** in Portainer, validate service, HTTPS and R3 tile keys. Do not delete new or old releases or overwrite old manifests.
9. Explicit STOP / rollback triggers for 404 tiles, metadata mismatch, missing credits, browser errors, broken mobile navigation, or uncontrolled analytics duplications.
10. Document that actual DNS, TLS, network/CDN behavior, Umami event delivery and Hetzner runtime are **NOT_TESTED** by Codex.

Do **not** write instructions to create R2 buckets, change Aruba DNS or reinstall Umami: those services already exist / aren't in scope for this update.

## 7. Delivery contract and stop

Return a concise final report with:

- `READY_FOR_OPERATOR_MANUAL_DEPLOYMENT` **only if** every local gate passes, else `BLOCKED`.
- Exact `NEW_ID`, release path and manifest SHA-256.
- Paths to `docs/bo-008b-operator-handoff.md`, QA JSON, checksums, before/after and footer/tree screenshots, and manual runbook.
- Any deviations from the approved BO-008A visuals, including what was deliberately allowed.
- Test results, skipped historical tests, immutability/preservation proof (old R3 and BO-008A), all open risks.
- Explicit final line: **No remote action, no deployment, no provider requests, no automatic commits. STOP at operator review.**

### Acceptance criteria summary

- [ ] Approved BO-008A tree trunks and credits are present, not replaced by P1.
- [ ] Tracker URL and Website ID match the operator's values, exactly once.
- [ ] Initial pageview is emitted once; `map_loaded` and debounced `map_zoom` behave correctly.
- [ ] Privacy, DNT, outages and no-tracker mode remain safe.
- [ ] Both URLs remain under `jacopopenazzi.it` and assets are served from the VPS rather than R2.
- [ ] Immutable new release package passes checksums and full local QA.
- [ ] Old live R3 stays bit-for-bit intact and rollback remains viable.
- [ ] Manual Swarm update runbook is detailed but **has not been executed**.

**STOP. Human review and manual deployment authorization are separate next steps.**
