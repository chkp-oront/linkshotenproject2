import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Link2 } from "lucide-react";

import { getLinksForUser } from "@/data/links";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { CreateLinkDialog } from "./create-link-dialog";
import { LinkItemActions } from "./link-item-actions";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const userLinks = await getLinksForUser(userId);

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-8 py-24 px-6 sm:px-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
              Your links
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              {userLinks.length === 0
                ? "You haven't created any links yet."
                : `You have ${userLinks.length} link${
                    userLinks.length === 1 ? "" : "s"
                  }.`}
            </p>
          </div>
          <CreateLinkDialog />
        </div>

        {userLinks.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <Link2 className="size-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Once you shorten a link, it will show up here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <ul className="flex flex-col gap-4">
            {userLinks.map((link) => (
              <li key={link.id}>
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 flex-col gap-1.5">
                        <CardTitle className="font-mono text-base">
                          lnk.sh/{link.shortCode}
                        </CardTitle>
                        <CardDescription className="truncate">
                          {link.url}
                        </CardDescription>
                      </div>
                      <LinkItemActions link={link} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      Created{" "}
                      {link.createdAt.toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
