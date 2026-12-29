# Interview OS V4 — Investment Management Architecture
This release upgrades the existing V3 app with an interactive training lab under Technical & projects. It retains existing routes, storage keys, encryption and merge behavior.

## How to install
1. On a trusted desktop, unlock your current Interview OS and export a private backup. Keep your passphrase and existing vault.json.
2. Unzip the release. Copy the contents to the root of the existing GitHub Pages repo and preserve your existing encrypted vault.json. This ZIP contains only application source and synthetic training data; no personal story pack or vault.
3. Wait for deployment, then reload online and unlock. Open Technical & projects → Interactive $1 billion SMA lab.
4. Under Settings & data → Import JSON, import the separate investment architecture private JSON. It adds nine topics by ID and preserves your other topics, stories, notes and progress. It also works in unmodified V3 (text diagrams, answers and flashcards only).
5. Create updated vault.json from your unlocked workspace and upload ONLY that encrypted file to your GitHub repo. Never publish the readable private JSON or your backups.
6. On iPhone, reload online, unlock and check Technical. Use the Settings update check if needed. Do not clear site data.

## What is included
- Eight interactive modules: architecture, IBOR/trading/cash, ABOR/PBOR/custody, Security Master, duration/DV01, returns, five investigation cases, and PRISM-style curation.
- Nine companion Technical entries in the separate JSON, including 39 follow-up questions and flashcards.
- The lab is synthetic and independent of the vault; no real account data or actual proprietary interfaces.
- The exact Wellington/MSIM configuration is unverified. This is interview training, not production documentation.

## V3 documentation (retained for reference)

# Interview OS V3 — personal interview workspace

A mobile-first static interview practice app with three chapters:
- About yourself — career and introductory questions.
- Behavioral — 15-story STAR practice plan, technical notes and follow-ups.
- Technical & projects — architecture, code examples, follow-ups and flashcards.

There is no backend or build step. Mock practice supports all chapters. The app and repository are public; **only encrypted personal content may be published**. Local browser encryption is not a server-side login. The encrypted vault is publicly downloadable; a strong unique passphrase is essential.

## Upgrade an existing V2 GitHub Pages site

1. On your trusted desktop, unlock the current app and export a private backup in **Settings & data**. Keep it private and retain your existing passphrase. Do not clear browser storage.
2. Extract the V3 release ZIP. Upload the **contents** (not the ZIP itself) to the root of your existing `main` branch. Leave the existing `vault.json` in place. Wait for GitHub Pages deployment.
3. Open/reload your existing published site; use a hard refresh if needed. Unlock with your existing passphrase.
4. In **Settings & data → Import JSON**, choose the separate private V3 content pack. It merges matching days/topics and retains existing stories, notes and practice marks. The update pack includes Days 9–15, career questions and technical topics; Days 1–8 are already in your existing vault.
5. Verify that all 15 behavioral stories, 11 career questions, and 9 technical topics are present. Then select **Create updated vault.json**. The app encrypts the complete merged library with the current passphrase in the browser.
6. Upload **only the resulting encrypted vault.json** to the GitHub repository root, replacing the old vault. Never upload the readable content pack or backup. Wait for deployment.
7. On iPhone: reopen the same GitHub Pages URL in Safari (or the home-screen app), unlock with the same passphrase and check the three chapters. If an unlocked app shows older content, select **Settings & data (IO icon) → Check GitHub for updates** or reload online. Do not clear site data to update.

Fresh installs: import a private pack in the app, create a vault with at least five random words or a generated long password, then publish only the encrypted vault file. The V3 incremental pack alone does not contain the earlier eight stories; keep your original vault/backup.

## Privacy and recovery

The public encrypted file uses AES-256-GCM with a PBKDF2-SHA256-derived key (600,000 iterations), random salt and random IV. The passphrase is not uploaded or saved by the app; it and the decrypted content are held in memory while unlocked. Lock when finished. Device-specific practice notes and marks are encrypted locally, not synced with GitHub. Before creating a vault, legacy local workspace storage is readable. Exported backups are readable and must remain private.

A trusted deployment is required: GitHub Pages serves JavaScript that can access data while the app is unlocked, and other same-origin scripts can access browser storage. Protect your GitHub account, review source updates and avoid retaining confidential information you are not authorized to retain. If you forget the passphrase, there is no password reset; use your separate private backup to create a new vault. Old encrypted revisions may remain in public Git history.

## Verification and offline usage

After a successful online load and unlock, cached encrypted content is designed to work offline. On iPhone, open in Safari → Share → Add to Home Screen. Open the installed app online and unlock. Local progress may differ across browsers or installed app surfaces.

Answers are practice drafts, not certifications of your actual work. Check the Facts & notes tabs; SQL/Python samples use fictional schemas. Never treat illustrative examples or unverified estimates as actual accomplishments.
