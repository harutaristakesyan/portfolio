---
title: "An Angular storefront and its Java gateway"
summary: "I worked across the catalogue, promotions, search metadata and deployment configuration for a retail storefront backed by a Java gateway."
role: "Full-stack contributor"
period: "2023 – 2024"
stack: ["Angular", "Java", "NGINX", "Docker"]
order: 3
diagram:
  caption: "The storefront request path"
  nodes:
    - {"id": "b", "label": "Browser", "sub": "Product or collection", "col": 0, "row": 0}
    - {"id": "w", "label": "Storefront", "sub": "Angular", "col": 1, "row": 0}
    - {"id": "g", "label": "Gateway", "sub": "Java", "col": 2, "row": 0}
  edges:
    - {"from": "b", "to": "w", "kind": "key"}
    - {"from": "w", "to": "g", "kind": "key"}
---

## Getting catalogue pages to shoppers

The storefront included product collections, filters, a cart and checkout. My work covered promotion changes, product-page metadata and the configuration that serves the application. I worked alongside other contributors on the Angular codebase.

## Where the browser meets the backend

I updated request mappings and promotion handling in the Java gateway. On the storefront I worked on server rendering and page metadata so a product URL could carry its own search and sharing information.

## Shipping the storefront

I maintained the container and NGINX configuration alongside the application. That put page rendering, asset delivery and the production entry point in the same review as the storefront changes that depended on them.
