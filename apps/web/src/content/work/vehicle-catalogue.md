---
title: "A vehicle catalogue that stays fast between imports"
summary: "I moved listing preparation into the import job and changed how removed listings and images are served, so ordinary page requests can leave the database idle."
role: "Software engineer"
period: "2026"
stack: ["Next.js", "PostgreSQL", "Cloudflare Workers", "TypeScript"]
order: 5
diagram:
  caption: "Prepare during import, serve from cache"
  nodes:
    - {"id": "feed", "label": "Listing feed", "sub": "Inventory updates", "col": 0, "row": 0}
    - {"id": "job", "label": "Import job", "sub": "Refresh and reconcile", "col": 1, "row": 0}
    - {"id": "db", "label": "PostgreSQL", "sub": "Listing data", "col": 2, "row": 0}
    - {"id": "page", "label": "Page cache", "sub": "Listing pages", "col": 3, "row": 0}
  edges:
    - {"from": "feed", "to": "job", "kind": "key"}
    - {"from": "job", "to": "db", "kind": "key"}
    - {"from": "db", "to": "page", "kind": "key"}
---

## Paying for the read path

The catalogue had two very different workloads. An import job already needed the database to refresh inventory. A visitor opening a listing or loading its photos could wake the database again for data that had barely changed.

## Moving work to the import

I changed the importer to render listing pages while the database was already active. Pages can remain cached between imports, while staff edits trigger revalidation. I also changed image serving so fetching a photo does not require a listing query.

## When a listing disappears

I added removal handling for vehicles taken down by the source and a path that answers requests for a known deleted listing without querying the database. This keeps old links from waking the database just to return a 404.
