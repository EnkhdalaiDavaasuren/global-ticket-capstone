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
