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

Only `https://` download URLs are shown. Confirmed features live in the Asternel Code sections of `src/data/tools.json`; add a feature only after it is verified. Add the official logo as `src/assets/projects/asternel-code/logo.svg`.

## Asternel Code logo and screenshots

- Logo: `src/assets/projects/asternel-code/logo.svg` (or `.png` / `.webp`), optional `logo-dark.svg`. It appears next to the page heading automatically.
- Screenshots: `public/screenshots/asternel-code/`. Real screenshots only. Filenames (all `.png`, lowercase): `editor.png` (large main preview), `explorer.png`, `terminal.png`, `search.png`, `git.png`, `project-intelligence.png`, `code-library.png`, `appearance-studio.png`, `theme-color-lab.png`, `wallpaper.png`. Only files that exist are shown. To use `.webp`/`.jpg` or add more, edit `media.screenshots` in `src/data/tools.json`.
- Check what is in place: `node scripts/check-assets.mjs`. Filenames are case-sensitive on Vercel.
- Tip: capture at the app's normal window size and keep each image under about 1 MB (about 2000 px wide is plenty).
