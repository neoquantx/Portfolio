# AGENTS.md

Muse Code reads this file as project rules when it runs in this directory.

## Project

- Name: Portfolio (Himanshu Nikam — Software Engineer)
- Stack: React 18.2 + Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first via `@theme` in `src/index.css`), Motion (`motion` package, import from `motion/react`), JavaScript (no TypeScript), Lucide icons.
- Commands: `npm run dev`, `npm run build`, `npm run preview`, `node --test tests/signal-trace.test.mjs`.
- Layout: `src/components/{ui,layout,interactive}`, `src/lib` (includes `cn()` in `src/lib/utils.js`), `src/hooks`, `src/context`, `src/config`, `docs/`, `tests/`.

## Connected creative UI libraries (configured 2026-12-04)

Registries live in `components.json`; MCP servers live in `.mcp.json` (project scope, load in new sessions after the folder is trusted). Full details: `docs/ui-libraries.md`.

| Library | How to use |
|---|---|
| shadcn/ui | `npx shadcn@latest add <name>`; MCP server `shadcn` in `.mcp.json` |
| Magic UI | `npx shadcn@latest add @magicui/<name>` (registry `https://magicui.design/r/{name}.json`) |
| Aceternity UI | `npx shadcn@latest add @aceternity/<name>` (registry `https://ui.aceternity.com/registry/{name}.json`); Pro items need `ACETERNITY_PRO_TOKEN` in `.env.local` |
| React Bits | `npx shadcn@latest add @react-bits/<Name>-JS-TW` — always the `JS-TW` variant in this project (registry `https://reactbits.dev/r/{name}.json`) |
| ShitUI | `npx shadcn@latest add @shitui/<name>` (registry `https://shitui.in/r/{name}.json`) |
| 21st.dev | MCP server `21st` in `.mcp.json` (needs `API_KEY_21ST` env var); or `npx shadcn@latest add https://21st.dev/r/<author>/<component>` |

Inspiration only (no MCP/registry — browse, never invent an integration): Awwwards (https://www.awwwards.com/), Recent/Godly (https://recent.design/ — godly.website now redirects here).

## Frontend development principles

- Research suitable creative components before building UI from scratch.
- Consult the connected component libraries above whenever implementing a new visual section; use the `shadcn` MCP tools (browse/search/view) and the 21st MCP `search` tool when available.
- Explore multiple design alternatives before selecting a component; compare at least two options for any prominent section.
- Prioritize originality, creativity, usability, responsiveness, and craftsmanship.
- Avoid generic card grids, repetitive bento layouts, excessive glassmorphism, and predictable AI-generated designs unless genuinely appropriate for the content.
- Customize external components to match this project's visual identity (tokens in `src/index.css`: Space Grotesk / Inter / JetBrains Mono, cyan-led accent, light + dark themes). Pasted components must be restyled — never shipped as-is.
- Evaluate performance, accessibility, licensing, and maintainability before installation; check `prefers-reduced-motion`, keyboard access, and bundle cost.
- Never install unnecessary dependencies; prefer components whose deps are already present (`motion`, `clsx`, `tailwind-merge`, `lucide-react`).
- This project is JavaScript: pick `JS` variants (e.g. React Bits `-JS-TW`) and keep new files `.jsx`; do not introduce TypeScript without an explicit request.
- Use browser-based visual verification before declaring a frontend implementation complete (run the dev server / preview and inspect the rendered result; note that the managed sandbox cannot listen on sockets, so fall back to `npm run build` + tests and say so honestly).
- Treat component libraries as creative resources, not templates to copy blindly.

## Guardrails

- Do not commit or push unless asked. Do not purchase subscriptions or paid components without approval.
- Never put API keys or tokens in source code or `components.json`; use env vars (`API_KEY_21ST`, `ACETERNITY_PRO_TOKEN`) via `.env.local` (git-ignored).
- Preserve existing instructions and project structure; do not migrate frameworks.
