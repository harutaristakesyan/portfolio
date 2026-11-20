---
title: "Guest passes that follow booking changes"
summary: "Partner systems can resend a reservation or cancel it after a guest has claimed a pass. I built the AWS intake and update path that keeps those records in sync."
role: "Integration engineer"
period: "2026"
stack: ["TypeScript", "AWS Lambda", "PostgreSQL", "SQS", "CDK"]
order: 1
diagram:
  caption: "From a partner update to a guest pass"
  nodes:
    - {"id": "p", "label": "Partner feed", "sub": "Booking snapshots", "col": 0, "row": 0}
    - {"id": "i", "label": "Intake", "sub": "Validate and map", "col": 1, "row": 0}
    - {"id": "db", "label": "PostgreSQL", "sub": "Revision and outbox", "col": 2, "row": 0}
    - {"id": "q", "label": "SQS", "sub": "Deliver work", "col": 3, "row": 0}
    - {"id": "w", "label": "Pass worker", "sub": "Apply revision", "col": 4, "row": 0}
  edges:
    - {"from": "p", "to": "i", "kind": "key"}
    - {"from": "i", "to": "db", "kind": "key"}
    - {"from": "db", "to": "q", "kind": "key"}
    - {"from": "q", "to": "w", "kind": "key"}
---

## One reservation, several versions

A guest can claim a pass before the host changes the dates or cancels the stay. Partner systems also retry requests, and some send updates out of order. I built adapters that translate their different formats into a common booking snapshot.

## Keeping the pass consistent

I commit the accepted booking revision and its outbox record in one PostgreSQL transaction. A worker applies the revision asynchronously. Separating acceptance from delivery lets the API acknowledge a saved booking even when downstream processing has to retry.

For a timestamped feed, an older or equal source version is ignored. A feed without source versions needs a different rule. I serialize receipt order and deduplicate matching deliveries. Two genuinely different updates from that feed still have an ordering limit, which I document for the integration team.

## Operations and finance

I built the internal booking view so staff can look up the reservation behind a guest pass. The finance workflow prepares monthly invoice calculations and documents for review. Payment collection is a separate step.
