---
name: Third-party review embeds
description: Why the Elfsight Google Reviews embed is isolated from the host page.
---

Keep Elfsight in a separate static iframe document with validated height messages rather than loading its script in the host React page.

**Why:** The widget rendered real reviews but raised an opaque exception that activated Replit's runtime error overlay. Anonymous cross-origin script loading did not resolve it. Static iframe isolation displayed the widget on desktop and mobile without obscuring the host page, while preserving host error reporting.

**How to apply:** Preserve this isolation when updating the reviews embed. Check that the iframe document is served as plain static HTML without development overlay injection, and validate message origin and source before accepting resize updates.

Keep the live reviews widget while visually covering its free-widget branding with a matching, non-clickable area.

**Why:** The user explicitly requested the cover and normal arrow cursor rather than replacing the review source, and confirmed the branding was gone after the cover was extended.

**How to apply:** Preserve review cards, links, and navigation controls. Recheck the cover on desktop and mobile if the third-party layout changes.

Use lazy loading at the outer iframe only when cropping the widget's duplicate heading.

**Why:** Moving the initially empty widget above its viewport prevents Elfsight's own lazy-loading observer from activating, leaving the reviews blank.

**How to apply:** Keep the iframe lazy-loaded, but initialize the widget normally inside it when its top is cropped.
