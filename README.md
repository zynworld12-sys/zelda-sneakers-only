# ZELDA — Sneakers Only
React + Vite app. Run: `npm install && npm run dev`. Build: `npm run build` (output `dist/`).

## Upload to GitHub
1. github.com → **+ → New repository** → name it `zelda-sneakers` → **Create repository**.
2. Unzip this file. On the new repo page click **uploading an existing file**.
3. Drag in the files and folders inside the unzipped folder (not the zip). Do not upload `node_modules`.
4. Write a message ("Add ZELDA app") and click **Commit changes**.
5. Optional: import the repo in Vercel (Framework: Vite, build `npm run build`, output `dist`).

## Demo vs production
Data lives in the browser (localStorage). Before real money or users you need a backend for: Google OAuth, real escrow with a licensed payment partner, document OCR, and server-side image checks. Sneaker photos are checked in the browser with MobileNet.
