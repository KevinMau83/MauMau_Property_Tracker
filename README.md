# MauMau Property Tracker V3

A static, mobile-friendly web app designed for GitHub Pages.

## What V3 adds
- richer job fields for tax handoff
- purchase/sale closing cost tracking
- loan fee tracking
- annual dashboard with category and vendor summaries
- multiple image/PDF attachments per ledger entry
- stronger entry filtering and sorting
- mileage tracker by job
- printable annual and job reports
- CSV exports for jobs, annual summary, and vendors
- JSON backup/restore
- IndexedDB storage with a separate attachment store
- installable PWA behavior

## Deploy to GitHub Pages
1. Create a GitHub repo.
2. Upload all files from this folder.
3. In repo settings, enable GitHub Pages from the main branch root.
4. Open the deployed URL on your phone and use "Install" if supported.

## Storage model
- day-to-day storage is kept in the browser on your phone/device using IndexedDB
- backups can be exported as JSON and restored later
- this version does not do automatic Google Drive sync yet; use exported backups for safety

## Recommended workflow
- keep each property as its own job
- attach receipts and PDFs to each expense/income line
- export a backup regularly
- use the annual report and job report for tax handoff


V4 updates:
- MauMau logo branding and light blue design system
- favicon, Apple touch icon, and PWA app icons
- branded splash/loading screen
- dark mode toggle with clearer labels
- branded PDF/print report headers using the MauMau logo
- updated service worker cache for app assets
