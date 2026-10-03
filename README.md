# Asternel web platform

`npm install` then `npm run dev`. Build: `npm run build`.

- Content lives in `src/data/*.json` and `src/config/site.json`. Add a project by adding an entry to `apps.json`, `games.json` or `tools.json`; its page, directory card, status table row and sitemap entry follow automatically.
- Placeholders are literal bracketed tokens, e.g. `[ASTERNEL_DOMAIN]`, `[OFFICIAL_SUPPORT_EMAIL]`, `[LEGAL_EMAIL]`, `[PRIVACY_EMAIL]`, `[SECURITY_EMAIL]`, `[CAREERS_EMAIL]`, `[EFFECTIVE_DATE ...]`, `[REGISTERED_ENTITY_DETAILS ...]`. Search the repo for `[` followed by capital letters to find them.
- Backend boundaries: `src/services/support.js` (set `VITE_SUPPORT_ENDPOINT`). Accounts, store, docs and downloads have no service yet and are shown as planned.
- Legal documents are initial frameworks and need professional legal review before production use.
- Releases: add entries to `src/data/releases.json` (`project`, `version`, `date`, `notes`, `downloads`). A project's version, download links and changelog appear only from there.
