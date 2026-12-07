# v1.1 rollback and recovery plan

## Scenario A · Migration succeeds and Worker deployment fails

Verify the serving Worker version and run GET-only checks. Migration 0002 adds seat_count with a default of 1, so compatible v1.0 reads and single-seat writes can continue while the team diagnoses the failure. Keep the additive schema in place and retry with a reviewed compatible bundle and Worker. A failed smoke test after deploying requires checking the actual serving version before choosing a recovery action.

## Scenario B · v1.1 has accepted group reservations

A three-seat booking reduces available inventory from 100 to 97. v1.0 cancellation restores one seat, leaving 98 instead of 100. Prefer a verified v1.1.x forward fix. Before any rollback, check the serving code and active multi-seat reservations, stop incompatible writes through an independently verified maintenance gate, and confirm the gate survives the version switch. A feature flag only read by v1.1 cannot protect v1.0.

Reconcile inventory using this read-only query before and after the recovery. Handle discrepancies through a reviewed repair plan.

```sql
SELECT e.id, e.remaining_seats AS stored,
       e.capacity - COALESCE(SUM(r.seat_count), 0) AS expected
FROM events e
LEFT JOIN reservations r ON r.event_id = e.id AND r.status = 'active'
GROUP BY e.id, e.remaining_seats, e.capacity
HAVING stored <> expected;
```

## D1 recovery

Verify the pre-migration Time Travel bookmark and identify reservations written after it. Preserve and reconcile those reservations before any explicitly approved restore. Worker rollback and a database restore have separate approval and verification steps. Reproduce the corrective behavior locally, then run GET-only production smoke and browser checks after an approved deployment.

The first production deployment record has no independently verified bookmark for its actual migration. For a future approved release, capture a fresh bookmark immediately before applying reviewed migrations, retain it with the protected workflow run, and record the serving Worker version and source SHA. The Session 5 patch has no new schema migration. Keep a compatible v1.1 Worker as the recovery target if group reservations exist. [Deployment record](deployment-report.md)
