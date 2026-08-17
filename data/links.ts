import { and, desc, eq } from "drizzle-orm";

import db from "@/db";
import { links, type Link, type NewLink } from "@/db/schema";

export async function getLinksForUser(clerkUserId: string): Promise<Link[]> {
  return db
    .select()
    .from(links)
    .where(eq(links.clerkUserId, clerkUserId))
    .orderBy(desc(links.createdAt));
}

export async function getLinkByShortCode(
  shortCode: string,
): Promise<Link | undefined> {
  const [link] = await db
    .select()
    .from(links)
    .where(eq(links.shortCode, shortCode))
    .limit(1);
  return link;
}

export async function createLink(input: NewLink): Promise<Link> {
  const [link] = await db.insert(links).values(input).returning();
  return link;
}

export async function updateLink({
  id,
  clerkUserId,
  url,
  shortCode,
}: {
  id: string;
  clerkUserId: string;
  url: string;
  shortCode: string;
}): Promise<Link | undefined> {
  const [link] = await db
    .update(links)
    .set({ url, shortCode })
    .where(and(eq(links.id, id), eq(links.clerkUserId, clerkUserId)))
    .returning();
  return link;
}

export async function deleteLink({
  id,
  clerkUserId,
}: {
  id: string;
  clerkUserId: string;
}): Promise<Link | undefined> {
  const [link] = await db
    .delete(links)
    .where(and(eq(links.id, id), eq(links.clerkUserId, clerkUserId)))
    .returning();
  return link;
}
