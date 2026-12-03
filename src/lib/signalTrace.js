// SIGNAL TRACE — genuine visitor signal, counted once per browser session.
// Pure helpers stay framework-free so they can be unit-tested with node:test.

export const SIGNAL_SESSION_KEY = 'signal-trace:session-counted';
export const SIGNAL_LAST_KEY = 'signal-trace:last-known';
// Keyless public fallback store (Abacus). The retired CounterAPI v1 returns
// 410, so it is not used. Preferred production path remains /api/signal-trace.
export const PUBLIC_STORE_BASE =
  'https://abacus.jasoncameron.dev';
export const OWN_API_PATH = '/api/signal-trace';

const BOT_UA = /bot|crawler|spider|slurp|headless|lighthouse|pagespeed|pingdom|uptimerobot|prerender|facebookexternalhit|whatsapp|telegrambot/i;

export function isBotUserAgent(ua = '') {
  return BOT_UA.test(String(ua));
}

export function isDevHost(hostname = '') {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]' || hostname.endsWith('.local');
}

// Count only a fresh, human, production browser session. No fingerprint, no IP.
export function shouldCountSession({ hostname = '', userAgent = '', webdriver = false, alreadyCounted = false, isDevBuild = false } = {}) {
  if (alreadyCounted) return false;
  if (isDevBuild || isDevHost(hostname)) return false;
  if (webdriver) return false;
  if (isBotUserAgent(userAgent)) return false;
  return true;
}

export function formatSignalCount(value) {
  if (value == null || !Number.isFinite(Number(value))) return '------';
  const n = Math.max(0, Math.floor(Number(value)));
  return String(n).padStart(6, '0');
}

// One animation step toward the target (caller drives rAF; reduced-motion snaps).
export function nextDisplayValue(current, target, snap = false) {
  if (target == null) return current;
  if (current == null || snap) return target;
  if (current === target) return current;
  const step = Math.max(1, Math.ceil(Math.abs(target - current) / 6));
  return current < target ? Math.min(target, current + step) : Math.max(target, current - step);
}

function parseCount(json) {
  const n = Number(json?.count ?? json?.value);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
}

async function fetchJson(fetchImpl, url, options, timeoutMs) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, { ...options, signal: ctrl.signal, headers: { Accept: 'application/json', ...(options?.headers || {}) } });
    if (!res.ok) return { ok: false, status: res.status, count: null };
    return { ok: true, status: res.status, count: parseCount(await res.json()) };
  } finally {
    clearTimeout(id);
  }
}

// Provider order: own serverless endpoint (Upstash-backed) first, then the
// keyless CounterAPI store. A 404/501 from our own API means "not deployed
// here", not "zero visitors" — so we fall through instead of showing 0.
export async function fetchSignalCount({ count = false, fetchImpl = fetch, timeoutMs = 4000 } = {}) {
  try {
    const own = await fetchJson(fetchImpl, OWN_API_PATH, { method: count ? 'POST' : 'GET' }, timeoutMs);
    if (own.ok && own.count != null) return own.count;
    if (own.ok || (own.status !== 404 && own.status !== 501)) {
      // Own API answered but unusably: still try the public store once.
      if (!own.ok && own.status >= 400 && own.status !== 404) { /* fall through */ }
    }
  } catch { /* offline / no serverless runtime (local dev) */ }
  try {
    const pub = await fetchJson(fetchImpl, count ? `${PUBLIC_STORE_BASE}/hit/neoquantx-portfolio/signal-trace-v1` : `${PUBLIC_STORE_BASE}/get/neoquantx-portfolio/signal-trace-v1`, { method: 'GET' }, timeoutMs);
    if (pub.ok && pub.count != null) return pub.count;
  } catch { /* both providers unreachable: caller shows last-known / unavailable */ }
  return null;
}
