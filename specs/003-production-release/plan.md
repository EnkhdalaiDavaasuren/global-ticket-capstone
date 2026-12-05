# Plan 003 · v1.1 production release

1. Rebuild the React assets with Node 22 and the lockfile. Reverify the six CI suites and local real-browser booking/cancellation.
2. Strengthen production smoke assertions and the existing manual, main-only deployment job. Preserve the D1 bookmark before migration, serialize production releases, and verify the protected environment in GitHub.
3. Confirm real D1 and KV bindings, Cloudflare credentials, runtime secret name, and production origin. Identify the existing legacy reservation privately before any migration.
4. Obtain independent review and passing CI for the release revision. Merge and use the reviewed production gate. Verify the bookmark, migration, Worker and assets, public configuration, and deployment version.
5. Run GET-only smoke and browser verification. Record evidence in the deployment report, traceability matrix, and Wiki. Follow the rollback plan if any stage fails.
