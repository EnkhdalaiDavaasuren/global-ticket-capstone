# Review 6 · Final defense

**Product and architecture · 1 minute.** Customers search for events, reserve one to five seats and cancel with a private code. React calls the Worker on the same origin. D1 owns inventory and reservation state. KV holds public configuration. Show how the additive migration preserves one-seat bookings. [Architecture](architecture.md) · [v1.1 spec](../specs/002-group-reservation/spec.md) · [Version evolution](version-evolution-v1.1.md)

**Local demonstration · 1 minute.** Start the isolated seeded Worker using the CHG-002 commands. Filter for the concert, reserve three seats and cancel using the populated fields. Show 100 → 97 → 100 and show the cleared receipt and form. Keep the private code out of the recording and use the production URL for read-only checks. [CHG-002](change-request-CHG-002.md) · [Browser report](browser-test-report.md)

**Engineering evidence · 2 minutes.** Show the UI and Worker tests, the CI results linked to their revisions, the deployment report and the incident. Search a normalized log by Request ID. Explain that a 409 preserves capacity, while a 500 is a server failure. [Security review](security-review.md) · [Observability](observability-report.md) · [Deployment](deployment-report.md)

**Decisions and Q&A · 1 minute.** Explain why a v1.0 Worker would only restore one seat on a three-seat v1.1 cancellation, and why restoring D1 can affect later writes. Describe which results Codex ran and which actions required human review. [Rollback plan](rollback-plan.md) · [AI usage](ai-prompt-log.md) · [Wiki](../wiki/index.md)

## Portfolio

| Component | Source |
| --- | --- |
| 1. Product vision | [Proposal](proposal.md) |
| 2. Personas | [UX scenarios](frontend-ux.md) |
| 3. User stories | [Baseline spec](../specs/001-v1-baseline/spec.md) |
| 4. Requirements | [Traceability](traceability-matrix.md) |
| 5. Architecture | [Architecture](architecture.md) |
| 6. Git history | [Repository](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone) |
| 7. Pull requests | [Group reservations](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1) · [Individual improvement](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/3) |
| 8. Unit and UI tests | [Unit](../tests/unit/) · [UI](../tests/ui/) |
| 9. Integration and browser tests | [Integration](../tests/integration/) · [Browser](browser-test-report.md) |
| 10. CI | [Workflow](../.github/workflows/ci-deploy.yml) · [Session 4 main run](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/47493793538) |
| 11. Cloud deployment | [Deployment report](deployment-report.md) |
| 12. Security | [Security review](security-review.md) |
| 13. Observability | [Operational evidence](observability-report.md) |
| 14. Incident | [INC-001](incident-report.md) |
| 15. Refactoring | [Refactoring report](refactoring-report.md) |
| 16. Version evolution | [v1.1 changes](version-evolution-v1.1.md) |
| 17. Release and rollback | [Release notes](release-notes-v1.1.md) · [Recovery](rollback-plan.md) |
| 18. Retrospective | [Incident lessons](../wiki/incidents-and-fixes.md) · [AI usage](ai-prompt-log.md) |

The project owner should present the evidence they personally reviewed and the actual release status at the time of the defense.
