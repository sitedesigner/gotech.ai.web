import { CalendarRange, ChevronRight, Mail, RadioTower } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { contactDetails } from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * The contact page should feel direct, credible, and momentum-oriented.
 * Treat conversion as a calm decision step, not a hard-sell form wall.
 */
export default function Contact() {
  return (
    <SiteLayout>
      <section className="container py-16 lg:py-24">
        <div className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.32)] lg:grid-cols-[1.05fr_0.95fr] sm:p-10">
          <div className="space-y-6">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
              Contact
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              {contactDetails.headline}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/68 sm:text-lg">{contactDetails.supporting}</p>
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.03] p-6">
                <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)] w-fit">
                  <CalendarRange className="size-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-white">Strategic conversation</h2>
                <p className="mt-4 text-sm leading-7 text-white/62 sm:text-base">
                  Best for teams evaluating AI operations, commerce systems, workflow redesign, or broader digital execution priorities.
                </p>
              </div>
              <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.03] p-6">
                <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)] w-fit">
                  <RadioTower className="size-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-white">Partnership inquiry</h2>
                <p className="mt-4 text-sm leading-7 text-white/62 sm:text-base">
                  Best for collaboration opportunities connected to commerce, media, live engagement, or solution packaging.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[rgba(255,184,77,0.16)] bg-[radial-gradient(circle_at_top_left,_rgba(255,184,77,0.14),_rgba(7,10,15,0.92)_50%)] p-8 shadow-[0_24px_90px_rgba(0,0,0,0.3)]">
            <p className="font-display text-sm uppercase tracking-[0.28em] text-white/46">Preferred next steps</p>
            <div className="mt-8 space-y-5">
              <Button asChild className="h-14 w-full rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
                <a href="mailto:hello@gotech.ai">
                  Email hello@gotech.ai
                  <Mail className="ml-2 size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-14 w-full rounded-full border-white/14 bg-white/4 px-7 text-sm text-white/88 hover:bg-white/10 hover:text-white">
                <Link href="/pricing">
                  Review pricing first
                  <ChevronRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 border-t border-white/10 pt-8 text-sm leading-7 text-white/60">
              <p>
                If you are reaching out from your email signature, this page is intentionally concise. It gives a direct view into where Go Tech can create value and how to start the conversation without extra friction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
