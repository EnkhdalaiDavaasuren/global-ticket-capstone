# Deployment report · v1.1 · Release blocked

December 5, 2026 (Asia/Chita) · Global Event Ticket Reservation System · `feature/v1.1-group-reservation`

The owner approved the Session 4 documents in conversation. [PR #1](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1) was open and blocked on independent review. Its previously published head `59be75d0372fde7b40cf2f5fe1609334e5c3d7cd` passed [GitHub Actions run 46828110278](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46828110278). That run establishes the result for that revision.

The Session 4 implementation commit `47df3b428492496d136c64b6c87d24689f33b163` passed [GitHub Actions run 47492347696](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/47492347696). The production job was skipped on the PR event. The separate [CHG-002 draft PR](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/3) implements the browser test proposed in Lab 0.

## Build and local tests

`npm ci` installed the locked dependencies. Node 22.23.5 and Wrangler 4.166.0 were used for verification. `npm run typecheck` and `npm run build` succeeded. The generated `public/assets/app.js` is 230,493 bytes.

| npm command | Result |
| --- | --- |
| `npm run test:unit` | 15 passed |
| `npm run test:ui` | 5 passed |
| `npm run test:integration` | 3 passed |
| `npm run test:regression` | 1 passed |
| `npm run test:concurrency` | 1 passed |
| `npm run test:security` | 2 passed |

The default local Wrangler state produced an internal error. Applying `npm run db:local` with a fresh temporary persistence directory applied 0001 and 0002 successfully, then `npm run db:seed:local` and `npm run kv:seed:local` populated the test data. The local HTTP suites used this isolated Worker. Earlier local evidence records the migration of a pre-existing synthetic v1.0 row. [Legacy-row evidence](../evidence/tests/lab-2-v1.1-local.md)

All six `npm run smoke` assertions passed through a temporary fetch adapter that routed a synthetic HTTPS origin to the local Worker. The adapter exercised status, response type and body checks against real local responses. End-to-end production HTTPS, routing and bindings remain unverified. [Local Chromium result](browser-test-report.md#v11-session-4-local-browser-acceptance)

## Production verification

| Item | Observed state |
| --- | --- |
| GitHub production environment | The environment endpoint returned HTTP 404. Required reviewers could not be verified. |
| GitHub secrets and URL variable | No entries were returned by the repository secret and variable listing commands. |
| Cloudflare | Wrangler authenticated. D1 did not list `ticket-db` and the Worker deployment lookup returned Cloudflare code 10007 for `global-ticket-capstone`. Repository D1 and KV IDs are placeholders. Existing resources with other names have not been verified as belonging to this capstone. |
| D1 bookmark, migration, legacy reservation | No verified production target or legacy reservation. The CD job is prepared to capture and retain the bookmark before migration. |
| Worker version, production URL and runtime secret | Unavailable. The runtime secret listing reported that the named Worker does not exist. |
| Production smoke and browser | Pending an actual deployment. All production verification is GET-only. |

No production migration, deployment, seed, or reservation mutation occurred. The production release requires independent PR review, a verified protected GitHub environment, and confirmed capstone Cloudflare resources. For a first deployment, provision dedicated D1 and KV resources and establish the baseline separately. If a v1.0 deployment exists elsewhere, verify its actual bindings and a legacy reservation privately before migration. [Recovery plan](rollback-plan.md)
