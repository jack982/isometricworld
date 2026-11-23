# BO-008A review update — credits revision 1

The operator explicitly approved the tree fix: **TREE_VISUAL_ACCEPTANCE: APPROVED**. Its renderer, trunk helper and all candidate scene/render/height/export files remain unchanged; 209 approved pins were verified. No tree rerender occurred.

The requested footer revision removes the redundant `Source` / `Made by Dmytro Krasun` entries from the public Bologna footer, including its static error fallback. Upstream authorship remains in the shared “Based on Isometric World by Dmytro Krasun (MIT)…” credit. OSM, municipal, vegetation, Copernicus and appearance/licence notices remain intact. Other editions retain their existing footer.

Jacopo's link is now **`https://www.jacopopenazzi.it/?utm_source=bolognaisometrica`**. The existing bare upstream project URL, `https://github.com/krasun/isometricworld`, was preserved as found in the working tree; it was not reverted to the older task's query-string form. The existing URL contract test was updated accordingly.

Changed for this revision: `web/src/components/MapPage.astro`, `web/src/scripts/map.ts`, `web/src/lib/bologna-project-credit.ts`, and the existing credit URL assertions in `docs/bo-008a.test.ts`. Earlier reports, proofs and checksum inventories remain historical evidence. Current source/evidence hashes are in [the revision manifest](../data/bo-008a-credits-r1/manifest.json), with original pre-edit files under `before/`.

Validation: web TypeScript, `git diff --check`, **11/11 targeted tests**, and **10/10 browser state/link checks** passed. Static, loaded, HTTP-error and wrong-region states were checked on desktop and mobile. Video link activation retained the campaign parameter. Dataset/licence notices remained visible, the redundant entries were absent, and there were zero external requests. See [revision QA](../data/bo-008a-credits-r1/qa.json).

The local preview at **http://127.0.0.1:4388/bologna/** now serves the rebuilt footer and the same approved tree assets. Only the previously task-owned Node preview process was replaced; no Astro dev server, R3 release, deployed service or infrastructure configuration was changed. The build and review-server files are isolated in `data/bo-008a-credits-r1/`.

For the later authorized packaging task, use this footer revision with the approved BO-008A tree export. The previous full-source checksum manifests describe the earlier footer contract; do not rewrite them to conceal intentional changes. Umami setup/deployment remains manual and unperformed. No commit or push was made. The revised credit layout awaits the operator's visual review.
