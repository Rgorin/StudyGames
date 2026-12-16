// Vercel serverless endpoint for the read-only StudyGames question database.
// The Google Apps Script URL is stored in a Vercel environment variable, not in browser code.
export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const subject = String(req.query?.subject || "english").toLowerCase();
  if (!["english", "history"].includes(subject)) return res.status(400).json({ error: "Invalid subject" });
  const endpoint = subject === "history" ? process.env.STUDYGAMES_HISTORY_SHEET_API_URL : process.env.STUDYGAMES_SHEET_API_URL;
  if (!endpoint) return res.status(503).json({ error: "The requested subject question bank is not configured." });
  let url;
  try { url = new URL(endpoint); } catch { return res.status(500).json({ error: "Invalid server configuration" }); }
  if (url.protocol !== "https:" || url.hostname !== "script.google.com" || !url.pathname.startsWith("/macros/s/") || !url.pathname.endsWith("/exec")) {
    return res.status(500).json({ error: "Invalid Google Apps Script URL" });
  }
  try {
    const response = await fetch(url.toString(), { method: "GET", redirect: "follow", signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Sheet API returned " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.questions)) throw new Error("Invalid sheet response");
    const questions = data.questions.filter(q =>
      q && typeof q.id === "string" && typeof q.topic === "string" &&
      typeof q.text === "string" && Array.isArray(q.answers) &&
      q.answers.length >= 2 && q.answers.length <= 4 &&
      q.answers.every(a => typeof a === "string") &&
      Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.answers.length &&
      typeof q.explanation === "string" &&
      ["Easy", "Medium", "Hard"].includes(q.difficulty)
    ).slice(0, 500);
    if (!questions.length) throw new Error("No active questions");
    res.setHeader("Cache-Control", "public, s-maxage=120, stale-while-revalidate=600");
    return res.status(200).json({ questions });
  } catch (error) {
    console.error("StudyGames question sync failed:", error instanceof Error ? error.message : "Unknown error");
    return res.status(502).json({ error: "Unable to fetch Google Sheets questions. The game uses built-in questions as fallback." });
  }
}
