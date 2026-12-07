# Security And Observability

Session 5 adds a Worker-generated request ID to API responses and one redacted log record per request. A normalized route keeps identifiers out of application logs and groups capacity conflicts separately from unexpected server errors. React guides users to confirm ambiguous writes before resubmitting. [Observability report](../docs/observability-report.md) · [Security review](../docs/security-review.md)

The Worker validates quantity at runtime and stores cancellation credentials as SHA-256 hashes. A read-only D1 query verified the hash against the browser receipt. Chrome showed no cancellation code in the URL or web storage. [Browser evidence](../docs/browser-test-report.md#v11-session-3-browser-acceptance)

The local security suite observed HTTP 401 for missing or wrong admin credentials and HTTP 404 for wrong or reused cancellation codes. The code review identified simultaneous duplicate cancellation as a coverage gap and documented the risk of rolling back with active group reservations. [Test evidence](../evidence/tests/lab-3-v1.1-local.md) · [Review findings](../docs/session-3-code-review.md)
