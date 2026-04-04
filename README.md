# MauMau Property Tracker V6.1

This is the corrected V6.1 package for GitHub Pages.

## What is fixed in V6.1
- version labels are aligned to V6.1
- the README now matches the actual build
- manifest and service worker now match the live build
- stronger cache-busting for GitHub Pages and installed app updates
- mobile-first layout remains in place
- Google Drive export remains included

## Deploy / update on GitHub Pages
1. Replace all existing repo files with the files in this folder.
2. Commit the changes.
3. Open the live GitHub Pages URL in Safari.
4. Refresh once or twice so the new service worker installs.
5. Re-add to Home Screen if you installed an older version before.

## Storage model
- day-to-day storage stays in the browser on your phone/device using IndexedDB
- backups can be exported as JSON and restored later
- Google Drive export is supported after you add your own Google OAuth client ID

## Recommended workflow
- keep each property as its own job
- attach receipts and PDFs to each ledger line
- export a backup regularly
- use the annual and job reports for tax handoff
