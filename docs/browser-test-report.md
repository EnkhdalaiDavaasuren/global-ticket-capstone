# Browser acceptance report — v1.0

- Date: November 23, 2026 (Asia/Chita)
- Project and branch: `global-ticket-capstone`, `main`
- Source at test time: initial working tree with no commit
- Environment: headless Chrome 157.0.8103.80, local Wrangler 4.166.0 on Node 22.23.5, seeded local D1 and KV
- Local URL: http://127.0.0.1:8787/
- Specification: [001-v1-baseline](../specs/001-v1-baseline/spec.md), awaiting human approval

## Observed API contract

| Request | Observed response |
| --- | --- |
| `GET /api/events` | 200, an `events` array with `id`, `title`, `startsAt`, and `remainingSeats` |
| `GET /api/config` | 200, including the seeded KV announcement |
| `POST /api/reservations` | 201, with `reservationId`, `seatCount: 1`, and `cancelToken` |
| `POST /api/reservations/:id/cancel` | 200 with `status: "cancelled"` for the valid code, 404 for an incorrect or spent code |

## Browser and inventory results

| Check | Observed result |
| --- | --- |
| Load application | HTML, CSS, JS, events, and config each returned 200 |
| Search and select | Mixed-case search with surrounding spaces showed only the concert. Selecting it showed its title |
| Reserve one seat | The browser displayed confirmation and populated both receipt fields after HTTP 201 |
| Cancel | HTTP 200, confirmation removed, and the rendered inventory returned to 100 |
| Unknown search | The app displayed “No matching events.” |
| Reserve without selection | Reserve button was disabled |
| Empty or malformed email | Chrome marked the empty field invalid and the malformed value a type mismatch. Submitting the malformed value sent no reservation request |
| Incorrect code | HTTP 404, inventory stayed at 99 |
| Reuse the valid code | HTTP 404, inventory stayed at 100 |

For `evt-demo-001`, a read-only SQLite query against the local D1 backing database returned **100 before booking → 99 after booking → 100 after cancellation**. Chrome DevTools Protocol supplied the response statuses during the run.

[Redacted browser screenshot](../evidence/baseline/browser-v1-local.png) shows the restored inventory after the repeated cancellation check. The form fields were cleared before capture. Keyboard-only and simulated offline checks remain open. Chrome also requested an optional favicon and received 404.

Reviewer and approval date are pending.

## v1.1 Session 3 browser acceptance

December 2, 2026 (Asia/Chita) · `feature/v1.1-group-reservation` · Headless Chrome, local Wrangler, isolated seeded D1 and KV. [Approved specification](../specs/002-group-reservation/spec.md)

| Check | Observed result |
| --- | --- |
| Load page | HTML, stylesheet, JavaScript, D1 events, and KV config returned HTTP 200. |
| Search and select | Mixed-case search with surrounding spaces filtered the list to the demo concert. The concert was selected and used for the booking. |
| Invalid quantities | Chrome blocked 0, 6 and 2.5 through native form validation. A separate integration test confirmed HTTP 400 for all three. |
| Reserve three seats | HTTP 201 and a three-seat receipt. Browser inventory and read-only D1 both showed 100 → 97. |
| Wrong code | HTTP 404. The browser showed the cancellation error and D1 stayed at 97. |
| Correct code | HTTP 200. The refreshed browser count and D1 both returned to 100. |
| Insufficient inventory | A three-seat request for a two-seat event returned HTTP 409. The browser showed the availability error. D1 still held two seats and zero reservations for that event. |
| Cancellation code | Local D1 stored a SHA-256 hash matching the receipt code. The browser URL and web storage contained no code during the check. |
| Mobile and keyboard | A 390 px viewport had no horizontal overflow, and Tab moved focus to a control. |

[Redacted mobile screenshot](../evidence/browser/lab-3-mobile.png) captured after the browser checks and clearing the email and receipt fields. [Automated test and migration evidence](../evidence/tests/lab-3-v1.1-local.md) covers repeat cancellation and both migrations.

### Step 9.9 reservation simulation

The attached PDF presented the simulation as a static illustration. I recreated its inventory rules in an in-memory Node model and ran the same five assertions against the isolated local Worker and D1 using synthetic events. The model and API agreed in every case.

| Scenario | Observed result |
| --- | --- |
| Book and cancel three seats | 10 → 7 → 10, HTTP 201 and 200 |
| Book and cancel five seats | 10 → 5 → 10, HTTP 201 and 200 |
| Request six seats | HTTP 400, inventory stayed at 10 |
| Request 2.5 seats | HTTP 400, inventory stayed at 10 |
| Request three seats with two remaining | HTTP 409, inventory stayed at 2 |

## v1.1 Session 4 local browser acceptance

December 5, 2026 (Asia/Chita). The separate CHG-002 acceptance script ran against the production bundle served by Wrangler with a fresh local D1 and KV state. Chromium 153.0.8010.12 rendered the page at 390 px without horizontal overflow. Mixed-case search found the seeded concert. Booking three seats returned HTTP 201, cancellation returned 200, and repeating that cancellation returned 404. Direct read-only D1 checks showed 100 → 97 → 100 → 100 seats.

The first production browser results are recorded in the deployment report. [Deployment report](deployment-report.md)

## Session 5 browser verification

On December 7, Chromium 153.0.8010.12 completed the isolated local journey at 390 px. Keyboard focus reached search and the matching event button. The browser showed an empty result for an unmatched title and safe feedback for an intercepted booking attempt. That intercepted request left D1 inventory at 100.

A real booking returned 201 and inventory fell to 97. The cancellation returned 200 and restored inventory to 100. The receipt and both form fields cleared. Reusing the code returned 404 and inventory stayed at 100. The private code was absent from the URL, cookies and web storage. The viewport had no horizontal overflow. [Test record](../evidence/tests/session-5-local.md)

The same Chromium build loaded the existing production deployment at 1280 px and 390 px. HTML, CSS, the React bundle, events and config returned 200. Search found the concert and showed the empty state for an unmatched title. Both viewports had no horizontal overflow or page errors. Browser requests were restricted to same-origin GETs. [Deployment preflight](deployment-report.md#session-5-release-preflight--december-7-2026)
