# INC-001 · Events API failed on first production deployment

On December 5, 2026 (Asia/Chita), the first production smoke passed five checks and `GET /api/events` returned 500. The static app and health endpoint worked, but customers could not load events. A read-only D1 schema check confirmed that the application tables were missing. This explained the difference between a healthy Worker process and a working events API. [Original release record](deployment-report.md#first-production-release-result)

The owner applied the approved initial migrations and seed data. The next read-only checks confirmed the migration records, initial event rows and KV keys. All six production GET checks passed. The December 7 smoke run also passed all six against the existing deployment.

The December 7 local rehearsal started with an empty isolated D1 database and reproduced the HTTP 500. The response and structured error log shared the same Request ID. After `npm run db:local`, `npm run db:seed:local` and `npm run kv:seed:local` against that isolated state, the integration suite and Chromium booking journey passed. [Sanitized reproduction evidence](../evidence/incidents/INC-001-session-5.md)

For the next release, capture the D1 recovery bookmark, apply reviewed migrations before deploying the Worker, and verify the events endpoint before tagging. A Worker unit test forces a dependency failure and checks that the resulting 500 and the sanitized log share a generated request ID. This checks diagnostic behavior independently of the post-migration smoke. [Worker regression](../tests/unit/worker-observability.test.ts) · [Release workflow](../.github/workflows/ci-deploy.yml)
