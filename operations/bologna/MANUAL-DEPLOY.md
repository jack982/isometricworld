# Operator-only deployment

Codex must not execute this manual, even after authorization. No infrastructure action has been run.

1. Review `manifest/release.json` and verify `sha256sum --check manifest/sha256sums.txt` from the package root. Release ID `__RELEASE_ID__` is a proposed local identifier: the operator must confirm the remote prefix is unused. Any collision or later update requires a new release ID and a new local build, never replacement of existing keys.
2. Follow `manifest/r2-upload-plan.md` on the operator's computer, using a private bucket-scoped R2 profile. Confirm the tile domain's Cloudflare zone is active in the R2 account, attach the custom domain, disable r2.dev, configure GET/HEAD CORS using `operations/cors.template.json`, then verify HTTP/TLS/CORS and three downloaded SHA-256 values. These are manual prerequisites, not locally verified facts.
3. Set `VPS_TARGET` privately to the existing SSH user/host. On the VPS, the operator creates `/srv/bolognaisometrica/releases/__RELEASE_ID__/dist`. Copy from repository root, without `--delete`:

```sh
rsync -av release/__RELEASE_ID__/frontend/dist/ "$VPS_TARGET:/srv/bolognaisometrica/releases/__RELEASE_ID__/dist/"
rsync -av release/__RELEASE_ID__/operations/nginx.conf "$VPS_TARGET:/srv/bolognaisometrica/releases/__RELEASE_ID__/nginx.conf"
rsync -av release/__RELEASE_ID__/manifest/frontend-sha256sums.txt "$VPS_TARGET:/srv/bolognaisometrica/releases/__RELEASE_ID__/frontend-sha256sums.txt"
```

4. The operator verifies, from the VPS release directory: `cd dist` then `sha256sum --check ../frontend-sha256sums.txt`. Check the copied Nginx configuration before switching. No SSH command was executed by Codex.
5. Review the existing Portainer environment: Docker standalone versus Swarm, external network, `websecure` entrypoint and certificate resolver. Use the matching separate template. Pin a reviewed nginx digest if required by local policy. Standalone labels are on the container; Swarm labels are under deploy and require the Swarm provider plus a node carrying these read-only files. Never assume the two templates are interchangeable. No host port is published.
6. In Portainer, the operator pastes the reviewed stack and supplies the existing network/resolver. Do not install Traefik, another Umami, a new hosting platform or a database. Bind mounts are the exact release-versioned directories, read-only.
7. The operator configures frontend DNS/TLS through the existing infrastructure. Public check: `/`, `/bologna`, `/bologna/`, `?at=44.4938,11.343,0.5`, a copied deep-link hash, portrait and landscape, zoom levels, outside coverage, credits and failed-object behavior. Root/slash redirects must preserve query strings. Confirm the production network uses only this release prefix, no legacy region endpoint, no raw GIS and no AI tile.
8. This package has Umami disabled. To enable it later, privately obtain the public HTTPS script URL and website UUID from the existing self-hosted instance, review public env values and rebuild locally under a NEW release ID. Do not put admin credentials in PUBLIC_* or the stack. Browser checks must show one manual pageview and bounded map_loaded/map_zoom events without coordinate query/hash/referrer. There is no share button and no share_clicked event.

The complete infrastructure checklist and official references are in `docs/BO-005I-v2-manual-infrastructure-runbook.md` in the repository. Public smoke tests and acceptance are operator work; local fixtures do not validate R2, DNS, CORS, TLS or the VPS.
