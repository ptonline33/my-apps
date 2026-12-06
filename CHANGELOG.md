# Changelog

## 2026-12-05 — Initial release

**Project:** `my-apps`

**What changed (plain English):** Created a personal "My Apps" PWA that lists
all apps/projects in one place, with search, category filters, and links to
open each app (Vercel/local/GitHub).

**Technical:**
- New static PWA in `/home/ptalwar/Projects/my-apps` (`public/`).
- `public/data/apps.json` is the single source of truth (27 apps cataloged).
- PWA manifest + service worker (network-first for apps.json) + icons.
- `vercel.json` sets `outputDirectory` to `public` for static deploy.

**Verification:**
- `python3 -m json.tool public/data/apps.json` validated.
- Local static serve + manual smoke check of page/data/assets.
