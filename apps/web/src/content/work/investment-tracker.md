---
title: "Portfolio valuations with incomplete market data"
summary: "I built a holdings tracker around buy and sell transactions and a scheduled price feed. The refresh job handles missing quotes and dropped connections."
role: "Product engineer"
period: "2026"
stack: ["TypeScript", "PostgreSQL", "TanStack Start"]
order: 7
diagram:
  caption: "How quotes and transactions become a valuation"
  nodes:
    - {"id": "q", "label": "Quote provider", "sub": "Price feed", "col": 0, "row": 0}
    - {"id": "j", "label": "Refresh job", "sub": "Validate and retry", "col": 1, "row": 0}
    - {"id": "db", "label": "Stored data", "sub": "Quotes and trades", "col": 2, "row": 0}
    - {"id": "ui", "label": "Portfolio", "sub": "Holdings and value", "col": 3, "row": 0}
  edges:
    - {"from": "q", "to": "j", "kind": "key"}
    - {"from": "j", "to": "db", "kind": "key"}
    - {"from": "db", "to": "ui", "kind": "key"}
---

## What a holding is worth

I built a tracker that records stock and ETF purchases and sales, derives the current holdings and values them using stored quotes. A background job refreshes prices independently of requests to view a portfolio.

## Handling partial data

A provider can drop a connection, omit an instrument type or return an empty calendar for one ticker. I added retries for transient connection failures and kept known instrument types when a later quote omitted them. Calendar lookups run for stocks where that data is relevant.

## Keeping charts honest

The charts use recorded price history. When there is only one known close, the application can show that value without manufacturing a trend between observations.
