---
title: "A shared ledger for iPhone and Mac"
summary: "I built a native finance app with local storage and household sharing. The sync work keeps personal records private when someone joins a shared ledger."
role: "Product engineer"
period: "2026"
stack: ["SwiftUI", "Core Data", "CloudKit", "Swift"]
order: 2
diagram:
  caption: "How local records reach a shared ledger"
  nodes:
    - {"id": "ui", "label": "iPhone and Mac", "sub": "SwiftUI", "col": 0, "row": 0}
    - {"id": "db", "label": "Local stores", "sub": "Core Data", "col": 1, "row": 0}
    - {"id": "cloud", "label": "CloudKit", "sub": "Shared records", "col": 2, "row": 0}
  edges:
    - {"from": "ui", "to": "db", "kind": "key"}
    - {"from": "db", "to": "cloud", "kind": "key"}
---

## The boundary between personal and shared

A finance app has to open when someone wants to enter a purchase, even if the network is slow. I built the iPhone and Mac clients around local Core Data stores and used CloudKit to synchronize records between devices.

Sharing a household introduces a second problem. A person who accepts an invitation may already have a personal ledger. I scoped the participant attachment to records reachable from the shared roots so unrelated records stay in their original ledger.

## Keeping the interface responsive

I moved persistent-store loading behind a launch state and removed the wait for CloudKit from the launch path. In the reporting views I moved repeated calculations out of individual rows. I added a seeded ledger benchmark to make those workloads reproducible.

## Checking changes across devices

I used persistent history to consume remote changes and coalesced repeated sync notifications. The UI can refresh what changed without treating every notification as a fresh import.
