# BO-005I v2 — operator-only infrastructure runbook

Codex prepares files locally and never executes the remote operations in this document, even after authorization. No login, bucket, token, DNS record, upload, SSH session, Portainer update, Umami website or deployment was performed. Frontend: **https://bolognaisometrica.jacopopenazzi.it**. Proposed tile host: **https://tiles.bolognaisometrica.jacopopenazzi.it**. The accepted scope is Piazza Maggiore and surroundings, using the unchanged approved procedural visual. This is not a whole-city release.

## 1. Local handoff and immutable release

Review `docs/bo-005i-codex-handoff.md`, the QA JSON and local package `release/bo-early-20261121-p1-68dcf8b97751-r3/`. From the package root, the operator runs `sha256sum --check manifest/sha256sums.txt`. Public R2 objects are only `r2-public/releases/<id>/regions/bologna/`: **140 tile AVIFs, two preview AVIFs, four JSON files**. All 146 objects, MIME types, byte sizes, SHA-256 and Cache-Control are enumerated in `manifest/release.json`. GIS inputs, reports, logs, source code, screenshots, administrative templates and credentials are excluded from R2 public storage.

The release ID is proposed locally, not remotely reserved. Before any upload, verify the prefix is absent and coordinate a single operator writer. An error is not evidence of an empty prefix. A collision, later edit or analytics enablement requires a new ID and a new build; do not replace immutable keys. No mutable `world.json` alias is used. Preserve all previous dist versions and R2 prefixes for rollback.

## 2. DNS / Cloudflare / R2 — operator computer and dashboards only

Privately record DNS provider, authoritative nameservers and Cloudflare zone state in a copy of `bo-005i-operator-values.template.md`. Confirm the tile hostname can be attached to the intended R2 account's zone. Do not assume an existing VPS/Traefik hostname implies the R2 custom domain is available. Cloudflare describes public custom-domain requirements and distinguishes them from development `r2.dev` access in [Public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/). Use the custom domain, not r2.dev.

The operator creates/selects a dedicated public asset bucket and a bucket-scoped credential profile on their own computer; no credentials are copied to VPS frontend containers, browser code or repository. Consult the current [R2 CLI guide](https://developers.cloudflare.com/r2/get-started/cli/) for the S3-compatible endpoint and region `auto`. Codex does not configure that profile or run AWS/rclone/wrangler against any endpoint. A private GIS bucket is optional post-launch; never make source GIS public to satisfy this release.

Connect the chosen tile custom domain and verify TLS. Apply the GET/HEAD CORS policy from `operations/cors.template.json`, allowing the exact frontend origin. The JSON file is the dashboard-style rules array; AWS S3 put-bucket-cors expects a `CORSRules` wrapper, so do not paste the bare array into that API. The policy is not applied by Codex. Follow [R2 CORS](https://developers.cloudflare.com/r2/buckets/cors/) and recheck cached headers after changes.

Follow the package's exact **manual** `manifest/r2-upload-plan.md`. It supplies one `aws s3 cp` command per actual object, with `image/avif` or `application/json`, `public,max-age=31536000,immutable`, and checksum metadata. The plan also includes recursive listing, three `head-object` commands and three HTTPS download/SHA-256 checks covering metadata, a native map tile and a preview. The operator compares all 146 keys/sizes and independently downloads samples; an ETag is not a SHA-256 check.

Operator verification examples after upload:

```sh
# Public values only; replace RELEASE_ID with the verified unused ID actually uploaded.
curl --fail --head -H 'Origin: https://bolognaisometrica.jacopopenazzi.it' \
  'https://tiles.bolognaisometrica.jacopopenazzi.it/releases/RELEASE_ID/regions/bologna/data/world.json'
```

Check HTTPS validity, exact Access-Control-Allow-Origin, Content-Type and immutable cache headers. Test actual browser JSON fetch and tile canvas behavior from the frontend origin. Do not equate successful curl downloads with correct browser CORS. Local QA uses explicit fixtures and cannot validate these services.

## 3. Existing Hetzner VPS / Portainer / Traefik

No new frontend platform or server runtime is required: the generated Astro frontend is static HTML/CSS/JS. Reuse the existing VPS and Traefik. Privately verify SSH target, Docker mode, external network, HTTPS entrypoint, certificate resolver and previous stack/version.

On the VPS, the operator creates `/srv/bolognaisometrica/releases/<id>/dist`. From the operator computer, copy the package frontend, Nginx config and frontend checksum file using the exact `rsync -av` commands in `operations/MANUAL-DEPLOY.md`; no `--delete` is used. Verify hashes on the VPS before switching any mounts. Codex never opens SSH or transfers files.

For Docker standalone, use `operations/portainer-stack.template.yml`: nginx:stable-alpine, read-only release mounts, internal port 80, no host port publication, existing external network, router/service `bolognaisometrica`, fixed frontend Host rule, TLS and resolver placeholder. Match the actual resolver and entrypoint; optionally pin a reviewed image digest. Portainer's stack workflow is documented in [Add a stack](https://docs.portainer.io/user/docker/stacks/add); container routing labels in [Traefik Docker](https://doc.traefik.io/traefik/reference/routing-configuration/other-providers/docker/).

For Swarm, use the separate `portainer-swarm.template.yml`. Labels are under deploy, the Traefik Swarm provider and external overlay network must already exist, and bind-mounted files must be present on the scheduled node. The template deliberately requires a release-labelled node; the operator supplies/validates placement rather than letting an arbitrary node mount an empty directory. See [Traefik Swarm](https://doc.traefik.io/traefik/reference/routing-configuration/other-providers/swarm/). Do not deploy the standalone template into Swarm unchanged.

The Nginx config redirects `/` and `/bologna` to `/bologna/` with query preservation. Unknown routes return 404 instead of another city; HTML has short/revalidation caching, while hashed `_astro` assets are immutable. The static frontend is kept separate from R2 public objects. No Worker, SSR service, host port, new Traefik installation or Umami installation is introduced.

## 4. Optional existing Umami

The packaged local build has both Umami fields empty. If analytics is wanted later, the operator adds a website to the existing self-hosted instance, obtains the **public** HTTPS script URL and website UUID and verifies the installed tracker supports explicit payload tracking. See [Add a website](https://docs.umami.is/docs/add-a-website) and [Collect data](https://docs.umami.is/docs/collect-data).

Set both `PUBLIC_UMAMI_SCRIPT_URL` and `PUBLIC_UMAMI_WEBSITE_ID` during a new local build with a new release ID; neither field is an admin credential. Do not inject runtime admin tokens. Integration disables automatic tracking and sends one explicit sanitized pageview plus one `map_loaded`, with debounced `map_zoom`; there is no real share button, so no share event. Payload URL is fixed `/bologna/`, without coordinate query/hash or referrer, distinct user IDs or trails. DNT and script-load failure leave the map usable. Review the [tracker configuration](https://docs.umami.is/docs/tracker-configuration) and [payload API](https://docs.umami.is/docs/tracker-functions). Operator validates actual self-hosted events and absence of duplicate automatic pageviews before acceptance. Local stub tests are not an Umami service test.

## 5. Public acceptance, rollback and stop

The operator checks frontend/tile DNS and certificates; `/`, both Bologna slash forms, query/hash deep links, overview/medium/close zoom, pointer and physical touch, outside-coverage notice, partial-area/monument disclaimer, visible OSM/municipal/Copernicus/appearance credits, console/network errors and all release URLs. No legacy fallback, AI tile, missing required metadata, secret, new geometry, animated traffic or telemetry flood should appear. Verify screenshots against the approved procedural candidate.

Rollback is operator-only and independent: restore a previous frontend mount/config in Portainer; keep old R2 prefixes available and use the frontend version that embeds the selected immutable prefix. If choosing an older R2 prefix with a new frontend build, use a new frontend release and test it first. Never edit/delete versioned objects or pretend a modified world.json is the previous release. See `operations/MANUAL-ROLLBACK.md`.

**Codex stops at READY_FOR_OPERATOR_MANUAL_DEPLOYMENT or a precise local blocker. Public publication, switch, smoke tests and rollback are not executed by Codex.**
