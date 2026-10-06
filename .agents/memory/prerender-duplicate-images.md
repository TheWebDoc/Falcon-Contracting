---
name: Prerender duplicate images
description: Identical uploaded images can break static prerender image URLs
---

Reuse the existing image import when an uploaded file is byte-identical to an existing asset.

**Why:** Vite deduplicates identical assets under one filename, but this project's prerender URL rewriting matches source filenames. A second filename can become an unresolved relative URL in the static HTML.

**How to apply:** Compare checksums for duplicate-looking uploads and verify generated image URLs resolve to emitted assets after building.
