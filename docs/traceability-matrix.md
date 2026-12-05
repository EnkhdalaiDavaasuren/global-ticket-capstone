# v1.1 traceability matrix

[CHG-001](change-request-CHG-001.md) · [Baseline specification](../specs/001-v1-baseline/spec.md) · [Group reservation specification](../specs/002-group-reservation/spec.md)

| Requirement | Implementation | Verification | Evidence |
| --- | --- | --- | --- |
| List, search and select events | [React](../client/App.tsx), [event service](../src/services/events.ts) | [UI](../tests/ui/App.test.tsx), [API](../tests/integration/api.test.ts) | [Browser report](browser-test-report.md#v11-session-3-browser-acceptance) |
| Default to one seat and accept 1–5 whole seats | [React](../client/App.tsx), [validation](../src/validation.ts) | [Unit](../tests/unit/validation.test.ts), [UI](../tests/ui/App.test.tsx), [API](../tests/integration/api.test.ts) | [Lab 3 run](../evidence/tests/lab-3-v1.1-local.md) |
| Return 409 and prevent overselling | [Reservation service](../src/services/reservations.ts) | [API](../tests/integration/api.test.ts), [concurrency](../tests/integration/concurrency.test.ts) | [Lab 3 run](../evidence/tests/lab-3-v1.1-local.md) |
| Restore the stored quantity once and reject invalid codes | [Reservation service](../src/services/reservations.ts), [Worker](../src/index.ts) | [API](../tests/integration/api.test.ts), [security](../tests/security/auth.test.ts) | [Browser report](browser-test-report.md#v11-session-3-browser-acceptance) |
| Preserve the one-seat contract and legacy rows | [Migration](../migrations/0002_seat_count_v11.sql) | [Regression](../tests/regression/v1-compat.test.ts), legacy-row D1 verification | [Lab 3 run](../evidence/tests/lab-3-v1.1-local.md), [Lab 2 migration evidence](../evidence/tests/lab-2-v1.1-local.md) |
| Verify changes in pull request CI | [Workflow](../.github/workflows/ci-deploy.yml) | Typecheck, build, and six Vitest projects | [PR #1](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1), [initial successful run](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/45965916635) |

Human review is pending on PR #1.

## Production release 003

| Criterion | Implementation and verification | Result |
| --- | --- | --- |
| AC-001 to AC-003 | HTML, CSS and React entry point with [GET-only smoke](../tests/smoke/smoke.test.ts) | Local production build generated 230,493 bytes. Production smoke pending. |
| AC-004 to AC-006 | Worker health, D1 events and KV config with [GET-only smoke](../tests/smoke/smoke.test.ts) | Local Worker suites passed. Production smoke pending. |
| AC-007 | [Additive migration](../migrations/0002_seat_count_v11.sql) and [CD bookmark](../.github/workflows/ci-deploy.yml) | Local migrations applied. Production bookmark and original reservation verification pending. |
| AC-008 | [React UI](../client/App.tsx) and [browser report](browser-test-report.md) | Prior local browser evidence exists. Production browser checks pending. |
| AC-009 | [CI/CD workflow](../.github/workflows/ci-deploy.yml) and [deployment report](deployment-report.md) | [CI passed for 59be75d](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46828110278). Independent review, protected environment and CD evidence pending. |
