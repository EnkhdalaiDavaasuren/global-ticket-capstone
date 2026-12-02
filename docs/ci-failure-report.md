# CI failure analysis

December 2, 2026 (Asia/Chita) · [Draft experiment PR #2](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/pull/2)

The temporary branch changed the Worker validator to accept six seats. [The failed run](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46826545939) stopped at `npm run test:unit` on commit `2a914cb948925509206c310a0dd94279247de1ea`. The local reproduction identified the `rejects 6` assertion and reported “expected function to throw an error, but it didn't.” Fourteen other unit tests passed.

Reverting the validation change restored the five-seat limit and all 15 unit tests passed locally. [The corrected GitHub run](https://github.com/EnkhdalaiDavaasuren/global-ticket-capstone/actions/runs/46826765969) passed the full CI job on commit `3ad0bdc0209d188f67c9974e11ca109f951bcb9b`. The experiment PR was closed without merging.

The unit suite checks the values immediately inside and outside the accepted range. The `ci` check is required on `main`; the feature branch also verifies HTTP 400 for 0, 6 and 2.5 through the Worker.
