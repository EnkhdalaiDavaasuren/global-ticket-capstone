# Session 5 security review

| Control | Implementation and verification |
| --- | --- |
| Browser input and accessibility | Labelled native controls and a live status region support keyboard use. UI tests exercise search focus, empty results, invalid email, seat counts 0, 6 and 2.5, and disabled submits while pending. |
| Browser rendering and failures | React renders event titles and KV text as JSX text. The UI test checks that markup in a title produces no image node. Stable error messages cover HTTP conflicts, missing records, server failures and network failures. A write whose response is lost may already have committed. |
| Cancellation | The Worker generates 128-bit codes and stores SHA-256 digests. React keeps the code in memory, masks it in the form and clears the receipt and fields after successful cancellation. A repeat cancellation cannot add inventory again. |
| Administrator | The Worker requires the bearer credential and uses timing-safe comparison for equal-length encoded values. Missing runtime secret fails closed in an isolated Worker unit test. |
| Persistence and validation | Worker-side validation enforces email and seat rules independently. Prepared statements bind input. Conditional D1 batch mutations protect capacity and restore only the stored seat count. |
| Secrets | Development uses ignored local credentials, CI generates a throwaway credential and Cloudflare supplies the runtime secret. The React client calls same-origin paths and has no D1 or KV bindings. |

The build, 17 unit tests and 11 React tests passed on Node 22.23.5. The project does not provide cross-tab booking idempotency, a self-service recovery path for a lost receipt, or a full customer identity system. [Session 5 test record](../evidence/tests/session-5-local.md)

[UI tests](../tests/ui/App.test.tsx) · [Worker tests](../tests/unit/worker-observability.test.ts) · [Authentication](../src/auth.ts) · [D1 reservation operations](../src/services/reservations.ts)
