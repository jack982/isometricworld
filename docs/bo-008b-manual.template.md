# BO-008B manual update — UNEXECUTED

Operator only. Codex has built/tested local files; none of these remote commands has been run.
Existing deployment: Hetzner single-node Docker Swarm; stack `bolognaisometrica`, service
`bolognaisometrica_web`, Traefik v2.11, overlay `traefik-public`, entrypoint `websecure`,
resolver `leresolver`, node `docker-ce-ubuntu-8gb-nbg1-1`. Both hosts use this VPS.

Release: `__RELEASE_ID__`.
Release manifest SHA-256: `__MANIFEST_SHA256__`.
Rollback: `bo-early-20261121-p1-68dcf8b97751-r3` (R3).
Public payload: 146 files / 2,768,289 bytes = 140 tile AVIFs, 2 preview AVIFs, 4 JSON.
Frontend: 14 files (check actual manifest); package count is the checksum line count plus one.
The name `r2-public` is only a local directory name. No R2 service is involved.

```
release/__RELEASE_ID__/
  frontend/dist/                       # frontend bind source
  r2-public/releases/__RELEASE_ID__/regions/bologna/  # public assets
  manifest/{release.json,sha256sums.txt,frontend-sha256sums.txt}
  operations/                          # NOT served publicly
  MANUAL-DEPLOY-BO-008B.md               # NOT served publicly
```

## 1. On local Fozzie: verify before any transfer

```bash
cd /home/jacopo/projects/isometricworld
REL='__RELEASE_ID__'
PKG="$PWD/release/$REL"
test -d "$PKG/frontend/dist" && test -d "$PKG/r2-public/releases/$REL"
(cd "$PKG" && sha256sum --check manifest/sha256sums.txt)
printf '%s  %s\n' '__MANIFEST_SHA256__' "$PKG/manifest/release.json" | sha256sum --check -
(cd "$PKG/frontend/dist" && sha256sum --check ../../manifest/frontend-sha256sums.txt)
wc -l "$PKG/manifest/sha256sums.txt"
find "$PKG/frontend/dist" "$PKG/r2-public" -type f | wc -l
```

Review release.json objects/sizes/MIME/cache policies, QA and accepted screenshots. Public
roots contain only frontend and the 146 allowlisted assets, no secrets/raw GIS/DEM/prompts/logs.
The script URL and Website ID below are public identifiers, not admin credentials.

## 2. Operator SSH: read-only checks first

Set the existing SSH host alias privately. Never paste credentials into reports.

```bash
VPS='REPLACE_WITH_EXISTING_SSH_ALIAS'
ssh "$VPS" 'hostname; docker info --format "{{.Swarm.LocalNodeState}}"; docker node ls; docker service ps bolognaisometrica_web; docker service inspect bolognaisometrica_web --format "{{json .Spec.TaskTemplate.ContainerSpec.Mounts}}"; docker network inspect traefik-public --format "{{.Driver}} {{.Scope}}"; df -h /srv/bolognaisometrica; docker service inspect bolognaisometrica_web --format "{{json .Spec.Labels}}"'
```

Verify expected single node, Swarm, overlay, running old tasks, both host router rules,
`websecure` and `leresolver`; available disk space must exceed package size plus safety margin.
Export the CURRENT stack YAML from Portainer to local `live-before.yml`. Record exact OLD
frontend and tile bind sources/targets, separate Nginx config source/target, image, networks,
labels, placement and replicas. Save the export and service inspection as rollback evidence.
STOP if the live stack differs from the stated topology or the two served roots are ambiguous.

The repository's historical Swarm template uses service `bolognaisometrica`, one frontend
mount and a release-local config, with placeholders and no tile host. It is NOT authoritative
for the running service `web`. Do not deploy it. See operations/template-discrepancies.md.

## 3. Operator transfer: exclusive destination, no overwrite and no --delete

Run from Fozzie with the variables from step 1–2 still set:

```bash
ssh "$VPS" "test -d /srv/bolognaisometrica/releases && mkdir /srv/bolognaisometrica/releases/$REL"
# STOP if mkdir fails; do not resume or overwrite an existing release directory.
rsync -av --ignore-existing "$PKG/" "$VPS:/srv/bolognaisometrica/releases/$REL/"
ssh "$VPS" "cd /srv/bolognaisometrica/releases/$REL && sha256sum --check manifest/sha256sums.txt"
ssh "$VPS" "cd /srv/bolognaisometrica/releases/$REL/frontend/dist && sha256sum --check ../../manifest/frontend-sha256sums.txt"
```

Any transfer/hash failure is a STOP. Retain evidence and directory; investigate rather than
silently retrying into it. Coordinate a single writer. Never delete either old/new releases.

## 4. Operator Portainer: change ONLY two existing bind mount sources

Using the actual container targets from live-before.yml (not fixture examples):

```bash
python3 "$PKG/operations/bo-008b-mounts.py" live-before.yml live-after.yml \
  --id "$REL" --frontend-target '/REPLACE_WITH_ACTUAL_FRONTEND_TARGET' \
  --tiles-target '/REPLACE_WITH_ACTUAL_TILES_TARGET'
cat live-after.yml.diff
docker compose -f live-after.yml config --quiet
```

The local helper requires Python 3 + PyYAML, handles short/long bind syntax, refuses unknown,
ambiguous or writable mounts and changes exactly two source strings. Its outputs are exclusive.
The generated diff against the EXPORTED LIVE YAML is the authoritative before/after diff.
The enclosed patch is a schema example, not live YAML or a deployable replacement.

Expected source changes (keep container targets and `ro`):

```diff
 services:
   web:
     volumes:
-      - OLD_RECORDED_FRONTEND_SOURCE:ACTUAL_FRONTEND_TARGET:ro
+      - /srv/bolognaisometrica/releases/__RELEASE_ID__/frontend/dist:ACTUAL_FRONTEND_TARGET:ro
-      - OLD_RECORDED_TILES_SOURCE:ACTUAL_TILES_TARGET:ro
+      - /srv/bolognaisometrica/releases/__RELEASE_ID__/r2-public:ACTUAL_TILES_TARGET:ro
```

Compare live-before/live-after: separate Nginx config mount, both host rules, image, service
key `web`, stack name, labels, Traefik v2.11, external overlay `traefik-public`, `websecure`,
`leresolver`, placement on `docker-ce-ubuntu-8gb-nbg1-1`, replicas and all other settings must
be unchanged. Verify that existing Nginx serves `/releases/ID/...` relative to the tile bind
root and frontend relative to its bind root, with the header policies below. If not, STOP
and request separate configuration review; do not silently change config or mount targets.
In Portainer edit the EXISTING stack `bolognaisometrica`, review the two-source diff, then
operator manually applies its update. No new stack, host port, Traefik or DNS changes.

## 5. Operator after deployment: smoke and headers

```bash
ssh "$VPS" 'docker service ps bolognaisometrica_web; docker service logs --tail 100 bolognaisometrica_web'
SITE='https://bolognaisometrica.jacopopenazzi.it'
TILES='https://tiles.bolognaisometrica.jacopopenazzi.it'
curl --fail --show-error --head "$SITE/bologna/"
curl --fail --show-error --head -H "Origin: $SITE" "$TILES/releases/$REL/regions/bologna/data/world.json"
curl --fail --show-error --head -H "Origin: $SITE" "$TILES/releases/$REL/regions/bologna/tiles/map/8/-2/-2.avif"
# Download and independently check one JSON, AVIF and preview against release.json SHA-256.
# Check ALL URLs/objects, rather than assuming a successful world.json implies complete tiles.
```

Expected HTML Content-Type text/html and Cache-Control no-cache (or explicit revalidation).
Hashed `_astro` files and versioned AVIF/JSON: public,max-age=31536000,immutable.
Tiles: image/avif; metadata: application/json. Both HTTPS certificates valid. Cross-host
GET/HEAD responses allow `https://bolognaisometrica.jacopopenazzi.it` via
Access-Control-Allow-Origin; if echoing origins include Vary: Origin. CORS headers must be
present on assets and JSON. No live header policy was inspected by Codex.

In browser check `/`, `/bologna`, `/bologna/`, query/hash deep links, approved trees and footer,
all source notices, coverage warning outside the sparse area, mouse zoom/pan and physical
mobile touch, console/network errors, AVIF decoding and canvas CORS. All asset URLs must use
`__RELEASE_ID__`, with no R3 or unversioned fallback. Compare approved/new local review sheet.

## 6. Operator intentional live Umami smoke ONLY

Public build settings embedded in this static frontend:

```dotenv
PUBLIC_UMAMI_SCRIPT_URL=https://analytics.cutero.app/script.js
PUBLIC_UMAMI_WEBSITE_ID=86da8e95-c5e5-451b-98d0-3c5534f6e659
PUBLIC_BOLOGNA_TILES_ORIGIN=https://tiles.bolognaisometrica.jacopopenazzi.it
PUBLIC_BOLOGNA_RELEASE_ID=__RELEASE_ID__
```

Docker runtime environment does not change the built frontend. Operator verifies the existing
Umami website permits `bolognaisometrica.jacopopenazzi.it` and the installed tracker supports
explicit object payloads (v2+ docs). No instance version was assumed or fetched. Only for this
intentional test browser session disable DNT/adblock if desired. Direct, root-redirect and
deep-link visits should each send exactly one pageview + one map_loaded after successful map
readiness; continuous wheel/pinch emits one map_zoom after the gesture settles (800 ms).
No initialization zoom event. Inspect dashboard and browser request count for duplicates.
Both auto-track=false and auto-pageview=false are set: all automatic tracking is disabled,
including clicks/path tracking, while explicit sanitized object payloads send events.
No query/hash, coordinates, referrer, replay or distinct user ID is added to event payloads.
Adblock/DNT intentionally suppress analytics without breaking the map. Scripts blocked,
missing globals, rejected sends and load delays are tolerated; after 10 s loading timeout
this visit drops analytics. Real delivery, server behavior and its independently managed
retention/security configuration are NOT_TESTED by Codex. No admin token is needed here.

## 7. Rollback / stop

STOP or operator-roll back for missing/404 tiles, metadata mismatch, missing credits, browser
errors, broken mobile navigation, mixed release IDs or uncontrolled duplicate analytics.
Restore the EXACT TWO OLD source paths saved in live-before.yml in the existing Portainer
stack (R3 frontend and R3 tile payload). Do not guess old paths from the historical template;
verify they actually contain R3. Leave config/labels/network/resolver untouched. After the
operator update check service tasks/logs, both HTTPS hosts, R3 world and tile keys and visible
credits. Keep all old/new package directories and manifests intact.

DNS/TLS, Hetzner/Swarm runtime, production Nginx/CORS/cache/network, real Umami version/event
delivery and physical mobile devices: NOT_TESTED. Local mocks are not production evidence.

No remote action, no deployment, no provider requests, no automatic commits. STOP at operator review.
