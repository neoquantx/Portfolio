# SIGNAL TRACE — visitor telemetry

A cumulative visitor signal shown in the footer as ambient telemetry (robot mascot + `SIGNAL TRACE 000128`). It is a real counter, never a random or seeded number.

## How counting works

- One count per **browser session** (`sessionStorage` flag). Refreshes and internal navigation do not re-count; a new browser session counts once.
- **Dev never counts**: `localhost` / `127.0.0.1` / `.local` hosts and Vite dev builds are read-only.
- **Bots excluded** where reasonably possible: known crawler/headless user-agents and `navigator.webdriver`.
- **No personal data**: no fingerprint, no cookies, no raw IP stored or logged.
- Display polls read-only every 45s and eases toward the real value; `prefers-reduced-motion` snaps instantly and stills the robot/waveform.
- On backend failure the UI keeps the last genuinely fetched value (localStorage) or shows `------` — never an invented number. Fixed-width digits prevent layout shift.

## Storage (two tiers, first success wins)

1. **Own endpoint (recommended for production)** — [`api/signal-trace.js`](../api/signal-trace.js), a Vercel Serverless Function backed by Upstash Redis. `INCR` is atomic, so concurrent visits cannot lose counts, and credentials stay server-side.
   - Create a free Upstash Redis database, then set env vars in Vercel (Project → Settings → Environment Variables): `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
   - Until those are set, the endpoint returns `501` and the client transparently uses tier 2. `GET` reads; `POST` increments (bots get a read-only 202).
2. **Public fallback** — the keyless [Abacus](https://abacus.jasoncameron.dev) counter `neoquantx-portfolio/signal-trace-v1` (`/hit` = atomic increment, `/get` = read). Free, no account, no credentials in the bundle. (CounterAPI v1 was retired — it returns HTTP 410 — so it is not used.)

Because tier 1 is tried first on every load, deploying the Upstash-backed endpoint takes over automatically; counts stay consistent across browsers and devices since both tiers are server-side stores, not per-browser storage.

## Abuse posture

Counting is gated client-side (session flag, bot/dev checks) and server-side (UA filter, method allowlist, `Cache-Control: no-store`). The public tier is rate-limited by its provider. There is no admin endpoint; the Upstash token never reaches the browser.

## Tests

```bash
node --test tests/signal-trace.test.mjs
```

Covers: refresh/session-once, dev + bot exclusion, leading-zero formatting, eased display, backend-failure neutrality (returns `null`, never fabricated), own-API fallback, and concurrent atomic increments.
