# Operator-only rollback

Codex never executes rollback. Do not delete any release, R2 key, previous dist or source snapshot.

- Frontend rollback: in existing Portainer, restore the previous reviewed release's dist/config bind mounts and stack configuration. Each frontend embeds its own immutable R2 prefix. Verify its checksum file and public route before declaring restoration. Keep the current release available for diagnosis.
- Tile rollback: immutable keys cannot be edited to masquerade as another release. Restore a frontend that embeds the earlier validated R2 release, or prepare a NEW frontend release pointing at a still-available earlier asset prefix and test it first. No mutable world alias is used here; do not overwrite world.json under an existing version prefix.
- Analytics: optional. Revert to the previous no-analytics frontend if configuration or tracking is wrong. Do not modify/delete the existing Umami service or history.
- DNS/TLS rollback, if needed, is a separate operator action using the recorded prior DNS/Traefik settings. Verify HTTPS, credits, zoom/deep links and object hashes afterward. Record decisions privately; credentials never enter repository logs.

Neither rollback path needs raw GIS data. Optional private R2 GIS archival is post-launch, operator-only and outside the public package.
