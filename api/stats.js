const SUPABASE_FUNCTION_URL =
  "https://osfcgfkysncmelyrnqaq.supabase.co/functions/v1/sahha-net-api";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_RH2du6BZ0p9Gw6_LHUA8Bw_TJKE3ELW";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const upstream = await fetch(`${SUPABASE_FUNCTION_URL}/stats`, {
      method: "GET",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
      cache: "no-store",
    });

    const raw = await upstream.text();
    let data;
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = { error: "Invalid response from research database" };
    }

    return res.status(upstream.status).json(data);
  } catch {
    return res.status(502).json({ error: "Research database is temporarily unavailable" });
  }
}
