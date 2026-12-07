# v1.1 Release Notes

- **Status** · Session 5 release candidate. The December 5 deployment serves v1.1 and passed six read-only smoke tests on December 7. Its exact source SHA was not captured. The Session 5 candidate needs a protected deployment and smoke tied to the deployed SHA before tagging.
- Customers can reserve 1–5 seats in one booking. D1 updates inventory atomically and restores the stored quantity once on cancellation.
- Migration 0002 gives existing reservations a quantity of one while preserving their status and cancellation credentials.
- [Local verification](../evidence/tests/lab-2-v1.1-local.md) records 27 passing automated tests and the Chrome booking and cancellation walkthrough.
- The [rollback plan](rollback-plan.md) must account for active group bookings before production release.
- [CHG-003](change-request-CHG-003.md) adds request correlation, sanitized structured logging, and safer React feedback for interrupted writes. The candidate clears the receipt and both cancellation fields after confirmation.
- [Deployment and release gates](deployment-report.md#session-5-release-preflight--december-7-2026) · [Rollback](rollback-plan.md)
