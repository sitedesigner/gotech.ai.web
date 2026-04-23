import { Link, useLocation } from "wouter";
import { Menu, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/siteContent";
import type { PropsWithChildren } from "react";

/**
 * Design philosophy: Executive Signal Architecture.
 * This layout keeps navigation crisp, offset, and decision-oriented.
 * Every element should reinforce precision, executive clarity, and premium restraint.
 */
export function SiteLayout({ children }: PropsWithChildren) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(5,8,13,0.72)] backdrop-blur-xl">
        <div className="container flex items-center justify-between gap-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(255,184,77,0.32)] bg-[radial-gradient(circle_at_top,_rgba(255,196,118,0.22),_rgba(12,18,29,0.96)_68%)] shadow-[0_0_30px_rgba(255,184,77,0.08)]">
              <span className="font-display text-lg font-semibold tracking-[0.18em] text-[var(--signal-amber)]">
                GT
              </span>
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-[0.34em] text-white/46">
                Go Technology Solutions
              </p>
              <p className="font-display text-lg font-semibold tracking-[0.08em] text-white">
                gotech.AI
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const active = location === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm tracking-[0.18em] uppercase transition-colors ${
                    active ? "text-white" : "text-white/60 hover:text-white/88"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button asChild className="rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_rgba(255,176,82,0.24)] transition-transform hover:-translate-y-0.5">
              <Link href="/contact">
                What can Go Tech do for your company?
                <MoveRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden">
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="border-white/10 bg-[rgba(8,10,16,0.98)] text-white">
              <div className="mt-10 flex flex-col gap-5">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-b border-white/10 pb-4 font-display text-lg tracking-[0.12em] uppercase text-white/80"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 rounded-full bg-primary px-6 py-6 text-primary-foreground">
                  <Link href="/contact">Start the conversation</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 bg-[rgba(4,7,11,0.95)]">
        <div className="container grid gap-12 py-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="max-w-2xl space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/78">
              Executive AI operations layer
            </p>
            <h2 className="max-w-xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Practical AI systems for revenue, commerce, and operational clarity.
            </h2>
            <p className="max-w-xl text-sm leading-7 text-white/62 sm:text-base">
              gotech.AI is the focused AI discovery layer for Go Technology Solutions, built to help operators and decision-makers understand where applied AI can create measurable leverage.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="font-display text-sm uppercase tracking-[0.24em] text-white/50">Navigate</p>
              <div className="flex flex-col gap-3 text-sm text-white/68">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <p className="font-display text-sm uppercase tracking-[0.24em] text-white/50">Positioning</p>
              <div className="space-y-3 text-sm leading-7 text-white/62">
                <p>AI operations systems</p>
                <p>Commerce enablement</p>
                <p>Custom digital platforms</p>
                <p>Workflow automation</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-sm text-white/45 lg:col-span-2">
            All Rights Reserved, Copyright 2026. Go Technology Solutions, LLC DBA gotech.ai
          </div>
        </div>
      </footer>
    </div>
  );
}
