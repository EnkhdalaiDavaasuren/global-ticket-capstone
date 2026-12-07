# Session 5 observability

The Worker attaches `X-Request-ID` to API responses and emits a JSON entry with the same ID, normalized route, method, timestamp, status and duration. A 409 logs `CAPACITY_CONFLICT` at info level. It signals that the Worker enforced the inventory rule. A 500 logs `INTERNAL_ERROR` at error level and returns a generic message to the client. The Worker generates IDs locally and does not use incoming correlation values.

Use totals over the same observation window to compute the 5xx rate (5xx requests / all requests) and conflict rate (409 responses / reservation attempts). Report sample size and observation window with average and p95 latency. Counts from isolated tests describe those fixtures only. A production aggregate was not collected for this revision.

In the December 7 local verification window from the post-migration readiness request through the final health request, 47 API requests produced zero 5xx responses. Three of 13 reservation attempts returned 409 (23.1%) during deliberate capacity and concurrency tests. Mean Worker-reported duration was 2.34 ms and nearest-rank p95 was 9 ms. The separate empty-schema rehearsal returned one 500 and was excluded from that window. These timings cover the local Worker, excluding browser and public-network latency. [Sanitized log sample](../evidence/incidents/INC-001-session-5.md)

[Worker logger](../src/logging.ts) · [Correlation and safe 500 test](../tests/unit/worker-observability.test.ts) · [Incident report](incident-report.md)
