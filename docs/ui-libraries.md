# Creative UI Libraries — Integration Reference

Configured 2026-12-04. Agent rules: `AGENTS.md`. Registries: `components.json`. MCP servers: `.mcp.json`.
Project: React 18.2 + Vite 6 + Tailwind CSS v4 + JavaScript + Motion (`motion/react`). Always pick JS variants.

## Registries (verified live)

| Namespace | Endpoint | Install example | Verified |
|---|---|---|---|
| shadcn/ui (built-in) | `https://ui.shadcn.com/r/styles/new-york/{name}.json` | `npx shadcn@latest add button` | HTTP 200, full source |
| `@magicui` | `https://magicui.design/r/{name}.json` | `npx shadcn@latest add @magicui/marquee` | HTTP 200; search "button" → 44 items |
| `@aceternity` | `https://ui.aceternity.com/registry/{name}.json` | `npx shadcn@latest add @aceternity/bento-grid` | HTTP 200; search "button" → 42 items |
| `@react-bits` | `https://reactbits.dev/r/{name}.json` | `npx shadcn@latest add @react-bits/SplitText-JS-TW` | HTTP 200 (`.jsx` JS variant); search → 192 items |
| `@shitui` | `https://shitui.in/r/{name}.json` | `npx shadcn@latest add @shitui/liquid-button` | HTTP 200; 22 items via MCP |

21st.dev has **no** single `{name}` namespace — components are per-author: `npx shadcn@latest add https://21st.dev/r/<author>/<component>`. Do not invent an `@21st` registry entry.

Discovery without installing: `npx shadcn@latest search @magicui -q "hero"`, `npx shadcn@latest view @shitui/liquid-button`, `npx shadcn@latest docs button`, `npx shadcn@latest info`.

## MCP servers (`.mcp.json`, project scope)

- `shadcn` — stdio `npx shadcn@latest mcp`. Verified by direct JSON-RPC probe: initialize OK (`shadcn` v1.0.0), 7 tools (`get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, `get_audit_checklist`); `list_items_in_registries` on `@shitui` returned 22 items with add commands. This server also serves Magic UI / Aceternity / React Bits / ShitUI through `components.json`. Official alternative: Magic UI's own `@magicuidesign/cli` MCP installer.
- `21st` — streamable HTTP `https://21st.dev/api/mcp`, header `x-api-key: ${API_KEY_21ST}`. Server is live: unauthenticated probe returns HTTP 401 with instructions to get a key at https://21st.dev/mcp. Tools include `search` (free), `get_component`, `get_inspiration`, `search_logo`, `generate`. Config shape confirmed via `npx @21st-dev/cli@latest init --client claude`.

Activation: `.mcp.json` loads in **new** Muse sessions once this folder is trusted (`muse mcp list --project` currently reports the folder as untrusted inside the managed sandbox). 21st also needs `API_KEY_21ST` set in the environment (see `.env.example`).

## Auth / paid (manual, never commit keys)

- 21st: create key at https://21st.dev/mcp → set `API_KEY_21ST`. Browsing is free; `get_component`/`generate` consume paid retrieval/credits.
- Aceternity Pro blocks/pages: create key at https://ui.aceternity.com/dashboard/token → `ACETERNITY_PRO_TOKEN` in `.env.local`, then switch the `@aceternity` entry in `components.json` to the object form with `Authorization: Bearer ${ACETERNITY_PRO_TOKEN}` (see https://ui.aceternity.com/installation). Free components need no key. Nothing purchased.
- Magic UI Pro templates, React Bits Pro, Aceternity templates: paid, not configured.

## Compatibility notes

- Aceternity/Magic/ShitUI ship `.tsx` sources; with `tsx: false` the shadcn CLI transpiles to `.jsx` on add. Check imports after adding.
- Deps vary per item — inspect first (`view`): e.g. React Bits `SplitText-JS-TW` needs `gsap`; Aceternity `bento-grid` needs `@tabler/icons-react` (not installed). ShitUI `liquid-button` needs only already-installed `motion`, `clsx`, `tailwind-merge`.
- Existing `cn()` at `src/lib/utils.js` and `@` alias (`vite.config.js` + `jsconfig.json`) satisfy all registries. `npm run build` and tests (8/8) pass.

## Inspiration (browser research only — no MCP exists)

- Awwwards — https://www.awwwards.com/ (verified reachable)
- Recent (formerly Godly) — https://recent.design/ (`godly.website` redirects here; verified reachable)
