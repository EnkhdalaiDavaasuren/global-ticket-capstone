# Ci Cd Lessons

On December 2, 2026 (Asia/Chita), the isolated draft branch for [PR #2](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/2) tested whether CI catches an increase in the allowed reservation quantity from five to six.

| Revision | GitHub result | Observation |
| --- | --- | --- |
| `2a914cb948925509206c310a0dd94279247de1ea` | [Failed run](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46826545939) | The `ci` job failed at `npm run test:unit`. The same change failed locally because the validator accepted six seats. |
| `3ad0bdc0209d188f67c9974e11ca109f951bcb9b` | [Corrected run](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46826765969) | Reverting the single validation change restored all 15 unit tests locally. The full `ci` job passed, and the deploy job was skipped. |

The existing boundary assertion exposed the out-of-range acceptance. Both revisions stayed on the draft experiment branch. The [feature PR](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/1) retains the approved five-seat limit.
