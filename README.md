# Interview OS v2 — encrypted story library

A mobile-first static interview practice app. The **application website and repository are public**. Only encrypted stories may be published. This is local browser encryption, not server-side login. A sufficiently strong unique passphrase is vital because the encrypted file is publicly downloadable and could be attacked offline.

## Upgrade an existing v1 site

1. Replace the application files in the repository root on `main` using the v2 ZIP contents. Wait for the GitHub Pages deployment.
2. On the desktop browser where the existing stories are imported, reopen the published app. If needed, hard-refresh. Do not clear browser storage.
3. Go to **Settings & data → Create your encrypted vault**. Choose a unique long passphrase (at least five randomly selected words or a generated password), confirm it, and click **Encrypt and download vault.json**. The encryption happens in the browser; the passphrase is never transmitted.
4. Upload only the resulting `vault.json` to the root of the GitHub repository. Wait for deployment.
5. On another device, open the same website and enter the passphrase. No private JSON import required. The encrypted story file is checked on startup and when returning to the app online; check manually in Settings if needed.

## Add new stories

On a trusted desktop, unlock the vault, import an updated private JSON pack through Settings, then click **Create updated vault.json**. Upload that encrypted file to GitHub, replacing the older one. Use the same passphrase. The next time the other device loads or checks the updated library it receives the new stories. Notes/progress are encrypted on each device, not synchronized.

## Privacy and recovery

The public file uses AES-256-GCM with a PBKDF2-SHA256-derived key (600,000 iterations), random salt and random IV. The passphrase and keys are held only in memory while the app is unlocked. Lock when finished. Device-specific workspace data is encrypted after migration from v1. Imported stories are not stored as readable localStorage once encrypted persistence succeeds. Before migration, the original v1 workspace is still readable on that device. Keep a private backup, never publish the readable JSON or backup, and save the passphrase privately. Backups exported using the original backup action are readable and must be kept private.

A trusted deployment is required: GitHub Pages serves JavaScript that can access data while unlocked, and other same-origin scripts can access browser storage. Protect your GitHub account and review changes. Do not store confidential information you are not authorized to retain. If you forget your passphrase, there is no reset; use a separate readable private backup to create a new vault. Old public encrypted revisions may remain in Git history. Do not change the passphrase without planning recovery of local data.

## Local/offline

After the first successful online visit and unlock, the cached encrypted story pack may be unlocked offline. On iPhone, use Safari → Share → Add to Home Screen. Open the installed app online and unlock. No backend or paid service is required.
