# Changelog

## 2026-12-08 — Catalog corrections

**Project:** `my-apps`

**What changed (plain English):** Fixed several catalog entries against the
actual live apps. TRE App now has its live URL and GitHub repo, and the
duplicate "TRE App Cloud" entry was merged into it. Simply Hindi was removed.
Pocket Kings is a pool match library, not a poker game, so its description and
icon were corrected. House Inventory now links to its live Vercel deployment
and has an accurate description. Marginalia was corrected to a books-and-movies
library and moved to the Media category.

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
