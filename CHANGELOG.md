# Changelog

## 2026-12-19 — Add The Gnostic Jesus to catalog

**Project:** `my-apps` (catalog entry for `gnostic-jesus-pwa`)

**What changed (plain English):** Added the new Gnostic Jesus reading PWA to the catalog so it can be opened from My Apps. It links to the live Vercel app and its GitHub repo.

### Technical details
- Added `gnostic-jesus-pwa` entry to `public/data/apps.json` (Reading / Spiritual, PWA, live, Vercel URL `https://gnostic-jesus-pwa.vercel.app`, GitHub `ptonline33/gnostic-jesus-pwa`).
- Bumped service worker cache version `my-apps-v8` → `my-apps-v9` in `public/sw.js`.

### Verification
- `python3 -m json.tool public/data/apps.json` passed; confirmed the new entry has the Vercel URL.
- Fetched `https://gnostic-jesus-pwa.vercel.app/` and `data.json`: app shell serves and content has 7 sections / 21 original chapters.

## 2026-12-19 — Point Linux Path Trainer catalog entry at Vercel

**Project:** `my-apps` (catalog entry for `linux-path-trainer`)

**What changed (plain English):** The Linux Path Trainer entry no longer opens a local file. It now links to the live Vercel app, shows its GitHub repo, and is marked live.

### Technical details
- Updated the `linux-path-trainer` entry in `public/data/apps.json`: `github` = `https://github.com/ptonline33/linux-path-trainer`, `vercel` = `https://linux-path-trainer.vercel.app`, cleared `local`, set `status` to `live`.
- Set `updatedAt` to `2026-12-19`.
- Bumped service worker cache version `my-apps-v7` → `my-apps-v8` in `public/sw.js`.

### Verification
- `python3 -m json.tool public/data/apps.json` passed; confirmed the entry has the Vercel URL and no local path.
- Fetched `https://linux-path-trainer.vercel.app/` and confirmed it serves the deployed app.

## 2026-12-18 — Add Linux Path Trainer to catalog

**Project:** `my-apps` (catalog entry for `linux-path-trainer`)

**What changed (plain English):** Added **Linux Path Trainer** to the My Apps catalog. It's a local PWA/companion that provides hands-on Linux terminal and Application Support (Operations) exercises to follow along with linux-path.com, tailored to this Omarchy/Arch machine.

**Technical:**
- Added `linux-path-trainer` entry to `public/data/apps.json` (Learning, PWA, in progress, local `file:///home/ptalwar/Projects/linux-path-trainer/public/index.html`); set `updatedAt` to `2026-12-18`.
- Bumped service worker cache version `my-apps-v6` → `my-apps-v7` in `public/sw.js`.

**Verification:** `apps.json` parses; local PWA assets for `linux-path-trainer` served with HTTP 200 (`index.html`, `data/exercises.json`, `sw.js`, `manifest.webmanifest`).


## 2026-12-18 — Remove Readalong Calm

**Project:** `my-apps` (also removed `readalong-calm` project)

**What changed (plain English):** Removed the Readalong Calm app from the
catalog. The Readalong Calm GitHub repo and Vercel project were deleted, and
the local `~/Projects/readalong-calm` folder was removed at the user's request.

**Technical:**
- Removed `readalong-calm` entry from `public/data/apps.json` (29 -> 28 apps);
  set `updatedAt` to `2026-12-18`.
- Bumped service worker cache version `my-apps-v5` → `my-apps-v6` in
  `public/sw.js` so clients refresh the catalog.
- Vercel project `readalong-calm` deleted via `vercel project remove`.
- GitHub repo `ptonline33/readalong-calm` deletion requested but `gh` auth on
  this machine is invalid (needs re-auth) — see verification.

**Verification:** `apps.json` parses and no longer contains `readalong-calm`;
`vercel projects ls` no longer lists `readalong-calm`. Local folder removed.
GitHub deletion pending re-auth.

## 2026-12-13 — Add Readalong Calm

**Project:** `my-apps`

**What changed (plain English):** Added the new **Readalong Calm** app to the
catalog, right after Readalong. It is a calmer read-and-listen PWA featuring
metta, a ten-minute guided loving-kindness meditation, the Gratitude book, and
a TMJ guide.

**Technical:**
- Added `readalong-calm` entry to `public/data/apps.json` (29 apps total);
  bumped `updatedAt` to `2026-12-13`.
- App points to `https://github.com/ptonline33/readalong-calm` and
  `https://readalong-calm.vercel.app`; icon 🧘; category
  `Reading / Spiritual`; stack `PWA`; status `live`.
- Bumped service worker cache version `my-apps-v4` → `my-apps-v5` in
  `public/sw.js` so clients refresh the catalog.

**Verification:** JSON parsed successfully and the entry sits at index 8
(directly after `readalong`); diff is limited to the new entry, `updatedAt`,
and the cache version.

## 2026-12-08 — Catalog corrections

**Project:** `my-apps`

**What changed (plain English):** Fixed several catalog entries against the
actual live apps. TRE App now has its live URL and GitHub repo, and the
duplicate "TRE App Cloud" entry was merged into it. Simply Hindi was removed.
Pocket Kings is a pool match library, not a poker game, so its description and
icon were corrected. House Inventory's Vercel link was removed because
`house-inventory.vercel.app` belongs to an unrelated project and no House
Inventory deployment exists in the account, so it stays in progress with no
link. Marginalia was corrected to a books-and-movies library and moved to the
Media category.

**Files:** `public/data/apps.json`, `CHANGELOG.md`.

## 2026-12-08 — Vibrant refresh, pins, and catalog cleanup

**Project:** `my-apps`

**What changed (plain English):** Gave the catalog a colorful aurora-style
refresh with animated gradients, colorful category accents, and card
animations. Removed the search bar so category filters are the main way to
browse. Added pinning: tap the ☆ on a card to keep it at the top, with a
`★ Pinned` filter and pins saved in the browser. Removed the Ram Dass App,
Kripalu PWA, Folio, Break & Run, Service Desk Academy, and CloudTorrent
entries, and added **Torrent Box**.

**Files:** `public/index.html`, `public/app.js`, `public/styles.css`,
`public/manifest.webmanifest`, `public/sw.js`, `public/data/apps.json`.

## 2026-12-05 — Initial release

**Project:** `my-apps`

**What changed (plain English):** Created a personal "My Apps" PWA that lists
all apps and projects in one place, with categories, search, and links to each
app's GitHub/Vercel/local URL.
