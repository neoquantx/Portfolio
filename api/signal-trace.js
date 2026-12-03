// Vercel Serverless Function: GET /api/signal-trace reads, POST increments.
// Storage: Upstash Redis REST (INCR is atomic). Credentials live ONLY in
// server env vars (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) and are
// never shipped to the browser. Without them we return 501 so the client
// falls back to its public store instead of showing a fabricated zero.
// No IP is stored or logged; bot filtering uses the UA string only.

const BOT_UA = /bot|crawler|spider|slurp|headless|lighthouse|pagespeed|pingdom|uptimerobot|prerender/i;
const KEY = 'signal-trace:visitors';

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(`${url}/${command}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('redis unavailable');
  const json = await res.json();
  return Number(json.result);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const ua = req.headers['user-agent'] || '';
  try {
    if (req.method === 'POST') {
      if (BOT_UA.test(ua)) return res.status(202).json({ count: await redis(`get/${KEY}`) });
      const count = await redis(`incr/${KEY}`);
      if (count == null) return res.status(501).json({ error: 'counter_not_configured' });
      return res.status(200).json({ count });
    }
    const count = await redis(`get/${KEY}`);
    if (count == null) return res.status(501).json({ error: 'counter_not_configured' });
    return res.status(200).json({ count: Number.isFinite(count) ? count : 0 });
  } catch {
    return res.status(502).json({ error: 'counter_unavailable' });
  }
}
