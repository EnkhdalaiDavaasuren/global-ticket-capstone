# Deployment report · v1.1 · First deployment verified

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

## Initial production preflight

| Item | Observed state |
| --- | --- |
| GitHub production environment | The environment endpoint returned HTTP 404. Required reviewers could not be verified. |
| GitHub secrets and URL variable | No entries were returned by the repository secret and variable listing commands. |
| Cloudflare | Wrangler authenticated. D1 did not list `ticket-db` and the Worker deployment lookup returned Cloudflare code 10007 for `global-ticket-capstone`. Repository D1 and KV IDs are placeholders. Existing resources with other names have not been verified as belonging to this capstone. |
| D1 bookmark, migration, legacy reservation | No verified production target or legacy reservation. The CD job is prepared to capture and retain the bookmark before migration. |
| Worker version, production URL and runtime secret | Unavailable. The runtime secret listing reported that the named Worker does not exist. |
| Production smoke and browser | Pending an actual deployment. All production verification is GET-only. |

No production migration, deployment, seed, or reservation mutation occurred during initial Session 4 verification. [Recovery plan](rollback-plan.md)

## First deployment preparation

The project owner confirmed a first deployment in the connected Cloudflare account. Wrangler created the empty D1 database `ticket-db` and KV namespace `global-ticket-capstone-app-kv`. The [Wrangler configuration](../wrangler.jsonc) binds them as `DB` and `APP_KV`.

`npm run typecheck`, `npm run build`, and `npx wrangler deploy --dry-run` passed with the new bindings. The new database returned a Time Travel bookmark during the setup check. The release job must capture a fresh bookmark immediately before migration. Wrangler's remote migration listing initialized its tracking table and listed both application migrations as pending. A read-only KV listing confirmed zero keys. No application migration or seed ran.

There is no existing production v1.0 reservation to verify in the new database. Retain the local legacy-row scenario as evidence of migration compatibility. The production workflow still needs a verified pre-migration bookmark, the two reviewed migrations, and approved initial D1/KV data for the first release. The runtime secret, deployment URL, production browser checks and smoke results remain pending.

At the start of first-deployment setup, [PR #1](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1) still required independent review and the GitHub production environment was unavailable. [CI passed for the revision that included CHG-002](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/47493057489).

## First production release result

| Item | Observed result |
| --- | --- |
| Release path | Manual Cloudflare deployment by the repository owner on December 5, 2026 (Asia/Chita). No protected CD run or independent PR review was recorded. |
| GitHub | PR #1 merged at `fed8666fd76c40bd611730666656597b06d86f5d`. [Main CI passed](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/47493793538). The deployed artifact's exact Git SHA was not captured. |
| Worker | [Production website](https://global-ticket-capstone.js123456.workers.dev). Wrangler listed `e3fc239b-ca8d-4fbd-8e04-47a0c1c3f5ce` at 100% on the latest deployment. |
| Initial production smoke | Five passed. `GET /api/events` returned 500, and a read-only schema query confirmed the application tables were absent. |
| D1 and KV | After the owner applied migrations and seeds, read-only queries confirmed both migration records, two events, and the `config` and `announcement` KV keys. There was no pre-existing production v1.0 reservation. The bookmark retained for the actual migration was not independently verified. |
| Runtime secret | Wrangler listed the `ADMIN_TOKEN` name. |
| Final production smoke | `npm run smoke` passed all six GET checks for health, events, config, HTML, CSS and JavaScript. |
| Production browser | Chromium 153.0.8010.12 rendered React and filtered event titles at 1280 px and 390 px. The HTML, JS, CSS, events and config requests returned 200 on the same origin, with no console errors or horizontal overflow. [Desktop search](../evidence/browser/production-search.png) · [Mobile search](../evidence/browser/production-mobile.png) |

Production verification used GET requests only. The initial events failure demonstrates why the D1 schema and initial data should be ready before the first Worker deployment.

## Session 5 release preflight · December 7, 2026

`npm run smoke` passed all six read-only tests against the existing HTTPS deployment. The production artifact's exact source SHA remains unverified. GitHub reports PR #1 and PR #3 merged, with main at `fed8666fd76c40bd611730666656597b06d86f5d` at preflight. The production environment lookup returned HTTP 404 and the remote did not list a `v1.1.0` tag. The observed smoke applies to the existing deployment. CHG-003 remains a separate release candidate pending the protected release checks.
