# StudyGames — The Grand Library

A top-down, pixel-art English learning tycoon. **English is the only world.** The library earns coins from rooms and employees; answering exam-review questions earns extra coins and XP.

## Play

- Answer ENG130 final-review multiple-choice questions in a **full-window, large-format Study Center**.
- Upgrade six library rooms, hire four types of staff, and watch the pixel-art library grow.
- Correct answers earn coins and XP. A streak earns additional coins.
- The game includes 56 built-in questions and works even if the Sheet connection is not configured.
- Coins, achievements, staff and question history currently save only to the browser's localStorage.

## Google Sheets database

The Google Sheet **StudyGames Database** contains these tabs:
- **Questions** — live quiz bank; edit question, options, correct answer, explanation and enabled flag.
- **Buildings, Staff** — reference data for library costs and passive income.
- **Players, GameSaves, AnswerLog** — reserved tables for a future authenticated account/save backend.
- **Config** — connection/schema information.
- **Setup** — connection checklist.

**Current integration:** Vercel reads the **Questions** tab via a read-only Google Apps Script web app. Changes in Questions appear on the site after a short cache period or refresh. Building/staff configuration and progress are still implemented in the app; these other tabs are not synchronized yet.

### Step 1 — Create the read-only Google Apps Script endpoint

1. Open the **StudyGames Database** Google Sheet.
2. In the Google Sheets menu, choose **Extensions → Apps Script**.
3. Delete the initial code and paste:

```javascript
function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Questions");
  if (!sheet) throw new Error("Questions tab not found");
  const rows = sheet.getDataRange().getValues().slice(1);
  const questions = rows
    .filter(row => String(row[0]).trim() && String(row[11]).toUpperCase() === "TRUE")
    .map(row => {
      const answers = [row[5], row[6], row[7], row[8]]
        .map(value => String(value).trim())
        .filter(Boolean);
      const correct = "ABCD".indexOf(String(row[9]).trim().toUpperCase());
      return {
        id: String(row[0]).trim(),
        topic: String(row[2]).trim() || "English",
        difficulty: ["Easy", "Medium", "Hard"].includes(String(row[3])) ? String(row[3]) : "Medium",
        text: String(row[4]),
        answers: answers,
        correct: correct,
        explanation: String(row[10])
      };
    })
    .filter(q => q.text && q.answers.length >= 2 && q.correct >= 0 && q.correct < q.answers.length);
  return ContentService.createTextOutput(JSON.stringify({ questions: questions }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Save as **StudyGames Questions API**.
5. Click **Deploy → New deployment**. Select **Web app**.
6. Set **Execute as: Me**, and **Who has access: Anyone**.
7. Click **Deploy**, authorize your own script, and copy the **Web app URL**, which ends in `/exec`.

**Privacy note:** This endpoint makes enabled quiz questions and their correct answers accessible to anyone with the web app link. It **does not publish your whole spreadsheet** or any game-save/player data. Do not add private fields to the Questions tab.

### Step 2 — Connect Vercel

1. In [Vercel](https://vercel.com/dashboard), open the **StudyGames** project linked to `Rgorin/StudyGames`. If there isn't one, import the GitHub repository and choose **Vite** (build `npm run build`, output `dist`).
2. Open **Settings → Environment Variables**.
3. Create a production environment variable named `STUDYGAMES_SHEET_API_URL`. Paste the Apps Script `/exec` URL as its value.
4. Redeploy the latest commit from the **main** branch (or trigger another push).
5. Open `https://YOUR-VERCEL-SITE/api/questions` and confirm you see a JSON object containing `questions`. Then open the game, click **Answer Questions**, and confirm the source says **Google Sheets**.

When you edit the spreadsheet, refresh the game after a few minutes to see updates (the endpoint is cached for about 2 minutes).

### Troubleshooting

- `/api/questions` returns 503: the environment variable is missing; add it and redeploy.
- Returns 502: verify the Apps Script deployment has **Anyone** access, deploy the latest script version, and open the `/exec` URL yourself to inspect the JSON.
- The study screen says **Built-in**: the connection failed or isn't configured. The offline questions still work.
- Local development through `vite` doesn't run Vercel functions; use the Vercel deployment to test the integration.
- Do **not** put Google service-account keys, edit credentials, or a Sheets write token in browser JavaScript.

## Local development

```bash
npm install
npm run dev
npm run build
```

This application uses Vite, React, TypeScript, Canvas 2D and browser localStorage. **Account-based saves, cross-device progress, and full sheet-controlled economic balancing still require a separately secured backend.**
