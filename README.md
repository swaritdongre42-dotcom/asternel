# Asternel web platform

`npm install` then `npm run dev`. Build: `npm run build`.

- Content lives in `src/data/*.json` and `src/config/site.json`. Add a project by adding an entry to `apps.json`, `games.json` or `tools.json`; its page, directory card, status table row and sitemap entry follow automatically.
- Placeholders are literal bracketed tokens, e.g. `[ASTERNEL_DOMAIN]`, `[OFFICIAL_SUPPORT_EMAIL]`, `[LEGAL_EMAIL]`, `[PRIVACY_EMAIL]`, `[SECURITY_EMAIL]`, `[CAREERS_EMAIL]`, `[EFFECTIVE_DATE ...]`, `[REGISTERED_ENTITY_DETAILS ...]`. Search the repo for `[` followed by capital letters to find them.
- Backend boundaries: `src/services/support.js` (set `VITE_SUPPORT_ENDPOINT`). Accounts, store, docs and downloads have no service yet and are shown as planned.
- Legal documents are initial frameworks and need professional legal review before production use.
- Releases: add entries to `src/data/releases.json` (`project`, `version`, `date`, `notes`, `downloads`). A project's version, download links and changelog appear only from there.

## Publishing an Asternel Code release

Add one entry to `src/data/releases.json`. That is the only place the installer URL goes. The tools directory, project page, status table, version and changelog all update from it, and the project flips from "Release in preparation" to "Available" automatically.

```json
[
  {
    "project": "asternel-code",
    "version": "<real version>",
    "date": "<YYYY-MM-DD>",
    "channel": "stable",
    "notes": ["<real release note>"],
    "downloads": [
      { "label": "Download for Windows", "url": "https://<real installer URL>", "platform": "Windows", "sha256": "<optional checksum>" }
    ]
  }
]
```

Only `https://` download URLs are shown. Also list the confirmed features in `src/data/tools.json` (the "Features" section's `items`) and add the official logo as `src/assets/projects/asternel-code/logo.svg`.
