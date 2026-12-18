<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project
- Next.js 16.5.3 App Router app (`src/app`) inside the `KrishiHaat/client` workspace. React 19, TypeScript (`strict`), npm (`package-lock.json`).
- Path alias: `@/*` -> `src/*` (`tsconfig.json`). `reactCompiler: true` in `next.config.ts`.

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — runs `eslint` (script is bare `eslint`; pass paths explicitly when needed, e.g. `npx eslint .`)
- No test script is configured. Typecheck: `npx tsc --noEmit`.

## Architecture
- Auth uses `better-auth` + MongoDB (`mongodb` driver).
  - Server: `src/lib/auth/auth.ts` creates a `MongoClient` from `MONGODB_URI`, uses DB name `krishi_haat` (hardcoded), and enables email/password auth.
  - Route handler: `src/app/api/auth/[...all]/route.ts` exposes `POST`/`GET` via `toNextJsHandler(auth)`.
  - Client: `src/lib/auth/auth-client.ts` creates the client with `baseURL = process.env.BETTER_AUTH_URL`.
- Required env vars (`.env`, not committed secrets): `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`.

## UI / conventions
- Tailwind v4 is wired via `next.config.ts` (`turbopack.rules` uses `@tailwindcss/turbopack`) and `src/app/globals.css` (`@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`). No `tailwind.config.*` or `postcss.config.*`.
- shadcn: `components.json` (`style: base-nova`, `rsc: true`, `iconLibrary: lucide`, aliases under `@/`). UI primitives use `@base-ui/react` (not Radix); see `src/components/ui/button.tsx` for the local pattern.
- Before adding a UI component, check if a shadcn/ui component exists for it; if available, install it via the shadcn CLI (respecting `components.json`) and use that instead of a custom one.
- `cn` is exported from `src/lib/utils.ts` (backed by the `cn` package). `components.json` maps `utils` to `@/lib/utils`; follow the import style of the file you are editing (some generated UI imports `"cn"` directly).
