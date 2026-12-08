# My Apps

A vibrant personal PWA catalog of all my apps and projects.

## Features

- Searchable-free, filter-first browsing by category (All + each category).
- **Pin favorites** with the ☆/★ button on any card. Pins are stored in
  `localStorage` and move pinned apps to the top, plus a `★ Pinned` filter.
- Color-coded category accents and status badges (`live`, `in progress`,
  `local / Pi`).
- Installable PWA with offline shell caching.

## Update when a new app is created

1. Edit `public/data/apps.json` and add a new entry:
   ```json
   {
     "id": "my-new-app",
     "name": "My New App",
     "icon": "🚀",
     "category": "Tools",
     "description": "What it does.",
     "github": "https://github.com/ptonline33/my-new-app",
     "vercel": "https://my-new-app.vercel.app",
     "web": "",
     "local": "",
     "stack": "PWA",
     "status": "live"
   }
   ```
   Use `web` for apps hosted somewhere other than Vercel, and `local` for
   LAN/Pi apps.
2. Update `"updatedAt"` at the top of the file.
3. Bump the cache version in `public/sw.js` (e.g. `my-apps-v5`).
4. Commit + push to GitHub (Vercel auto-deploys on `master`).

## Local preview

Open `public/index.html` with a static server, e.g.:

```bash
npx serve public
```
