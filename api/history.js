export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");

  const rawMode = String(req.query.mode || "WinGo_30S");
  const mode = /^[A-Za-z0-9_]+$/.test(rawMode) ? rawMode : "WinGo_30S";
  const targetUrl = `https://draw.ar-lottery01.com/WinGo/${mode}/GetHistoryIssuePage.json?ts=${Date.now()}`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json"
      }
    });
    const text = await response.text();
    res.status(response.status).send(text);
  } catch (err) {
    res.status(502).json({ code: 1, error: "Upstream fetch failed", data: { list: [] } });
  }
}
