# Interview OS
A mobile-first, static behavioral interview preparation app. No build step, backend or third-party runtime dependencies.

## Deploy to GitHub Pages
Upload the contents of this folder (including index.html) directly into the repository root on main. In Settings → Pages choose Deploy from a branch, main, /(root), and Save. Wait for the deployment to finish.

Do not upload your personal story pack or exported backups to the repository. GitHub Pages is public. The app itself contains no personal answers. Import a separate private JSON story pack using Settings & data. Imported content and progress stay in browser localStorage, which is not encrypted or access-controlled by the app. Keep a private backup and avoid confidential client or employer information. Updates to the site source can read local browser storage, so use only a trusted repository and review changes.

## Use
Import a JSON pack, study each day's STAR, technical notes, follow-ups and flashcards, and practice aloud with a timer. Export backups for transfer between devices. On iPhone, open the deployed HTTPS URL in Safari, Share → Add to Home Screen, then import from Files in the installed app. Progress is local to each browser/app environment, not cloud-synced.

## Local testing
Run `python -m http.server 8000` in the repository root and open http://localhost:8000. A service worker caches the app after the initial online visit; localStorage retains story data on the same browser origin. Refresh online after upgrades.

## Pack schema
JSON object: `{"kind":"interview-os-stories","version":1,"stories":[...]}`. Each story requires a unique integer day (1–30), title, question, and star object with situation, task, action, result strings. Optional fields: short, status ("review" for drafts), caution, tags (strings), metrics (label/value/note), architecture (strings), technical (strings), code (title/text), followups and flashcards (q/a), variants, confirmed and verify (strings). Import merges stories by day while preserving local notes and progress.
