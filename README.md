# My Apps

A personal PWA catalog of all my apps and projects.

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
     "local": "",
     "stack": "PWA",
     "status": "live"
   }
   ```
2. Update `"updatedAt"` at the top of the file.
3. Bump the cache version in `public/sw.js` (e.g. `my-apps-v2`).
4. Commit + push to GitHub (Vercel will auto-deploy if connected).

## Local preview

Open `public/index.html` with a static server, e.g.:

```bash
npx serve public
```
