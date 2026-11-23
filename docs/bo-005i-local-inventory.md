# BO-005I local inventory

Node v24.22.3; branch feature/bo-005i-public-preview; HEAD f9e9e61d352b31bbaad12c2950387bf6174c3003. Initially only the v2 task plan was untracked. No film process was found in the required host check. No existing dev server is stopped.

Astro has no SSR adapter or server output: static production build. Existing production metadata lookup fetches legacy R2 at build time; Bologna edition will replace this with an explicit pinned local world input and build only Bologna, without LOCAL_MAP_ROOT. The normal multi-city build remains available. Existing web/dist is protected and will not be replaced.

Approved source: data/bo-006p1-materials/web/regions/bologna, 146 files / 2765060 bytes: 140 tile AVIFs (70 per map/photo layer), four JSON files (world, two content-hashed tile indices, borders), and two additional AVIF previews: 142 AVIFs in total. All files are enumerated in data/bo-005i-local/assets.json.

Exact paths are regions/bologna/data/world.json, data/tiles-map.<hash>.json, data/tiles-photo.<hash>.json, data/borders.<hash>.json, tiles/<map|photo>/<z>/<x>/<y>.avif and preview/bologna-<land|port>.<hash>.avif. The existing viewer uses tile query v=<index hash>; versioning adds releases/<id>/ before regions/bologna without rewriting coordinates or tile content.

The operator-confirmed visual approval is recorded by the new task; historical P1 PENDING metadata and painting FAILED_NO_RETRY evidence remain unchanged. Baseline hashes and old viewer/paint artifacts are pinned in preservation.json; 2530 initial pins, with only six explicit source-edit exceptions.

No external runbook was supplied locally; an operator-only manual will be prepared under docs/BO-005I-v2-manual-infrastructure-runbook.md. DNS, R2 domain/bucket, prefix collision, Traefik network/resolver, Docker mode and Umami values remain operator prerequisites. No credentials are read or used.

## Completed preparation notes

Final static output is release/bo-early-20261121-p1-68dcf8b97751-r3/frontend/dist, not the existing web/dist. Public release is exactly 146 objects: 140 tile AVIFs + 2 preview AVIFs + 4 JSON; 2,765,060 bytes. Initial stale inherited pre-P1 code pins are retained in preservation.json and corrected only to accepted P1 hashes in preservation-current.json. Current gate verifies 2,524 protected files with six deliberate source-edit exceptions; the 351-file approved P1 handoff also verifies independently. See bo-005i-codex-handoff.md for all revisions, failures, commands, checks and operator-only prerequisites.
