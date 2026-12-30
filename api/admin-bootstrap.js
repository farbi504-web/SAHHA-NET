export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const expected = process.env.SAHHA_ADMIN_BOOTSTRAP_TOKEN;
  const supplied = typeof req.query.token === "string" ? req.query.token : "";
  if (!expected || supplied.length !== expected.length || supplied !== expected) {
    return res.status(404).json({ error: "Not found" });
  }

  try {
    const upstream = await fetch(
      "https://osfcgfkysncmelyrnqaq.supabase.co/functions/v1/sahha-net-api/admin-bootstrap",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-bootstrap-secret": expected
        },
        body: JSON.stringify({ email: "admin@hattatba.dz" }),
        cache: "no-store"
      }
    );
    const raw = await upstream.text();
    let data;
    try { data = raw ? JSON.parse(raw) : {}; }
    catch { data = { error: "Invalid response from invitation service" }; }
    return res.status(upstream.status).json(data);
  } catch {
    return res.status(502).json({ error: "Invitation service is unavailable" });
  }
}
