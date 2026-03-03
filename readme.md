# ExpenseTrack PWA

A full-featured personal expense tracker Progressive Web App.

## Files
- `index.html` — Main app (all UI, logic, charts, export)
- `sw.js` — Service Worker (offline caching, background sync)
- `manifest.json` — PWA manifest (install prompt, icons, theme)

## Features
- 🔒 PIN lock screen (4-digit, secure)
- 💸 Expense & income entry (date, category, amount, note)
- 📊 Monthly pie + 6-month bar/line charts
- 📤 Export: Excel (.xlsx), CSV, JSON backup/restore
- 🎯 Budget limits with visual progress bars
- 📡 100% offline — works without internet after first load
- 📱 Installable to home screen (Android + iOS)

## How to Host (Free Options)

### Option 1: Netlify (easiest)
1. Go to netlify.com → "Add new site" → "Deploy manually"
2. Drag and drop the entire `expense-pwa` folder
3. Done! You get a free HTTPS URL instantly

### Option 2: GitHub Pages
1. Create a new GitHub repo
2. Upload all 3 files
3. Go to Settings → Pages → Source: main branch → /root
4. Access at: https://yourusername.github.io/repo-name

### Option 3: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the folder
3. Follow the prompts

## Install on Phone (after hosting)

### Android (Chrome)
1. Open your hosted URL in Chrome
2. Tap ⋮ menu → "Add to Home screen"
3. Tap "Add" — app icon appears on home screen!

### iPhone (Safari)
1. Open your hosted URL in Safari
2. Tap Share button → "Add to Home Screen"
3. Tap "Add"

## Offline Usage
The service worker caches all files after first visit.
All data is stored in localStorage — no server needed.
