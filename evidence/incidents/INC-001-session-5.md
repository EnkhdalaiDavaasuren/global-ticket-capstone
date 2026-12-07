# December 7, 2026 · Local Worker diagnostics

Before local migrations, `GET /api/events` returned HTTP 500, `X-Request-ID: e9f6c011-9aa8-4921-9b8e-2974115f4c8b`, and `{"error":"Internal server error"}`. The application logged the same request ID. After migrations and seeding, the integration suite and Chromium journey retrieved the events and completed successfully.

```json
{"kind":"http","level":"error","requestId":"e9f6c011-9aa8-4921-9b8e-2974115f4c8b","method":"GET","route":"/api/events","status":500,"durationMs":116,"timestamp":"2026-12-07T09:59:38.726Z","errorCode":"INTERNAL_ERROR"}
{"kind":"http","level":"info","requestId":"9d4db897-777b-4635-bfa0-aabe0844e686","method":"POST","route":"/api/reservations","status":409,"durationMs":2,"timestamp":"2026-12-07T09:59:51.418Z","errorCode":"CAPACITY_CONFLICT"}
{"kind":"http","level":"info","requestId":"257de20a-48d8-48b5-86e3-5c7384c7b716","method":"GET","route":"/api/health","status":200,"durationMs":0,"timestamp":"2026-12-07T10:00:01.518Z"}
```
