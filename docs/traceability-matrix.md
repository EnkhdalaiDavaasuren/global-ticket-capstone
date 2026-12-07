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

GitHub reports PR #1 merged. An independent approving review was not verified.

## Production release 003

| Criterion | Implementation and verification | Result |
| --- | --- | --- |
| AC-001 to AC-006 | HTML, CSS, React, Worker health, D1 events and KV configuration with [GET-only smoke](../tests/smoke/smoke.test.ts) | Six checks passed against the existing deployment on December 7. |
| AC-007 | [Additive migration](../migrations/0002_seat_count_v11.sql) and [CD bookmark](../.github/workflows/ci-deploy.yml) | Local migrations and the legacy row rehearsal passed. The first production DB had no legacy reservation. The actual migration bookmark is unverified. |
| AC-008 | [React UI](../client/App.tsx) and [browser report](browser-test-report.md) | Session 4 production desktop/mobile search passed. Session 5 local Chromium acceptance passed. [Deployment report](deployment-report.md#first-production-release-result) |
| AC-009 | [CI/CD workflow](../.github/workflows/ci-deploy.yml) and [deployment report](deployment-report.md) | [CI passed for 59be75d](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46828110278). Independent review, protected environment and CD evidence pending. |

## Session 5 assignment verification

| IDs | Evidence |
| --- | --- |
| FE-01–03, FE-08, FE-11–12, FE-14–16 | [Local Chromium](browser-test-report.md) and [production browser results](deployment-report.md#first-production-release-result). Empty-result behavior was verified locally. |
| FE-04–07, FE-09–10, FE-13 | [React UI suite](../tests/ui/App.test.tsx) for form validation, 409 feedback, disabled submit and text escaping. |
| BE-01–04, BE-07–08 | [Local HTTP security tests](../tests/security/auth.test.ts) and [missing runtime secret test](../tests/unit/worker-observability.test.ts). The [integration suite](../tests/integration/api.test.ts) creates fixtures through the authorized admin endpoint. |
| BE-05–06, BE-09 | [Integration](../tests/integration/api.test.ts) and [concurrency](../tests/integration/concurrency.test.ts). |
| BE-10, OPS-01–02 | [Safe 500 test](../tests/unit/worker-observability.test.ts), [INC-001](incident-report.md), and [local verification](../evidence/tests/session-5-local.md). |
| OPS-03–06 | [Release preflight](deployment-report.md#session-5-release-preflight--december-7-2026). Production smoke covers the existing deployment. Protected deployment and a tag tied to the deployed SHA remain pending. |
