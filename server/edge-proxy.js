const SUPABASE_FUNCTION_BASE =
  "https://osfcgfkysncmelyrnqaq.supabase.co/functions/v1/sahha-net-api";

export function createSupabaseProxy(route, expectedMethod) {
  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");

    if (req.method === "OPTIONS") return res.status(204).end();
    if (req.method !== expectedMethod) {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const origin = req.headers.origin;
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    if (origin) {
      try {
        const originHost = new URL(origin).host;
        const configuredOrigin = process.env.APP_ORIGIN;
        const allowedHost = configuredOrigin ? new URL(configuredOrigin).host : host;
        if (!allowedHost || originHost !== allowedHost) {
          return res.status(403).json({ error: "Origin not allowed" });
        }
      } catch {
        return res.status(403).json({ error: "Origin not allowed" });
      }
    }

    const projectUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
    const publishableKey = process.env.VITE_SUPABASE_ANON_KEY;
    if (!projectUrl || !publishableKey) {
      return res.status(503).json({ error: "Supabase client configuration is missing" });
    }

    const headers = {
      apikey: publishableKey,
      "Content-Type": "application/json",
    };
    if (typeof req.headers.authorization === "string") {
      headers.authorization = req.headers.authorization;
    }
    const forwardedFor = req.headers["x-forwarded-for"];
    if (typeof forwardedFor === "string") headers["x-forwarded-for"] = forwardedFor;
    const realIp = req.headers["x-real-ip"];
    if (typeof realIp === "string") headers["x-real-ip"] = realIp;

    try {
      const upstream = await fetch(`${SUPABASE_FUNCTION_BASE}/${route}`, {
        method: expectedMethod,
        headers,
        ...(expectedMethod === "GET" ? {} : { body: JSON.stringify(req.body ?? {}) }),
        cache: "no-store",
      });

      const raw = await upstream.text();
      let payload;
      try {
        payload = raw ? JSON.parse(raw) : {};
      } catch {
        payload = { error: "Invalid response from research service" };
      }
      return res.status(upstream.status).json(payload);
    } catch {
      return res.status(502).json({ error: "Research service is temporarily unavailable" });
    }
  };
}
