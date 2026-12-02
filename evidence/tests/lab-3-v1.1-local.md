# Lab 3 local verification

December 2, 2026 (Asia/Chita) · `global-ticket-capstone` · `feature/v1.1-group-reservation` · [CHG-001](../../docs/change-request-CHG-001.md)

Tested the implementation from `312172e18a8b0e272317a6661b64cffd632a1f81` with the Session 3 integration assertions on Node 22.23.5 and Wrangler 4.166.0.

| Check | Observed result |
| --- | --- |
| `npm run typecheck` | Worker, React and test TypeScript checks passed. |
| `npm run build` | esbuild generated the production React bundle. The first sandboxed attempt encountered a Windows directory-access error. |
| `npm run test:unit` and `npm run test:ui` | 15 unit and 5 UI tests passed. |
| `npm run db:local`, `npm run db:seed:local`, `npm run kv:seed:local` | Both migrations applied, two event rows were seeded, and KV was seeded in isolated local storage. |
| `npm run test:integration` | 3 passed. Invalid quantities 0, 6 and 2.5 returned 400. Unknown events returned 404 and insufficient inventory returned 409. |
| `npm run test:regression` | 1 passed. Single-seat receipt and event response remained compatible. |
| `npm run test:concurrency` | 1 passed. Two simultaneous three-seat requests for five seats produced one 201 and one 409. |
| `npm run test:security` | 2 passed. Unauthorized admin calls returned 401. Wrong and repeated cancellation codes returned 404. |
| Headless Chrome and read-only SQLite | Booking and cancellation restored inventory from 100 to 97 to 100. The stored SHA-256 hash matched the browser receipt code. [Browser report](../../docs/browser-test-report.md#v11-session-3-browser-acceptance) |

The Vitest commands used `--configLoader runner` on Windows. The HTTP suites targeted an isolated local Worker at port 8793. The legacy-row migration check is recorded in [Lab 2 evidence](lab-2-v1.1-local.md).
