# CHG-003 · Session 5 operational hardening

The project owner authorized the Session 5 assignment work on December 7, 2026 (Asia/Chita) and designated Codex as the assistant. CHG-002 remains the separate individual improvement.

- Keep the reservation API, D1 schema and approved seat rules in [spec 002](../specs/002-group-reservation/spec.md).
- Generate an API request ID and correlate it with normalized, structured Worker logs. Return generic 500 responses and omit customer fields and credentials from application logs.
- Show accessible, action-specific feedback when a write outcome is uncertain. Clear the receipt and cancellation fields after confirmed cancellation.
- Confirm preservation with unit, UI, integration, regression, concurrency, security and real-browser checks. Apply the release gates in [spec 003](../specs/003-production-release/spec.md).

The owner's work authorization is recorded separately from GitHub review, protected deployment approval and release verification.
