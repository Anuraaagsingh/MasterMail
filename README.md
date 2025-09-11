# MasterMail - Vercel-ready demo

This project is a Vite + React + Tailwind demo of MasterMail with:
- split components
- Dexie.js persistence (IndexedDB)
- contrast-check script (node) to produce a small accessibility report

## Quick local run

1. Install:
   npm install

2. Run dev server:
   npm run dev

3. Build:
   npm run build

4. Contrast check:
   npm run contrast-check
   -> outputs `contrast-report.json` in project root

## Vercel
- Push to GitHub
- Create a new Vercel project from the repo
- Build command: `npm run build`
- Output directory: `dist`
- Vercel will use Node >= 18 (package.json declares engines)

If you plan to integrate Gmail API/OAuth, add client IDs in environment variables and consider a small backend for secure token storage.
