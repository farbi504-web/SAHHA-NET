import adminData from "../SAHHA_NET_Repaired/api/admin-data.js";

const SUPABASE_FUNCTION_URL =
  "https://osfcgfkysncmelyrnqaq.supabase.co/functions/v1/sahha-net-api";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_RH2du6BZ0p9Gw6_LHUA8Bw_TJKE3ELW";

const proxyRoutes = new Set([
  "contact",
  "doctor-survey",
  "patient-survey",
  "pilot-register",
  "stats",
]);

export default async function handler(req, res) {
  const pathname = String(req.url || "").split("?")[0];
  const routeName = pathname.split("/").filter(Boolean).at(-1);

  if (routeName === "admin-data") {
    return adminData(req, res);
  }

  if (!proxyRoutes.has(routeName)) {
    return res.status(404).json({ error: "API route not found" });
  }

  try {
    const upstream = await fetch(
      `${SUPABASE_FUNCTION_URL}/${encodeURIComponent(routeName)}`,
      {
        method: req.method,
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          "Content-Type": "application/json",
        },
        ...(req.method === "GET" || req.method === "HEAD"
          ? {}
          : { body: JSON.stringify(req.body ?? {}) }),
        cache: "no-store",
      },
    );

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
