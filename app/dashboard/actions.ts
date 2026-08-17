"use server";

import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod";

import { createLink, deleteLink, getLinkByShortCode, updateLink } from "@/data/links";
import type { Link } from "@/db/schema";

const shortCodeSchema = z
  .string()
  .trim()
  .regex(/^[a-zA-Z0-9_-]{3,32}$/, "3-32 letters, numbers, - or _.");

const createLinkSchema = z.object({
  url: z.string().url("Enter a valid URL."),
  customCode: shortCodeSchema.optional().or(z.literal("")),
});

const updateLinkSchema = z.object({
  id: z.string().uuid("Invalid link."),
  url: z.string().url("Enter a valid URL."),
  shortCode: shortCodeSchema,
});

const deleteLinkSchema = z.object({
  id: z.string().uuid("Invalid link."),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
export type UpdateLinkInput = z.infer<typeof updateLinkSchema>;
export type DeleteLinkInput = z.infer<typeof deleteLinkSchema>;

export type CreateLinkResult =
  | { success: true; data: Link }
  | { error: string };

export type UpdateLinkResult =
  | { success: true; data: Link }
  | { error: string };

export type DeleteLinkResult = { success: true } | { error: string };

const CODE_ALPHABET =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function generateShortCode(length = 6): string {
  const bytes = randomBytes(length);
  let code = "";
  for (let i = 0; i < length; i++) {
    code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return code;
}

export async function createLinkAction(
  input: CreateLinkInput,
): Promise<CreateLinkResult> {
  const { userId } = await auth();
  if (!userId) return { error: "You must be signed in." };

  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { url, customCode } = parsed.data;

  let shortCode: string;
  try {
    if (customCode) {
      const existing = await getLinkByShortCode(customCode);
      if (existing) return { error: "That short code is already taken." };
      shortCode = customCode;
    } else {
      let attempt = generateShortCode();
      while (await getLinkByShortCode(attempt)) {
        attempt = generateShortCode();
      }
      shortCode = attempt;
    }

    const link = await createLink({ clerkUserId: userId, url, shortCode });
    revalidatePath("/dashboard");
    return { success: true, data: link };
  } catch {
    return { error: "Failed to create link. Please try again." };
  }
}

export async function updateLinkAction(
  input: UpdateLinkInput,
): Promise<UpdateLinkResult> {
  const { userId } = await auth();
  if (!userId) return { error: "You must be signed in." };

  const parsed = updateLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { id, url, shortCode } = parsed.data;

  try {
    const existing = await getLinkByShortCode(shortCode);
    if (existing && existing.id !== id) {
      return { error: "That short code is already taken." };
    }

    const link = await updateLink({ id, clerkUserId: userId, url, shortCode });
    if (!link) return { error: "Link not found." };

    revalidatePath("/dashboard");
    return { success: true, data: link };
  } catch {
    return { error: "Failed to update link. Please try again." };
  }
}

export async function deleteLinkAction(
  input: DeleteLinkInput,
): Promise<DeleteLinkResult> {
  const { userId } = await auth();
  if (!userId) return { error: "You must be signed in." };

  const parsed = deleteLinkSchema.safeParse(input);
  if (!parsed.success) return { error: "Invalid input." };

  try {
    const link = await deleteLink({ id: parsed.data.id, clerkUserId: userId });
    if (!link) return { error: "Link not found." };

    revalidatePath("/dashboard");
    return { success: true };
  } catch {
    return { error: "Failed to delete link. Please try again." };
  }
}
