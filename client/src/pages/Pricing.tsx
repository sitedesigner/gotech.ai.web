import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { assetUrls, featuredServices, pricingTiers } from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * Pricing should reduce ambiguity and speed qualification.
 * Keep the page premium, legible, and decisively structured.
 */
export default function Pricing() {
  return (
    <SiteLayout>
      <section className="container grid gap-12 py-16 lg:grid-cols-[0.86fr_1.14fr] lg:py-24">
        <div className="space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
            Pricing
          </p>
          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Clear entry points for different stages of AI adoption and execution.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Pricing exists to make fit easier to assess. Some teams need strategic direction. Others need a broader implementation path. The structure below now includes strategic tiers plus two concrete service offers for website execution and media operations.
          </p>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
            <img src={assetUrls.pricing} alt="Abstract premium pricing grid visual" className="w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>

        <div className="grid gap-5 lg:pt-10 xl:grid-cols-2">
          {pricingTiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative rounded-[1.95rem] border p-7 shadow-[0_24px_100px_rgba(0,0,0,0.22)] ${
                tier.featured
                  ? "border-[rgba(255,184,77,0.28)] bg-[linear-gradient(180deg,rgba(255,184,77,0.14),rgba(255,255,255,0.04))]"
                  : tier.premium
                    ? "border-[rgba(119,180,255,0.28)] bg-[linear-gradient(180deg,rgba(119,180,255,0.14),rgba(255,255,255,0.04))]"
                    : "border-white/10 bg-[rgba(255,255,255,0.03)]"
              }`}
            >
              {tier.featured ? (
                <div className="absolute right-5 top-5 rounded-full border border-[rgba(255,184,77,0.22)] bg-[rgba(255,184,77,0.08)] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[var(--signal-amber)]">
                  Recommended
                </div>
              ) : null}
              {tier.premium ? (
                <div className="absolute right-5 top-5 rounded-full border border-[rgba(119,180,255,0.22)] bg-[rgba(119,180,255,0.08)] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[rgb(166,208,255)]">
                  Premium tier
                </div>
              ) : null}
              {!tier.featured && !tier.premium && tier.category ? (
                <div className="absolute right-5 top-5 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-white/58">
                  {tier.category}
                </div>
              ) : null}
              <p className="font-display text-sm uppercase tracking-[0.28em] text-white/42">{tier.audience}</p>
              <h2 className="mt-7 font-display text-3xl font-semibold text-white">{tier.name}</h2>
              <p className="mt-2 font-display text-lg text-[var(--signal-amber)]">{tier.price}</p>
              <p className="mt-4 text-sm leading-7 text-white/64 sm:text-base">{tier.summary}</p>
              <div className="mt-7 space-y-3">
                {tier.items.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm leading-6 text-white/72">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--signal-amber)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="container py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
              Service offer detail
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Productized offers for companies that need execution, not just advisory positioning.
            </h2>
            <p className="text-base leading-8 text-white/64">
              The new service copy works best when pricing is paired with a clearer explanation of deliverables, buying context, and why each offer exists. This section gives those two offers more commercial weight.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {featuredServices.map((service) => (
              <article
                key={service.title}
                className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 shadow-[0_24px_100px_rgba(0,0,0,0.22)]"
              >
                <div className="space-y-4">
                  <span className="rounded-full border border-[rgba(255,184,77,0.22)] bg-[rgba(255,184,77,0.08)] px-4 py-2 font-display text-xs uppercase tracking-[0.3em] text-[var(--signal-amber)]">
                    {service.title}
                  </span>
                  <p className="font-display text-sm uppercase tracking-[0.18em] text-white/46">{service.tagline}</p>
                  <p className="font-display text-2xl text-white">{service.price}</p>
                  <p className="text-base leading-8 text-white/64">{service.longDescription}</p>
                </div>
                <div className="mt-8 space-y-4">
                  {service.includes.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm leading-7 text-white/72 sm:text-base">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-[var(--signal-amber)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-5 text-sm leading-7 text-white/60 sm:text-base">
                  {service.alternatePrice}
                </div>
                <Button asChild className="mt-8 h-13 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
                  <Link href={service.ctaHref}>
                    {service.ctaLabel}
                    <ArrowUpRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 lg:py-24">
        <div className="grid gap-8 rounded-[2.3rem] border border-[rgba(255,184,77,0.16)] bg-[radial-gradient(circle_at_top_left,_rgba(255,184,77,0.14),_rgba(7,10,15,0.92)_50%)] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.3)] lg:grid-cols-[1fr_auto] lg:items-end sm:p-10">
          <div className="space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Need custom scoping?</p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-5xl">
              If the business case is unique, the right answer is a direct conversation, not a forced package.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/66">
              For partnership-led work, complex rollouts, cross-functional systems, or a tailored mix of website, media, and AI operations, the custom path keeps the conversation aligned with the actual opportunity.
            </p>
          </div>
          <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
            <Link href="/contact">Call sales / start a conversation</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
