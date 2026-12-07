# Session 5 verification · December 7, 2026 (Asia/Chita)

Node 22.23.5, Wrangler 4.166.0, Vitest 3.2.7. Ran `npm run typecheck` and `npm run build` successfully. Applied both migrations and the D1/KV seeds to a fresh Wrangler persistence directory. The verification below used isolated fixtures and a throwaway development credential for local writes.

| Command | Observed result |
| --- | --- |
| `npm run test:unit` | 17 passed |
| `npm run test:ui` | 11 passed |
| `npm run test:integration` | 3 passed |
| `npm run test:regression` | 1 passed |
| `npm run test:concurrency` | 1 passed |
| `npm run test:security` | 2 passed |
| `python scripts/browser-acceptance.py 8796 <isolated-state>` | Chromium 153.0.8010.12. Reserve 201, cancel 200, repeat 404. D1 100 → 97 → 100 → 100. |

The browser check also passed keyboard search and selection, empty results, safe feedback for an intentionally interrupted request, in-memory credential handling, form clearing, and no horizontal overflow at 390 px.

`npm run smoke` separately passed all six production GET checks for the existing deployment. [Deployment report](../../docs/deployment-report.md#session-5-release-preflight--december-7-2026)
