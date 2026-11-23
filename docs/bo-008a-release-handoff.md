# BO-008A handoff for review, Umami and later packaging

**READY_FOR_OPERATOR_UMAMI_SETUP: YES · HUMAN_VISUAL_ACCEPTANCE: PENDING.** This is an input handoff, not a new release package or a deployment command authorization.

## Inputs to preserve and consume

- Rollback/current approved artifact: `release/bo-early-20261121-p1-68dcf8b97751-r3/`. Its complete checksum list remains unchanged. Do not edit, copy into, republish or overwrite its prefix.
- New validated source renders: `data/bo-008a-post-launch/derived/piazza-maggiore/{scene,ground,render,height,manifest.json}`. Source/ground came from P1; color and depth reflect the bounded stem fix. Ten source tiles only, same camera/bbox/geoid/coordinate schema.
- New complete candidate viewer assets: **`data/bo-008a-post-launch/web/regions/bologna/`**. Exactly 140 tile AVIFs, two AVIF previews and four JSON files. All indices, coordinates, source notices and native/pyramid sizes have been checked; no AI tile or animation data is active.
- Candidate `world.json`: SHA-256 **`4ca560d09b00c8f493ae8bb9426d7917ca7673cc6cbf85fe5e759af7a974d6cf`**, 3,244 bytes. The geographical render manifest hash remains **`68dcf8b9775174ae2606de4fd9342be0b5859b859902b55f3650cdc9950ffc89`** because the map layout/profile metadata is unchanged. That hash alone does **not** identify the new image content; use the full BO-008A inventory.
- Source changes to carry: `pipeline/src/bologna-tree-trunks.ts`, the modified renderer/render-root guard, `web/src/components/BolognaProjectCredit.astro`, `web/src/lib/bologna-project-credit.ts`, modified MapPage/map integration. Their exact current hashes are in `docs/bo-008a-checksums.json`.
- Proof/QA inputs: `docs/bo-008a-qa.json`, `docs/bo-008a-checksums.json`, `data/bo-008a-post-launch/{trees-qa-v2,tile-qa-v1,export-qa-v1}.json`, `masks/v2/qa.json`, `browser/v5/qa.json` and final engineering logs. Review [implementation](bo-008a-implementation.md), [nine tree pairs](bo-008a-tree-comparison-final.jpg), [viewer poses](bo-008a-viewer-comparison-final.jpg), [credits](bo-008a-credits-browser-v5.png) and [state board](bo-008a-credits-states-final.jpg).

The old BO-005I packager still reads the **P1** asset inventory. Do not invoke it unchanged and silently package the old floating-crown tiles. The next packaging task must explicitly select the verified BO-008A export, incorporate the current footer sources and verify the BO-008A checksums before creating its single new output. No new release directory under `release/` was created by BO-008A.

The static frontend at `data/bo-008a-post-launch/browser-build/v2/` is **diagnostic only**. Its `bo-008a-local-qa-v1` asset prefix is an intercepted fixture ID, not a reserved or deployable release. Do not distribute this build. Its metadata came only from the local candidate; `LOCAL_MAP_ROOT` was not used to bypass production behavior.

## Operator-only Umami preparation

After reviewing the visuals, the operator manually configures website `bolognaisometrica.jacopopenazzi.it` in the existing self-hosted Umami instance and obtains:

```text
PUBLIC_UMAMI_SCRIPT_URL=<public HTTPS tracker URL>
PUBLIC_UMAMI_WEBSITE_ID=<public website UUID>
```

Only public tracker configuration is needed for a future build. Keep admin credentials, tokens, database and private infrastructure values out of the repository, logs, screenshots and chat. The existing optional integration in `web/src/scripts/bologna-analytics.ts` was not rewritten and remained disabled in local builds. No real Umami instance/version, API or event stream was inspected. If the installed version presents a compatibility issue, supply evidence to a separately scoped follow-up rather than guessing a replacement tracker.

The future single release must combine the human-accepted tree/credit work and these public values, choose a genuinely new version prefix, validate it locally, and retain R3 as rollback. It must not reuse R3's objects or write into any previous prefix. No service or hosting change is part of this task.

## Existing environment, from operator instructions only

Frontend is `https://bolognaisometrica.jacopopenazzi.it/bologna/`; tile origin stays **`https://tiles.bolognaisometrica.jacopopenazzi.it` served by the VPS**. The operator reports Hetzner, Traefik v2.11, Docker Swarm, `traefik-public`, Portainer and Aruba DNS. None was contacted or modified. Historical R3 package subdirectories named `r2-public` are used only as local byte provenance; they do not authorize a new R2 upload or migration.

The later packaging/deployment task must reflect that existing environment. BO-008A supplies no new SSH/scp/rsync, Portainer, Docker remote, DNS, R2 or Umami API execution. The operator remains responsible for setup, public smoke tests, release switch and rollback.

## Local verification and replay

From the repository root:

```sh
source /home/jacopo/.nvm/nvm.sh
nvm use 24
node --import tsx docs/bo-008a-finalize.ts
git diff --check
```

This is read-only after freeze. It verifies the whole new handoff inventory, R3 checksum entries, 349 unchanged P1 paths plus two archived source originals, and 2,998 unrelated initial pins. Full generation commands are in the implementation report. Most generators are exclusive and intentionally refuse existing output paths: reproduce in a fresh isolated checkout/environment, never delete old evidence to make them run. Browser capture servers were temporary and are closed; no current production-preview server is advertised.

**CREDITS: PASS · TREE_TRUNKS: PASS · REGRESSIONS: PASS.** The height pass is intentionally **not byte-identical**: 99 changed pixels across eight tiles, all within visible-stem masks and the stated filter margins; buildings/terrain/crowns remain fixed. Human acceptance remains pending. **REMOTE_ACTIONS: 0 · DEPLOYMENT: NOT_PERFORMED · COMMIT: NOT_PERFORMED.**
