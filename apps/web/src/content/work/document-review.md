---
title: "Document extraction with a human review step"
summary: "I built checks for extracted line items and a review screen that shows which values need attention. Corrections feed back into the document checks."
role: "Software engineer"
period: "2026"
stack: ["TypeScript", "Next.js", "PostgreSQL", "pg-boss"]
order: 4
diagram:
  caption: "From an uploaded document to reviewed fields"
  nodes:
    - {"id": "file", "label": "Document", "sub": "Upload or mailbox", "col": 0, "row": 0}
    - {"id": "job", "label": "Worker", "sub": "Classify and extract", "col": 1, "row": 0}
    - {"id": "rule", "label": "Rules", "sub": "Check field values", "col": 2, "row": 0}
    - {"id": "review", "label": "Review", "sub": "Correct and recheck", "col": 3, "row": 0}
  edges:
    - {"from": "file", "to": "job", "kind": "key"}
    - {"from": "job", "to": "rule", "kind": "key"}
    - {"from": "rule", "to": "review", "kind": "key"}
---

## Giving reviewers something they can check

An extracted total can look plausible even when a line item is wrong. I implemented rules that compare a field with a calculation or with a value on a previous document. The review screen highlights uncertain values and places failed checks beside the printed value.

## Preserving corrections

I added tabular line-item review and aggregate checks. Editing a cell while the document is being processed can otherwise leave the result tied to an older value. The correction path locks the document while deciding which version is current.

## From inbox to worker

The application accepts direct uploads and documents from a connected mailbox. A background worker classifies and extracts fields, then runs deterministic rules. That separation makes it possible to explain a failed check to the person reviewing the output.
