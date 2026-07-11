# SSPD Saraswati Vidya Mandir Inter College

School website for SSPD Saraswati Vidya Mandir Inter College — a React frontend with an Express API backend.

## Run & Operate

- **Web frontend**: `pnpm --filter @workspace/web run dev` (workflow: `artifacts/web: web`)
- **API server**: `pnpm --filter @workspace/api-server run dev` (workflow: `artifacts/api-server: API Server`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (managed automatically by Replit)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Radix UI, Framer Motion, Wouter (routing)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)
- Build: esbuild (bundles API server to `dist/index.mjs`)

## Where things live

- `artifacts/web/src/` — React frontend (entry: `main.tsx`)
- `artifacts/api-server/src/` — Express backend (entry: `index.ts`)
- `lib/db/` — Drizzle ORM schema and DB connection
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contracts)
- `lib/api-client-react/` — generated React hooks (from Orval codegen)
- `lib/api-zod/` — generated Zod schemas (from Orval codegen)

## Architecture decisions

- API contract is defined in `lib/api-spec/openapi.yaml`; client hooks and Zod schemas are generated from it via Orval — always run codegen after changing the spec.
- API server bundles to a single ESM file via esbuild before starting; `pnpm run build` must succeed before `pnpm run start`.
- `DATABASE_URL` is runtime-managed by Replit (built-in PostgreSQL); do not set it manually.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm install` after cloning or pulling changes before starting workflows.
- Changing the OpenAPI spec requires running `pnpm --filter @workspace/api-spec run codegen` to regenerate client code.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
