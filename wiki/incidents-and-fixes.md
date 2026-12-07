# Incidents And Fixes

The first v1.1 Worker deploy served assets and health while the events API returned 500. A schema check identified missing D1 tables. After the owner applied the migrations and seed, the GET smoke suite passed. The release workflow now serves as the ordering reference, with a recovery bookmark and migrations before deployment and smoke after. [INC-001](../docs/incident-report.md) · [Safe server-error check](../tests/unit/worker-observability.test.ts)
