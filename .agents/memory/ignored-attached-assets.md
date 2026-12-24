---
name: attached_assets is ignored by a system gitignore
description: New website images must be force-added to Git or external builds (Netlify from GitHub) fail.
---
`/etc/.gitignore` ignores `attached_assets/*`, so newly added images never appear in `git status` and are not committed automatically.

**Why:** Netlify builds from GitHub failed because hundreds of imported images existed only in the Replit project.

**How to apply:** after adding images the site imports, `git add -f` them (never the zip archives) and check them against `git ls-files`.
