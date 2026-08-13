import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import {
  BarChart3,
  Globe,
  Link2,
  QrCode,
  Shield,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Linkshort — Shorten, share, and track your links",
  description:
    "Turn long, messy URLs into short, memorable links. Track every click with built-in analytics.",
};

const features = [
  {
    icon: Zap,
    title: "Instant shortening",
    description:
      "Paste any long URL and get a clean, shareable short link in a single click. No setup required.",
  },
  {
    icon: Link2,
    title: "Custom short codes",
    description:
      "Choose your own memorable slugs so your links stay on-brand and easy to say out loud.",
  },
  {
    icon: BarChart3,
    title: "Click analytics",
    description:
      "See how many times each link is opened and spot your top performers at a glance.",
  },
  {
    icon: Shield,
    title: "Private by default",
    description:
      "Your links belong to you. Sign in to manage them — nobody else can edit or delete them.",
  },
  {
    icon: Globe,
    title: "Works everywhere",
    description:
      "Short links redirect fast from any device or platform — social posts, emails, chats, or print.",
  },
  {
    icon: QrCode,
    title: "Easy sharing",
    description:
      "Copy your short link straight from the dashboard and drop it anywhere your audience lives.",
  },
];

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-1 flex-col items-center font-sans">
      <main className="flex w-full max-w-5xl flex-1 flex-col items-center px-6 pb-24">
        {/* Hero */}
        <section className="flex flex-col items-center gap-6 pt-24 pb-20 text-center sm:pt-32">
          <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Free while in beta
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Long links are forgettable.{" "}
            <span className="text-muted-foreground">Yours won&apos;t be.</span>
          </h1>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground">
            Linkshort turns long, messy URLs into short, memorable links — and
            shows you exactly how they perform, all from one simple dashboard.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SignUpButton mode="modal">
              <Button size="lg" className="px-6">
                Get started for free
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button size="lg" variant="outline" className="px-6">
                Sign in
              </Button>
            </SignInButton>
          </div>
          {/* Example link preview */}
          <div className="mt-6 flex w-full max-w-lg flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-sm shadow-sm sm:flex-row sm:justify-between">
            <span className="truncate font-mono text-muted-foreground line-through">
              example.com/blog/2026/08/how-we-shortened-everything?ref=social
            </span>
            <span className="shrink-0 font-mono font-medium text-foreground">
              lnk.sh/launch
            </span>
          </div>
        </section>

        {/* Features */}
        <section className="w-full">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Everything you need to share smarter
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4 text-foreground" />
                </div>
                <h3 className="font-medium text-card-foreground">{title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-24 flex w-full flex-col items-center gap-6 rounded-2xl border border-border bg-muted/50 px-6 py-16 text-center">
          <h2 className="max-w-md text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Ready to shorten your first link?
          </h2>
          <p className="max-w-md text-muted-foreground">
            Create a free account and start sharing links people actually
            remember.
          </p>
          <SignUpButton mode="modal">
            <Button size="lg" className="px-6">
              Create your account
            </Button>
          </SignUpButton>
        </section>
      </main>

      <footer className="w-full border-t border-border py-6 text-center text-sm text-muted-foreground">
        Linkshort — shorten, share, and track your links.
      </footer>
    </div>
  );
}
