# Testing Lessons

The Session 3 run covered native browser validation and Worker validation separately. Chrome blocked form submission for 0, 6 and 2.5. API integration sent these values directly and observed HTTP 400 for each. [Local verification](../evidence/tests/lab-3-v1.1-local.md)

Read-only D1 queries checked the actual inventory and matched the stored SHA-256 hash to the receipt code without publishing either value. The browser confirmation and refreshed count matched D1 across booking and cancellation. [Browser report](../docs/browser-test-report.md#v11-session-3-browser-acceptance)
