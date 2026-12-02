# Session 3 AI-assisted code review

Reviewed [PR #1](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1) at `1c23ead1fb0dbd6d37c28dbd00d51c02cefc1184` against the [constitution](../.specify/memory/constitution.md) and [CHG-001](change-request-CHG-001.md).

The React quantity field defaults to one and the success path refreshes D1-backed inventory. The typed client parses response shapes, and the Worker validates JSON and quantities before mutation. Prepared statements condition the D1 batch on available inventory and active reservation state. Migration 0002 defaults legacy rows to one seat. Cancellation matches a stored hash, and request logging records operational metadata. Existing tests and browser evidence cover these paths. [Traceability](traceability-matrix.md)

| Severity | Finding | Suggested correction and verification |
| --- | --- | --- |
| Medium, release risk | [Cancellation restore](../src/services/reservations.ts#L27) uses the stored quantity, while the baseline Worker restores exactly one. Rolling back to that Worker with active group bookings can leave inventory understated. | Follow the [rollback plan](rollback-plan.md). In a release rehearsal, create and cancel a five-seat active reservation using the rollback candidate and verify that all five seats return. |
| Low, coverage | [Concurrency suite](../tests/integration/concurrency.test.ts#L5) races two bookings. [API cancellation coverage](../tests/integration/api.test.ts#L25) verifies replay sequentially. The two checks leave simultaneous cancellation untested. | Add a local D1 check that races two cancellations of one group booking. Expect one 200, one 404, and exactly one inventory restoration. |
| Low, test type safety | The [HTTP test helper](../tests/helpers/http.ts#L13) returns JSON bodies typed as `any`. A misspelled field still typechecks. | Parse responses as `unknown` and narrow them with typed response checks. Verify that an unexpected receipt shape fails clearly in the integration tests. |

The independent human review is pending.
