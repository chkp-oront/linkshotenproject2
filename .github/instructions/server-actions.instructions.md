---
description: "Use when mutating data (create/update/delete), writing server actions, calling actions from components, validating input, checking auth before writes, or accessing the database. Enforces server-action-only mutations, colocated actions.ts, typed inputs, zod validation, auth checks, and /data helper functions wrapping Drizzle."
name: "Server Actions & Data Mutation Rules"

---

# Server Actions & Data Mutation Rules

All data mutations in this app go through **server actions**. Follow these rules
for every create/update/delete flow.

## Where Mutations Live

- **All** data mutations must be performed via **server actions** — never mutate
  data directly in components, route handlers, or client-side fetches.
- Server actions are **called from client components** (`"use client"`).
- Server action files **must** be named `actions.ts` and be **colocated** in the
  same directory as the component that calls them.

## Typing

- **All** data passed to a server action must have an explicit, appropriate
  TypeScript type for its parameters.
- **Do not** use the `FormData` type as a server action parameter type. Accept
  typed arguments instead.

## Validation

- **All** input must be validated inside the server action using **zod** before
  any further processing. Parse the input with a zod schema and use the parsed
  result.

## Authorization

- **Every** server action must **first check for a logged-in user** (via Clerk's
  `auth()` from `@clerk/nextjs/server`) before performing any database
  operation. Abort if there is no authenticated user.

## Database Access

- Database operations must go through **helper functions** that wrap Drizzle
  queries.
- These helpers live in the **`/data`** directory.
- Server actions **must not** use Drizzle queries directly — always call a
  `/data` helper instead.

## Error Handling

- Server actions **must not throw** errors. Instead, always **return an object**
  that carries the outcome: an `error` property on failure or a `success`
  property on success.
- Handle failure cases (unauthorized, validation errors, DB errors) by catching
  them and returning `{ error: string }` — never let them throw to the caller.
- On success, return `{ success: true, data?: ... }` so client components can
  branch on the result.

## Shape of a Server Action

```ts
// app/<feature>/actions.ts
"use server";

import { auth } from "@clerk/nextjs/server";
import { z } from "zod";

import { createLink } from "@/data/links";

const createLinkSchema = z.object({
  url: z.string().url(),
  shortCode: z.string().min(1),
});

type CreateLinkInput = z.infer<typeof createLinkSchema>;

export async function createLinkAction(input: CreateLinkInput) {
  const { userId } = await auth();
  if (!userId) return { error: "Unauthorized" };

  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) return { error: "Invalid input" };

  try {
    const link = await createLink({ ...parsed.data, clerkUserId: userId });
    return { success: true, data: link };
  } catch {
    return { error: "Failed to create link" };
  }
}
```
