---
name: Third-party review embeds
description: Why the Elfsight Google Reviews embed is isolated from the host page.
---

Keep Elfsight in a separate static iframe document with validated height messages rather than loading its script in the host React page.

**Why:** The widget rendered real reviews but raised an opaque exception that activated Replit's runtime error overlay. Anonymous cross-origin script loading did not resolve it. Static iframe isolation displayed the widget on desktop and mobile without obscuring the host page, while preserving host error reporting.

**How to apply:** Preserve this isolation when updating the reviews embed. Check that the iframe document is served as plain static HTML without development overlay injection, and validate message origin and source before accepting resize updates.
