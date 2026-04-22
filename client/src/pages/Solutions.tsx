import {
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  LineChart,
  RadioTower,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { assetUrls, featuredServices, solutionCards } from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * This page should read like a strategic capability map rather than a service brochure.
 * Emphasize outcomes, confidence, and implementation fit.
 */
export default function Solutions() {
  const icons = [Sparkles, ShieldCheck, LineChart, Layers3, WandSparkles, RadioTower];

  return (
    <SiteLayout>
      <section className="container grid gap-12 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:py-24">
        <div className="space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
            Solutions
          </p>
          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Systems built around the way your business actually moves.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Go Tech combines workflow automation, AI-enabled process design, custom platforms, commerce infrastructure, revenue-ready websites, and done-for-you media operations into systems built for real teams. The goal is not more tooling. The goal is more leverage.
          </p>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
            <img src={assetUrls.automation} alt="Abstract AI workflow automation visual" className="w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>

        <div className="grid gap-5 lg:pt-14">
          {solutionCards.map((card, index) => {
            const Icon = icons[index % icons.length];

            return (
              <article
                key={card.title}
                className="rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-7 shadow-[0_24px_100px_rgba(0,0,0,0.22)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs uppercase tracking-[0.3em] text-white/38">{card.eyebrow}</span>
                  <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)]">
                    <Icon className="size-5" />
                  </div>
                </div>
                <h2 className="mt-8 font-display text-3xl font-semibold text-white">{card.title}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/64 sm:text-base">{card.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="container py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
              New packaged services
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Two clearer offers for businesses that need faster go-to-market execution.
            </h2>
            <p className="text-base leading-8 text-white/64">
              The attached copy introduced two specific commercial offers. They now sit inside the solutions architecture as distinct service lines, giving prospects a direct path into a website build or a full media operation without having to infer the engagement model.
            </p>
          </div>

          <div className="mt-12 grid gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.title}
                className="rounded-[2.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 shadow-[0_24px_100px_rgba(0,0,0,0.22)] sm:p-10"
              >
                <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="rounded-full border border-[rgba(255,184,77,0.22)] bg-[rgba(255,184,77,0.08)] px-4 py-2 font-display text-xs uppercase tracking-[0.3em] text-[var(--signal-amber)]">
                        {service.eyebrow} — {service.title}
                      </span>
                      <span className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/50">
                        {service.price}
                      </span>
                    </div>
                    <p className="font-display text-sm uppercase tracking-[0.18em] text-white/46">{service.tagline}</p>
                    <p className="max-w-3xl text-base leading-8 text-white/66">{service.longDescription}</p>
                    <div className="space-y-2 border-l border-[rgba(255,184,77,0.22)] pl-5">
                      <p className="font-display text-sm uppercase tracking-[0.24em] text-white/42">Best for</p>
                      <p className="text-sm leading-7 text-white/60 sm:text-base">{service.bestFor}</p>
                    </div>
                  </div>

                  <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-7">
                    <p className="font-display text-sm uppercase tracking-[0.26em] text-white/42">What is included</p>
                    <div className="mt-7 space-y-4">
                      {service.includes.map((item) => (
                        <div key={item} className="flex items-start gap-3 text-sm leading-7 text-white/72 sm:text-base">
                          <CheckCircle2 className="mt-1 size-4 shrink-0 text-[var(--signal-amber)]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 rounded-[1.4rem] border border-white/10 bg-[rgba(255,184,77,0.05)] p-5">
                      <p className="font-display text-sm uppercase tracking-[0.24em] text-white/42">Pricing note</p>
                      <p className="mt-3 text-sm leading-7 text-white/64 sm:text-base">{service.alternatePrice}</p>
                    </div>
                    <Button asChild className="mt-8 h-13 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
                      <Link href={service.ctaHref}>
                        {service.ctaLabel}
                        <ArrowUpRight className="ml-2 size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 lg:py-24">
        <div className="grid gap-8 rounded-[2.3rem] border border-[rgba(255,184,77,0.16)] bg-[radial-gradient(circle_at_top_left,_rgba(255,184,77,0.14),_rgba(7,10,15,0.92)_50%)] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.3)] lg:grid-cols-[1fr_auto] lg:items-end sm:p-10">
          <div className="space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Next step</p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-5xl">
              If the opportunity is real, the implementation path should become clearer in the first conversation.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/66">
              Start with the business problem, the operating constraint, or the revenue goal. We can map the technology path from there.
            </p>
          </div>
          <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
            <Link href="/contact">
              Talk with Go Tech
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
