# Specification 003 · v1.1 production release

The repository owner approved the Session 4 documents in this conversation on December 5, 2026 (Asia/Chita). Release approval and independent PR review are recorded separately against the actual release revision.

| ID | Acceptance criterion |
| --- | --- |
| AC-001 | HTTPS GET / returns HTML with the React mount point and references to the deployed bundle and stylesheet. |
| AC-002 | HTTPS GET /styles.css returns nonempty CSS with a CSS media type. |
| AC-003 | HTTPS GET /assets/app.js returns a nonempty JavaScript production bundle with a JavaScript media type. |
| AC-004 | HTTPS GET /api/health reports status ok and version 1.1.0. |
| AC-005 | HTTPS GET /api/events returns events with valid nonnegative inventory. |
| AC-006 | HTTPS GET /api/config returns the public configuration contract. Read-only production checks confirm the intended KV values. |
| AC-007 | Before applying migration 0002, verify and retain a D1 Time Travel bookmark. Verify an existing v1.0 reservation still represents one seat through a read-only check. |
| AC-008 | A production browser renders React and filters event titles on desktop and mobile. Inspect console and same-origin network requests. All production checks use GET. |
| AC-009 | An independently reviewed PR and passing CI precede merge. Production deployment requires explicit dispatch and the protected GitHub environment. Record the release SHA, Worker version, smoke results, and links. |

The [constitution](../../.specify/memory/constitution.md) and [group reservation spec](../002-group-reservation/spec.md) define data and approval constraints.
