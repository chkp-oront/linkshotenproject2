<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules

## Middleware: use `proxy.ts`, never `middleware.ts`

**NEVER** create or use a `middleware.ts` file. It is deprecated in this version of
Next.js (this project uses `next@16.3.0`). Middleware logic — including Clerk's
`clerkMiddleware` and route protection — **must** live in `proxy.ts` instead.

- Do not create, suggest, or scaffold `middleware.ts`.
- Put all middleware/edge request handling in `proxy.ts`.
- If you find a `middleware.ts`, migrate its logic to `proxy.ts`.

## Data mutations: server actions only

All data mutations go through server actions with typed inputs, zod validation,
an auth check, and `/data` helper functions wrapping Drizzle. See
[.github/instructions/server-actions.instructions.md](.github/instructions/server-actions.instructions.md).
