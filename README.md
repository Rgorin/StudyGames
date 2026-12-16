# StudyGames — English Library + Social Studies Tycoon

Two independent games: a library tycoon where answering ENG130 English review questions funds rooms, furniture, staff, and upgrades, and a social studies civilization tycoon. The game has 161 built-in questions and can load questions from Google Sheets.


## Social Studies — Empire of Eras

The arcade has a **second, independent historical city tycoon**, alongside the existing English Grand Library. From the game-selection screen, choose **Empire of Eras** to play.

- Twelve unlockable landmarks across the Ancient World, Classical Age, Middle Ages, Renaissance, Scientific Revolution, Industrial Age, and Modern World.
- Upgrade each building to increase passive coin income. Correct social studies answers earn extra coins and XP. The game tracks accuracy, streaks, and six milestones.
- Social studies progress saves in the browser at `studygames-history-v1`, independently of the English save. **History saves are currently device-local**; the English cloud profile does not synchronize history progress.
- The initial eight sample questions are in [`src/historyQuestions.ts`](./src/historyQuestions.ts). Add the user's supplied social studies questions **there**, never to `src/game.ts` (English).
- The social studies tycoon requests `GET /api/questions?subject=history` and can optionally use a **separate** Google Apps Script deployment via Vercel's `STUDYGAMES_HISTORY_SHEET_API_URL` environment variable. Until configured, the game uses its included history questions. The existing `STUDYGAMES_SHEET_API_URL` remains English-only.
- The history Google Apps Script response must use `{ "questions": [...] }`, with each question containing `id`, `topic`, `difficulty` (Easy/Medium/Hard), `text`, `answers` (2–4 strings), `correct` (zero-based index), and `explanation`.
- Keep each history question's ID unique and stable across updates, so mastery/previously-missed tracking stays consistent.

## Save your progress — cloud profiles

The **Save your progress** button in the top bar opens **Open a profile** or **Create a profile**. Creation requires a 2–32 character profile name and an available, globally unique **8-digit numeric PIN**. The form checks PIN availability automatically when 8 digits are entered.

- **Create profile:** uploads the current browser's game to Google Sheets and creates a secure login session.
- **Open profile:** enter the exact profile name and PIN on any device; loads saved coins, XP, rooms, upgrades, staff, study history and **New / Seen before / Previously missed** states.
- **Welcome banner:** the top bar shows the active profile, plus cloud saved/saving/offline/conflict status.
- **Automatic cloud saves:** on game actions and periodically; local backup remains in the current browser.
- **Conflict handling:** if another device saved a newer revision, this device stops uploading rather than silently overwriting. Open the profile menu and select **Reload cloud save**.
- **Sign out:** ends the current session and starts a new local guest game on that device.

**IMPORTANT:** the profile service is implemented in code, but **does not work until you publish the Google Apps Script and configure the Vercel environment variable** below. Without those steps, the game stays in guest/local-only mode. No profiles have been created.

### Connect your existing StudyGames Database

Spreadsheet: https://docs.google.com/spreadsheets/d/1wapyKMdMsJfMON22GdYltHOJ23T88ckgwVYEKCTQyN0/edit

1. Open that spreadsheet, then **Extensions → Apps Script**.
2. Replace the entire previous script (including the old read-only question script) with **[google-apps-script/Code.gs](./google-apps-script/Code.gs)** from this repository. Do not paste only the new account functions: it also contains the question endpoint.
3. Click **Save**. Choose **Deploy → Manage deployments → Edit → New version** if you already deployed the old questions script; otherwise choose **Deploy → New deployment → Web app**.
4. Set **Execute as: Me** and **Who has access: Anyone**, then authorize and deploy.
5. Copy the Web app URL ending in **/exec**.
6. In Vercel, open the project that actually serves StudyGames. Go to **Settings → Environment Variables**. Add or update `STUDYGAMES_SHEET_API_URL` with the `/exec` URL. Select **Production** and any other environment where profiles should work.
7. **Redeploy the current main branch** (or trigger a fresh deployment after adding the variable).
8. Verify the site: open **Save your progress → Create a profile**, enter a name and 8-digit PIN, wait for **This PIN is available**, and save. On another browser/device, choose **Open a profile** and enter the same credentials. You should see the same game and previously-missed question statuses.

If you deployed before, Google Apps Script requires **a new deployment version when you change the script**. Merely pressing Save in the editor does not update the deployed `/exec` web app.

### Data and security

- The spreadsheet stays **private**. Only the Apps Script Web app executes with the owner's Google Sheets privileges. Do **not** publish the spreadsheet itself.
- PINs are **never stored in plain text**. The script uses salted HMAC-SHA256 hashes and a secret pepper stored in **Apps Script Properties**. The deterministic, keyed PIN lookup hash is used for global PIN availability.
- The sessions tab stores **token hashes**, never the raw bearer tokens. Sessions expire after 30 days. Do not share login PINs or session tokens.
- Login attempts are rate-limited per profile name. An 8-digit PIN is required. This is a **simple name + PIN system**, not the security of a full email/SSO identity provider; **there is no automated PIN recovery**.
- Anyone who can **edit the spreadsheet or bound Apps Script** may be able to inspect or change account data. Share editing access only with trusted administrators.
- The API proxy is **`/api/profile`** and is POST-only. Browser code does not directly call the Apps Script Web app URL. No admin secret belongs in frontend code.
- Google Sheets is not a high-traffic transactional database. This is suitable for a small private study game, not large-scale public sign-ups.
- **Players** stores display names and PIN hashes, **Sessions** stores session-token hashes, **GameSaves** stores the complete game save with **Learning JSON** for question statuses, and **Questions** stores editable question content. **AnswerLog** remains available but is not populated by this implementation.

### Troubleshooting

- The profile form says **Cloud profiles are not connected**: check that `STUDYGAMES_SHEET_API_URL` is present in the serving Vercel project and redeploy.
- Profile form says **Cloud connection unavailable**: verify the Apps Script deployment is the newest version, uses **Anyone** access, and opens its `/exec` URL without asking a visitor to sign in.
- Questions remain on **Built-in**: `/api/questions` could not reach or parse the deployed Google Sheets endpoint; the built-in questions still work offline.
- The profile says **Sync conflict**: another device changed the profile. Reload the newer cloud save rather than overwriting it.
- The profile says **PIN unavailable**: select another unused PIN. The profile name must also be unique.
- Apps Script is inaccessible from the Vercel project or the connected account lacks permission: you must configure the deployment from the account with access to the project.
- Local Vite dev server (`npm run dev`) does not execute the serverless `/api/profile` or `/api/questions` functions; use the deployed Vercel site to test.
- Do not upload or commit live PINs, bearer session tokens, Google service-account keys, or edit credentials.

## Play and development

```bash
npm install
npm run dev
npm run build
```

Use the **Learn Mode** to answer questions indefinitely. New, seen, and previously missed questions are selected adaptively; questions answered correctly clear their missed status. The new room/furniture map has upgradable items, a small employee and visitor simulation, and rewards tied to studying.

Your progress is always saved locally by default. After a configured profile is created or opened, the cloud save becomes authoritative on that browser. Switching devices while both tabs are active may trigger a revision conflict by design.
