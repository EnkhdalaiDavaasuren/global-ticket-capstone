# CHG-002 · Repeatable browser acceptance

The owner approved the Session 4 documents on December 5, 2026 (Asia/Chita). This change implements the browser acceptance improvement proposed in [Lab 0](proposal.md).

A real Chromium session searches for a seeded event, reserves three seats, cancels via the UI, and attempts the same cancellation again. The script checks HTTP status and authoritative inventory using read-only local D1 queries. It uses synthetic data and emits only the browser version, HTTP statuses and inventory counts. [Individual improvement PR #3](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/3) is merged. Independent approval was not verified in this session.

## Run locally

With Python and Playwright installed, run `python -m playwright install chromium`. Build the app and use a fresh local state directory reserved for this test.

```powershell
npm run build
npm run db:local -- --persist-to .wrangler/acceptance
npm run db:seed:local -- --persist-to .wrangler/acceptance
npm run kv:seed:local -- --persist-to .wrangler/acceptance
npx wrangler dev --port 8794 --persist-to .wrangler/acceptance
```

In another terminal, run `python scripts/browser-acceptance.py 8794 .wrangler/acceptance`. Use a local Worker and the matching isolated persistence directory. The script requires the demo event to start at its full capacity.

## Observed local result

December 5, 2026 (Asia/Chita) · Chromium 153.0.8010.12 · reserve 201, cancel 200, repeated cancellation 404 · D1 seats 100 → 97 → 100 → 100. The 390 px viewport had no horizontal overflow.
