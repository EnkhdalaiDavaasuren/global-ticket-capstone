# Review 4 submission · Session 3

December 2, 2026 (Asia/Chita) · `global-ticket-capstone` · `feature/v1.1-group-reservation`

| Deliverable | Result or evidence |
| --- | --- |
| Approved scope | [CHG-001](change-request-CHG-001.md), [specification](../specs/002-group-reservation/spec.md), [plan](../specs/002-group-reservation/plan.md), [tasks](../specs/002-group-reservation/tasks.md) |
| TypeScript and React build | Typecheck and production bundle passed. [Local evidence](../evidence/tests/lab-3-v1.1-local.md) |
| Unit, UI, integration, regression, concurrency, security | 27 tests passed across the six projects. [Local evidence](../evidence/tests/lab-3-v1.1-local.md) |
| Browser and D1 inventory | Chrome and D1 agreed on 100 → 97 → 100. HTTP 409 left the two-seat fixture unchanged. [Browser report](browser-test-report.md#v11-session-3-browser-acceptance) |
| D1 migration and backward compatibility | Both migrations applied locally. The earlier upgrade rehearsal verified that an active v1.0 row remained active with one seat and could be cancelled. [Lab 2 upgrade rehearsal](../evidence/tests/lab-2-v1.1-local.md) |
| Feature PR and CI | [PR #1](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1) and its [checks](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1/checks) |
| Controlled CI failure and correction | [Closed experiment PR #2](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/2) and [failure analysis](ci-failure-report.md) |
| Traceability and Wiki | [Traceability matrix](traceability-matrix.md), [testing lessons](../wiki/testing-lessons.md), [CI lessons](../wiki/ci-cd-lessons.md) |
| Human code review | Pending on PR #1. GitHub branch protection requires one approving review and a successful `ci` check. |
| AI-assisted code review | [Session 3 findings](session-3-code-review.md) |
| Obsidian Wiki check | Opened the configured `wiki/` vault, checked the contents of all six Session 3 notes, and confirmed that Obsidian resolved eight internal links from the index. |

For the live demonstration, open the seeded local app, search for the concert, book three seats, and cancel using the receipt fields. The inventory should drop by three after booking and return to its original value after cancellation. The report records the actual browser responses and D1 counts.
